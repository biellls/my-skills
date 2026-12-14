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
import { mergeElements, signature } from './merge.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.DIAGRAM_PORT) || 4318;
const PREVIEWS = path.join(os.tmpdir(), 'excalidraw-diagram', 'previews');
const IDLE_EXIT_MS = 30 * 60 * 1000;
fs.mkdirSync(PREVIEWS, { recursive: true });

const emptyScene = () => ({
  type: 'excalidraw', version: 2, source: 'diagram',
  elements: [], appState: { viewBackgroundColor: '#ffffff' }, files: {},
});

// abs path -> { clients: Set<res>, text: last text we read or wrote, scene }
const open = new Map();
let lastActivity = Date.now();

const previewPath = (file) =>
  path.join(PREVIEWS, createHash('sha1').update(file).digest('hex').slice(0, 16) + '.png');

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
  const text = JSON.stringify(scene, null, 2) + '\n';
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
  entry.text = text;
  entry.scene = scene;
}

function broadcast(entry) {
  const msg = `data: ${JSON.stringify(entry.scene)}\n\n`;
  for (const res of entry.clients) res.write(msg);
}

function entryFor(file) {
  let entry = open.get(file);
  if (entry) return entry;
  const read = readScene(file) ?? { text: null, scene: emptyScene() };
  entry = { clients: new Set(), text: read.text, scene: read.scene };
  open.set(file, entry);
  // Disk changes (the agent editing the file): merge with what we last knew, so a
  // write based on a stale read can't undo the user's newer edits.
  fs.watchFile(file, { interval: 250 }, () => {
    const disk = readScene(file);
    if (!disk || disk.text === entry.text) return;
    const elements = mergeElements(disk.scene.elements, entry.scene.elements);
    const scene = { ...disk.scene, elements, files: { ...entry.scene.files, ...disk.scene.files } };
    if (signature(elements) !== signature(disk.scene.elements)) writeScene(entry, file, scene);
    else { entry.text = disk.text; entry.scene = scene; }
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

  if (url.pathname === '/') return send(res, 200, fs.readFileSync(path.join(HERE, 'editor.html')), 'text/html');
  if (url.pathname === '/merge.mjs') return send(res, 200, fs.readFileSync(path.join(HERE, 'merge.mjs')), 'text/javascript');
  if (url.pathname === '/favicon.ico') return res.writeHead(204).end();
  if (url.pathname === '/api/ping') return send(res, 200, { ok: true, app: 'excalidraw-diagram' });

  const file = targetFile(url);
  if (!file) return send(res, 400, { error: 'file must be an absolute path to a .excalidraw file' });

  if (url.pathname === '/api/status') {
    const preview = previewPath(file);
    const entry = open.get(file);
    return send(res, 200, {
      clients: entry ? entry.clients.size : 0,
      preview,
      previewMtime: fs.existsSync(preview) ? fs.statSync(preview).mtimeMs : null,
    });
  }

  if (url.pathname === '/api/events') {
    const entry = entryFor(file);
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' });
    res.write(`data: ${JSON.stringify(entry.scene)}\n\n`);
    entry.clients.add(res);
    const ping = setInterval(() => res.write(': ping\n\n'), 25000);
    req.on('close', () => { clearInterval(ping); entry.clients.delete(res); lastActivity = Date.now(); });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/scene') {
    const entry = entryFor(file);
    let incoming;
    try { incoming = JSON.parse(await body(req)); } catch { return send(res, 400, { error: 'bad json' }); }
    const disk = readScene(file)?.scene ?? entry.scene;
    const elements = mergeElements(disk.elements, incoming.elements ?? []);
    writeScene(entry, file, { ...disk, elements, files: { ...disk.files, ...incoming.files } });
    broadcast(entry);
    return send(res, 200, { ok: true });
  }

  if (req.method === 'POST' && url.pathname === '/api/preview') {
    fs.writeFileSync(previewPath(file), await body(req));
    return send(res, 200, { ok: true });
  }

  send(res, 404, { error: 'not found' });
});

server.listen(PORT, '127.0.0.1', () => console.log(`diagram server on http://127.0.0.1:${PORT}`));

setInterval(() => {
  const clients = [...open.values()].reduce((n, e) => n + e.clients.size, 0);
  if (clients === 0 && Date.now() - lastActivity > IDLE_EXIT_MS) process.exit(0);
}, 60 * 1000).unref();
