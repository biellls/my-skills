#!/usr/bin/env node
// Local live-sync server: serves the Excalidraw editor, watches each open
// `.excalidraw` file, merges edits from the browser and from disk shape by shape,
// and pushes the merged scene to every open tab. Loopback only.

import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { mergeElements, signature, splitNotes, visibleSignature } from './merge.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.DIAGRAM_PORT) || 4318;
const STATE = path.join(os.tmpdir(), 'excalidraw-diagram');
const PREVIEWS = path.join(STATE, 'previews');
const NOTES = path.join(STATE, 'notes'); // notes live here, outside the repo
const PRUNED = path.join(STATE, 'pruned'); // ids of deleted elements dropped from each file
// Deleted elements stay in the file as markers for a while, so an agent writing from an
// older copy can't bring them back; after that they're dropped and their ids remembered.
const TOMBSTONE_TTL_MS = Number(process.env.DIAGRAM_TOMBSTONE_TTL_MS) || 10 * 60 * 1000;
const IDLE_EXIT_MS = 30 * 60 * 1000;
// A hash of this code: the CLI restarts an outdated server, and an outdated tab reloads itself.
const VERSION = createHash('sha1')
  .update(['server.mjs', 'merge.mjs', 'editor.html'].map((f) => fs.readFileSync(path.join(HERE, f), 'utf8')).join('\0'))
  .digest('hex').slice(0, 12);
// Kept in memory: the server can outlive the worktree it was started from.
const EDITOR = fs.readFileSync(path.join(HERE, 'editor.html'), 'utf8').replace('__VERSION__', VERSION);
const MERGE = fs.readFileSync(path.join(HERE, 'merge.mjs'));
fs.mkdirSync(PREVIEWS, { recursive: true });
fs.mkdirSync(NOTES, { recursive: true });
fs.mkdirSync(PRUNED, { recursive: true });

const emptyScene = () => ({
  type: 'excalidraw', version: 2, source: 'diagram',
  elements: [], appState: { viewBackgroundColor: '#ffffff' }, files: {},
});

// abs path -> { clients: Set<res>, text: last text we read or wrote, scene, notes }
const open = new Map();
let lastActivity = Date.now();

const key = (file) => createHash('sha1').update(file).digest('hex').slice(0, 16);
const previewPath = (file) => path.join(PREVIEWS, key(file) + '.png');
const notesPath = (file) => path.join(NOTES, key(file) + '.json');

const prunedPath = (file) => path.join(PRUNED, key(file) + '.json');
function readPruned(file) {
  try { return new Set(JSON.parse(fs.readFileSync(prunedPath(file), 'utf8'))); } catch { return new Set(); }
}
// Drop pruned elements, and references to them.
const unpruned = (entry, elements) => elements.filter((e) => !entry.pruned.has(e.id)).map((e) =>
  e.boundElements?.some((b) => entry.pruned.has(b.id))
    ? { ...e, boundElements: e.boundElements.filter((b) => !entry.pruned.has(b.id)) }
    : e);

function readNotes(file) {
  try { return JSON.parse(fs.readFileSync(notesPath(file), 'utf8')); } catch { return []; }
}
function saveNotes(entry, file, notes) {
  entry.notes = notes;
  fs.writeFileSync(notesPath(file), JSON.stringify(notes));
}

function readScene(file) {
  try {
    const text = fs.readFileSync(file, 'utf8');
    const scene = JSON.parse(text);
    return { text, scene: { ...emptyScene(), ...scene, elements: scene.elements ?? [] } };
  } catch (err) {
    if (err.code === 'ENOENT') return { text: null, scene: emptyScene() };
    return null; // mid-write or invalid JSON: ignore this read
  }
}

function writeScene(entry, file, scene) {
  scene = { ...scene, elements: unpruned(entry, scene.elements) };
  const text = JSON.stringify(scene, null, 2) + '\n';
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
  entry.text = text;
  entry.scene = scene;
}

// The picture library lives next to the diagram, shared by the diagrams in that folder.
const libraryPath = (file) => path.join(path.dirname(file), 'library.excalidrawlib');
const readLibrary = (file) => {
  try { return fs.readFileSync(libraryPath(file), 'utf8'); } catch { return null; }
};
const libraryText = new Map(); // library path -> last text we read or wrote
const previewSignature = new Map(); // file -> signature of what its latest render shows
const frameRequests = new Map(); // request id -> { res, timer } waiting for a tab to render one frame
const framePath = (file, name) => path.join(PREVIEWS, `${key(file)}-${name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.png`);

function sendLibrary(res, text) {
  const items = text ? JSON.parse(text).libraryItems ?? [] : [];
  res.write(`event: library\ndata: ${JSON.stringify(items)}\n\n`);
}

const withNotes = (entry) => ({ ...entry.scene, elements: [...entry.scene.elements, ...entry.notes] });

function broadcast(entry) {
  const msg = `data: ${JSON.stringify(withNotes(entry))}\n\n`;
  for (const res of entry.clients) res.write(msg);
}

// Bring in a scene from disk: merge it with what we last knew, so a write based on a
// stale read can't undo the user's newer edits, and move any notes out of the file.
// An element the agent edited without raising its version still has the version we
// know, but different content: only the agent writes the file, so it's an edit, and we
// raise the version for it. A stale copy has a lower version and still loses.
const VOLATILE = new Set(['version', 'versionNonce', 'updated']);
function sameContent(a, b) {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) if (!VOLATILE.has(k) && JSON.stringify(a[k]) !== JSON.stringify(b[k])) return false;
  return true;
}
function bumpUnversionedEdits(entry, elements) {
  const known = new Map(entry.scene.elements.map((e) => [e.id, e]));
  return elements.map((e) => {
    const k = known.get(e.id);
    if (!k || !('versionNonce' in e) || (e.version ?? 1) !== (k.version ?? 1) || sameContent(e, k)) return e;
    return { ...e, version: (k.version ?? 1) + 1, versionNonce: Math.floor(Math.random() * 2 ** 31) };
  });
}

function takeDisk(entry, file, disk) {
  const [diskAll, diskNotes] = splitNotes(disk.scene.elements);
  const diskDiagram = bumpUnversionedEdits(entry, unpruned(entry, diskAll));
  if (diskNotes.length) saveNotes(entry, file, mergeElements(entry.notes, diskNotes));
  const elements = mergeElements(diskDiagram, entry.scene.elements);
  const scene = { ...disk.scene, elements, files: { ...entry.scene.files, ...disk.scene.files } };
  if (diskNotes.length || signature(elements) !== signature(disk.scene.elements) || diskDiagram.length !== diskAll.length) writeScene(entry, file, scene);
  else { entry.text = disk.text; entry.scene = scene; }
}

function entryFor(file) {
  let entry = open.get(file);
  if (entry) return entry;
  entry = { clients: new Set(), text: null, scene: emptyScene(), notes: readNotes(file), pruned: readPruned(file), deletedSince: new Map() };
  open.set(file, entry);
  const read = readScene(file);
  if (read) takeDisk(entry, file, read);
  // Library changes on disk (the agent adding pictures).
  fs.watchFile(libraryPath(file), { interval: 500 }, () => {
    const text = readLibrary(file);
    if (text === libraryText.get(libraryPath(file))) return;
    libraryText.set(libraryPath(file), text);
    try { for (const res of entry.clients) sendLibrary(res, text); } catch {}
  });
  // Disk changes: the agent editing the file.
  fs.watchFile(file, { interval: 250 }, () => {
    const disk = readScene(file);
    if (!disk || disk.text === entry.text) return;
    takeDisk(entry, file, disk);
    broadcast(entry);
  });
  return entry;
}

function targetFile(url) {
  const file = url.searchParams.get('file');
  if (!file || !path.isAbsolute(file) || !file.endsWith('.excalidraw')) return null;
  return path.normalize(file);
}

function body(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

const send = (res, status, data, type = 'application/json') => {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(type === 'application/json' ? JSON.stringify(data) : data);
};

const server = http.createServer(async (req, res) => {
  const host = req.headers.host ?? '';
  if (host !== `127.0.0.1:${PORT}` && host !== `localhost:${PORT}`) return send(res, 403, { error: 'loopback only' });
  lastActivity = Date.now();
  const url = new URL(req.url, `http://${host}`);

  if (url.pathname === '/') return send(res, 200, EDITOR, 'text/html');
  if (url.pathname === '/merge.mjs') return send(res, 200, MERGE, 'text/javascript');
  if (url.pathname === '/favicon.ico') return res.writeHead(204).end();
  if (url.pathname === '/api/ping') return send(res, 200, { ok: true, app: 'excalidraw-diagram', version: VERSION, pid: process.pid });
  if (req.method === 'POST' && url.pathname === '/api/shutdown') {
    send(res, 200, { ok: true });
    setTimeout(() => process.exit(0), 50);
    return;
  }

  const file = targetFile(url);
  if (!file) return send(res, 400, { error: 'file must be an absolute path to a .excalidraw file' });

  if (url.pathname === '/api/status') {
    const preview = previewPath(file);
    const entry = open.get(file);
    // Take in a disk change now rather than waiting for the watcher, so freshness is judged on it.
    const disk = entry && readScene(file);
    if (disk && disk.text !== entry.text) { takeDisk(entry, file, disk); broadcast(entry); }
    return send(res, 200, {
      clients: entry ? entry.clients.size : 0,
      preview,
      previewMtime: fs.existsSync(preview) ? fs.statSync(preview).mtimeMs : null,
      // Whether the render shows the current diagram (file rewrites that change nothing visible don't count).
      previewCurrent: entry ? previewSignature.get(file) === visibleSignature(withNotes(entry).elements) : false,
    });
  }

  if (url.pathname === '/api/events') {
    const entry = entryFor(file);
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' });
    res.write(`event: version\ndata: ${JSON.stringify(VERSION)}\n\n`);
    res.write(`data: ${JSON.stringify(withNotes(entry))}\n\n`);
    const lib = readLibrary(file);
    libraryText.set(libraryPath(file), lib);
    try { sendLibrary(res, lib); } catch {}
    entry.clients.add(res);
    const ping = setInterval(() => res.write(': ping\n\n'), 25000);
    req.on('close', () => { clearInterval(ping); entry.clients.delete(res); lastActivity = Date.now(); });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/scene') {
    const entry = entryFor(file);
    let incoming;
    try { incoming = JSON.parse(await body(req)); } catch { return send(res, 400, { error: 'bad json' }); }
    const [all, notes] = splitNotes(incoming.elements ?? []);
    const diagram = unpruned(entry, all);
    const disk = readScene(file)?.scene ?? entry.scene;
    const elements = mergeElements(splitNotes(disk.elements)[0], diagram);
    writeScene(entry, file, { ...disk, elements, files: { ...disk.files, ...incoming.files } });
    saveNotes(entry, file, mergeElements(entry.notes, notes));
    broadcast(entry);
    return send(res, 200, { ok: true });
  }

  if (req.method === 'POST' && url.pathname === '/api/library') {
    let items;
    try { items = JSON.parse(await body(req)); } catch { return send(res, 400, { error: 'bad json' }); }
    const text = JSON.stringify({ type: 'excalidrawlib', version: 2, source: 'diagram', libraryItems: items }, null, 2) + '\n';
    if (text !== readLibrary(file)) {
      libraryText.set(libraryPath(file), text);
      const tmp = `${libraryPath(file)}.${process.pid}.tmp`;
      fs.writeFileSync(tmp, text);
      fs.renameSync(tmp, libraryPath(file));
    }
    return send(res, 200, { ok: true });
  }

  if (req.method === 'POST' && url.pathname === '/api/resolve') {
    const entry = entryFor(file);
    let ids;
    try { ids = new Set(JSON.parse(await body(req)).ids); } catch { return send(res, 400, { error: 'bad json' }); }
    const found = new Set();
    const notes = entry.notes.map((e) => {
      const owner = [e.id, e.containerId, e.startBinding?.elementId].find((id) => ids.has(id));
      if (!owner || e.isDeleted) return e;
      found.add(owner);
      return { ...e, isDeleted: true, version: (e.version ?? 1) + 1 };
    });
    saveNotes(entry, file, notes);
    broadcast(entry);
    return send(res, 200, { resolved: [...found] });
  }

  // Render one frame at full size: ask an open tab, wait for its PNG.
  if (req.method === 'POST' && url.pathname === '/api/render-frame') {
    const entry = open.get(file);
    const tab = entry && [...entry.clients][0];
    if (!tab) return send(res, 409, { error: 'no browser tab shows this diagram; run `open` first' });
    const id = Math.random().toString(36).slice(2);
    const timer = setTimeout(() => { frameRequests.delete(id); send(res, 504, { error: 'the tab did not render the frame' }); }, 20000);
    frameRequests.set(id, { res, timer });
    tab.write(`event: render-frame\ndata: ${JSON.stringify({ id, frame: url.searchParams.get('frame') ?? '' })}\n\n`);
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/frame-rendered') {
    const pending = frameRequests.get(url.searchParams.get('id'));
    const data = await body(req);
    send(res, 200, { ok: true });
    if (!pending) return;
    clearTimeout(pending.timer);
    frameRequests.delete(url.searchParams.get('id'));
    const error = req.headers['x-error'];
    if (error) return send(pending.res, 404, { error: decodeURIComponent(error) });
    const target = framePath(file, decodeURIComponent(req.headers['x-frame'] ?? 'frame'));
    fs.writeFileSync(target, data);
    return send(pending.res, 200, { path: target });
  }

  if (req.method === 'POST' && url.pathname === '/api/preview') {
    fs.writeFileSync(previewPath(file), await body(req));
    previewSignature.set(file, req.headers['x-signature'] ?? '');
    return send(res, 200, { ok: true });
  }

  send(res, 404, { error: 'not found' });
});

server.listen(PORT, '127.0.0.1', () => console.log(`diagram server on http://127.0.0.1:${PORT}`));

// Drop deleted elements once they've been deleted for long enough.
function sweep() {
  const now = Date.now();
  for (const [file, entry] of open) {
    let dropped = 0;
    for (const e of entry.scene.elements) {
      if (!e.isDeleted) { entry.deletedSince.delete(e.id); continue; }
      if (!entry.deletedSince.has(e.id)) entry.deletedSince.set(e.id, now);
      else if (now - entry.deletedSince.get(e.id) >= TOMBSTONE_TTL_MS) { entry.pruned.add(e.id); dropped++; }
    }
    if (!dropped) continue;
    fs.writeFileSync(prunedPath(file), JSON.stringify([...entry.pruned]));
    writeScene(entry, file, entry.scene);
  }
}
setInterval(sweep, Math.min(60 * 1000, TOMBSTONE_TTL_MS / 2)).unref();

setInterval(() => {
  const clients = [...open.values()].reduce((n, e) => n + e.clients.size, 0);
  if (clients === 0 && Date.now() - lastActivity > IDLE_EXIT_MS) process.exit(0);
}, 60 * 1000).unref();
