#!/usr/bin/env node
// diagram.mjs open <file>     show the diagram live in the browser (opens a tab only if none shows it)
// diagram.mjs changes <file>  outline with what changed since the agent last looked, plus a render
// diagram.mjs outline <file>  the whole diagram as an outline: frames and what's in them
// diagram.mjs preview <file> [--frame NAME]  print the path of an up-to-date PNG render,
//                                            of the whole diagram or one frame at full size
// diagram.mjs resolve <file> <note-id>...  remove notes the agent has addressed
// diagram.mjs icons <file>                 list the pictures in the library next to the diagram
// diagram.mjs save-icon <file> <name> <element-id>...  save drawn elements as a named picture
// diagram.mjs place-icon <file> <name> <x> <y> [frame-id] [--scale S]  add a copy of a picture to the diagram

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { splitNotes } from './merge.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.DIAGRAM_PORT) || 4318;
const BASE = `http://127.0.0.1:${PORT}`;
const STATE = path.join(os.tmpdir(), 'excalidraw-diagram');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const [cmd, arg, ...rest] = process.argv.slice(2);
const COMMANDS = ['open', 'changes', 'outline', 'preview', 'resolve', 'icons', 'save-icon', 'place-icon'];
if (!COMMANDS.includes(cmd) || !arg) {
  console.error(`usage: diagram.mjs ${COMMANDS.join('|')} <file.excalidraw> [...]  (see the top of this file)`);
  process.exit(2);
}
const file = path.resolve(arg);
const q = `?file=${encodeURIComponent(file)}`;

const snapshotPath = () =>
  path.join(STATE, 'seen', createHash('sha1').update(file).digest('hex').slice(0, 16) + '.json');

const notesPath = () =>
  path.join(STATE, 'notes', createHash('sha1').update(file).digest('hex').slice(0, 16) + '.json');

function readNotes() {
  try { return JSON.parse(fs.readFileSync(notesPath(), 'utf8')); } catch { return []; }
}

function readElements() {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')).elements ?? []; } catch { return []; }
}

function markSeen(elements) {
  fs.mkdirSync(path.dirname(snapshotPath()), { recursive: true });
  fs.writeFileSync(snapshotPath(), JSON.stringify(elements));
}

async function get(p) {
  try { const r = await fetch(BASE + p); return r.ok ? r.json() : null; } catch { return null; }
}

// Same hash the server computes over its code; a mismatch means the running server is outdated.
const VERSION = createHash('sha1')
  .update(['server.mjs', 'merge.mjs', 'editor.html'].map((f) => fs.readFileSync(path.join(HERE, f), 'utf8')).join('\0'))
  .digest('hex').slice(0, 12);

async function ensureServer() {
  const ping = await get('/api/ping');
  if (ping?.app === 'excalidraw-diagram' && ping.version === VERSION) return false;
  if (ping?.app === 'excalidraw-diagram') {
    // Outdated: replace it. Open tabs reconnect and reload themselves.
    await fetch(`${BASE}/api/shutdown`, { method: 'POST' }).catch(() => {});
    for (let i = 0; i < 30 && (await get('/api/ping')); i++) await sleep(100);
  }
  fs.mkdirSync(STATE, { recursive: true });
  const log = fs.openSync(path.join(STATE, 'server.log'), 'a');
  spawn(process.execPath, [path.join(HERE, 'server.mjs')], { detached: true, stdio: ['ignore', log, log] }).unref();
  for (let i = 0; i < 50; i++) {
    await sleep(100);
    if ((await get('/api/ping'))?.app === 'excalidraw-diagram') return true;
  }
  throw new Error(`server did not start on port ${PORT}; see ${path.join(STATE, 'server.log')}`);
}

function openBrowser(url) {
  const [bin, args] = process.platform === 'darwin' ? ['open', [url]]
    : process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]]
    : ['xdg-open', [url]];
  spawn(bin, args, { detached: true, stdio: 'ignore' }).unref();
}

// ---- describing changes ----

// `text` holds the wrapped version; `originalText` is what was typed.
const textOf = (e) => (e.originalText ?? e.text ?? '').replace(/\s*\n\s*/g, ' ');

function labeller(elements) {
  const byId = new Map(elements.map((e) => [e.id, e]));
  const boundText = (e) => elements.find((t) => t.type === 'text' && t.containerId === e.id && !t.isDeleted);
  const label = (e) => {
    if (!e) return '?';
    if (e.type === 'text') return `"${textOf(e)}"`;
    if (e.type === 'frame') return `frame "${e.name ?? ''}"`;
    const bound = boundText(e);
    const text = bound && textOf(bound);
    if (e.type === 'arrow' || e.type === 'line') {
      const from = e.startBinding ? label(byId.get(e.startBinding.elementId)) : null;
      const to = e.endBinding ? label(byId.get(e.endBinding.elementId)) : null;
      const ends = from || to ? ` ${from ?? '·'} → ${to ?? '·'}` : '';
      return `${e.type}${ends}${text ? ` "${text}"` : ''}`;
    }
    return text ? `${e.type} "${text}"` : e.type;
  };
  return label;
}

const STYLE = {
  strokeColor: '#1e1e1e', backgroundColor: 'transparent', fillStyle: 'solid', strokeWidth: 2,
  strokeStyle: 'solid', opacity: 100, roughness: 1, fontSize: 20,
};
const restyled = (a, b) => Object.entries(STYLE).some(([k, d]) => (a[k] ?? d) !== (b[k] ?? d));
const moved = (a, b) => Math.abs((a.x ?? 0) - (b.x ?? 0)) > 1 || Math.abs((a.y ?? 0) - (b.y ?? 0)) > 1;
const resized = (a, b) => Math.abs((a.width ?? 0) - (b.width ?? 0)) > 1 || Math.abs((a.height ?? 0) - (b.height ?? 0)) > 1;

const isBoundText = (e) => e.type === 'text' && e.containerId;
const centre = (e) => [(e.x ?? 0) + (e.width ?? 0) / 2, (e.y ?? 0) + (e.height ?? 0) / 2];

// The whole diagram as an outline (frames, then what's in them, in reading order),
// with new (+) and changed (~) elements marked in place and removed ones listed after.
function outline(before, after, { all = false } = {}) {
  const was = new Map(before.filter((e) => !e.isDeleted).map((e) => [e.id, e]));
  const now = new Map(after.filter((e) => !e.isDeleted).map((e) => [e.id, e]));
  const oldLabel = labeller(before), label = labeller(after);
  const notes = new Map();
  const note = (id, s) => notes.set(id, [...(notes.get(id) ?? []), s]);
  const added = new Set();
  const removed = [];

  for (const [id, e] of now) {
    if (was.has(id)) continue;
    if (isBoundText(e) && now.has(e.containerId)) { if (was.has(e.containerId)) note(e.containerId, 'label added'); }
    else added.add(id);
  }
  for (const [id, e] of was) {
    if (now.has(id)) continue;
    if (isBoundText(e) && was.has(e.containerId)) { if (now.has(e.containerId)) note(e.containerId, `label "${textOf(e)}" removed`); }
    else removed.push(oldLabel(e));
  }
  for (const [id, b] of now) {
    const a = was.get(id);
    if (!a) continue;
    if (textOf(a) !== textOf(b)) note(isBoundText(b) && now.has(b.containerId) ? b.containerId : id, `text was "${textOf(a)}"`);
    if (isBoundText(b)) continue;
    if (a.name !== b.name) note(id, `was "${a.name}"`);
    if (moved(a, b)) note(id, 'moved');
    if (resized(a, b) && b.type !== 'text') note(id, 'resized');
    else if (JSON.stringify(a.points) !== JSON.stringify(b.points)) note(id, 'reshaped');
    if (a.startBinding?.elementId !== b.startBinding?.elementId || a.endBinding?.elementId !== b.endBinding?.elementId) note(id, `reconnected, was ${oldLabel(a)}`);
    if (restyled(a, b)) note(id, 'restyled');
    if ((a.frameId ?? null) !== (b.frameId ?? null)) note(id, `moved ${b.frameId ? 'into' : 'out of'} a frame`);
  }
  if (!all && !added.size && !notes.size && !removed.length) return null;

  // Unlabelled things (a scribble, a bare arrow) are described by what they sit near.
  const items = [...now.values()].filter((e) => !isBoundText(e));
  const labelled = (e) => e.type === 'text' || [...now.values()].some((t) => t.type === 'text' && t.containerId === e.id);
  const anchors = items.filter((e) => e.type !== 'frame' && e.type !== 'arrow' && e.type !== 'line' && labelled(e));
  const near = (e) => {
    const [x, y] = centre(e);
    let best = null, dist = Infinity;
    for (const a of anchors) {
      if (a.id === e.id) continue;
      const [ax, ay] = centre(a);
      const d = Math.hypot(ax - x, ay - y);
      if (d < dist) { dist = d; best = a; }
    }
    return best ? ` near ${label(best)}` : '';
  };
  const describeItem = (e) => {
    const mark = all ? ' ' : added.has(e.id) ? '+' : notes.has(e.id) ? '~' : ' ';
    const bare = e.type === 'text' ? mark !== ' ' : e.type !== 'frame' && !labelled(e) && !e.startBinding && !e.endBinding;
    const extra = notes.has(e.id) ? `  (${notes.get(e.id).join(', ')})` : '';
    return `${mark} ${label(e)}${bare ? near(e) : ''}${extra}`;
  };
  const readingOrder = (a, b) => Math.round((a.y ?? 0) / 40) - Math.round((b.y ?? 0) / 40) || (a.x ?? 0) - (b.x ?? 0);

  const marked = (e) => all || added.has(e.id) || notes.has(e.id);
  const frames = items.filter((e) => e.type === 'frame').sort(readingOrder);
  const frameIds = new Set(frames.map((f) => f.id));
  const lines = [];
  // In a whole-diagram outline, list what's labelled and count the rest (picture parts).
  const tick = (e) => e.type === 'text' && /^[\d\s.,%+\-−]{1,6}$/.test(textOf(e));
  const listed = (e) => !all || ((labelled(e) || e.startBinding || e.endBinding) && !tick(e));
  for (const f of frames) {
    const inFrame = items.filter((c) => c.frameId === f.id && marked(c)).sort(readingOrder);
    if (!marked(f) && !inFrame.length) continue;
    lines.push(describeItem(f));
    for (const e of inFrame.filter(listed)) lines.push(`  ${describeItem(e)}`);
    const unlabelled = inFrame.length - inFrame.filter(listed).length;
    if (all && unlabelled) lines.push(`  (+ ${unlabelled} unlabelled: picture parts, axes, ticks, marks)`);
  }
  for (const e of items.filter((c) => c.type !== 'frame' && !frameIds.has(c.frameId) && marked(c)).sort(readingOrder)) lines.push(describeItem(e));
  if (removed.length) lines.push('Removed:', ...removed.map((r) => `- ${r}`));
  return lines;
}

// ---- notes ----

const boundsOf = (e) => {
  if (e.points?.length) {
    const xs = e.points.map((p) => e.x + p[0]), ys = e.points.map((p) => e.y + p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  }
  return [e.x ?? 0, e.y ?? 0, (e.x ?? 0) + (e.width ?? 0), (e.y ?? 0) + (e.height ?? 0)];
};
const gap = (a, b) => {
  const [a1, a2, a3, a4] = boundsOf(a), [b1, b2, b3, b4] = boundsOf(b);
  return Math.hypot(Math.max(0, b1 - a3, a1 - b3), Math.max(0, b2 - a4, a2 - b4));
};

function noteLines(beforeNotes, afterNotes, diagram) {
  const live = (els) => els.filter((e) => !e.isDeleted);
  const textFor = (els, n) => { const t = els.find((e) => e.containerId === n.id && !e.isDeleted); return t ? textOf(t) : ''; };
  const before = live(beforeNotes), after = live(afterNotes);
  const label = labeller(diagram);
  const byId = new Map(diagram.map((e) => [e.id, e]));
  const things = diagram.filter((e) => !e.isDeleted && !isBoundText(e) && !['frame', 'arrow', 'line'].includes(e.type));
  return after.filter((n) => n.type !== 'text' && n.type !== 'arrow').map((n) => {
    const old = before.find((b) => b.id === n.id);
    const text = textFor(after, n);
    const mark = !old ? '+' : textFor(before, old) !== text ? '~' : ' ';
    const targets = after.filter((a) => a.type === 'arrow' && a.startBinding?.elementId === n.id && a.endBinding)
      .map((a) => byId.get(a.endBinding.elementId)).filter((e) => e && !e.isDeleted);
    let where;
    if (targets.length) where = `on ${targets.map(label).join(', ')}`;
    else {
      const nearby = things.map((e) => [gap(n, e), e]).filter(([d]) => d < 150).sort((x, y) => x[0] - y[0]).slice(0, 3);
      where = nearby.length ? `beside ${nearby.map(([, e]) => label(e)).join(', ')}` : 'on the diagram as a whole';
    }
    return `${mark} [${n.id}] ${where}: ${text}`;
  });
}

// Path of a PNG render that includes the latest edit; the open tab renders it.
async function render() {
  await ensureServer();
  let status;
  for (let i = 0; i < 60; i++) {
    status = await get(`/api/status${q}`);
    // Give a tab a few seconds to (re)connect, e.g. after a server restart.
    if (!status?.clients) { if (i >= 20) return { error: 'no browser tab shows this diagram; run `open` first' }; await sleep(250); continue; }
    if (status.previewCurrent) return { path: status.preview };
    await sleep(250);
  }
  return status?.previewMtime ? { path: status.preview, warning: 'may be older than the latest edit' } : { error: 'no render yet' };
}

// ---- commands ----

if (cmd === 'open') {
  const started = await ensureServer();
  const url = `${BASE}/${q}`;
  const hasTab = async () => (await get(`/api/status${q}`))?.clients > 0;
  // After a (re)start, give an existing tab a few seconds to reconnect before opening another.
  let shown = await hasTab();
  for (let i = 0; started && !shown && i < 20; i++) { await sleep(250); shown = await hasTab(); }
  if (!shown) openBrowser(url);
  // Wait for the editor to expand simplified elements, so the expansion
  // isn't later reported as the user's changes.
  const pending = () => readElements().some((e) => !('versionNonce' in e) && !e.isDeleted);
  for (let i = 0; i < 80 && pending(); i++) await sleep(250);
  if (pending()) console.error('The editor has not picked up the latest edit yet; is the tab open?');
  markSeen([...readElements(), ...readNotes()]);
  console.log(url);
}

if (cmd === 'outline') {
  const [diagram] = splitNotes(readElements());
  console.log(outline(diagram, diagram, { all: true }).join('\n'));
}

if (cmd === 'changes') {
  const now = [...readElements(), ...readNotes()];
  let before = [];
  try { before = JSON.parse(fs.readFileSync(snapshotPath(), 'utf8')); } catch {}
  const [beforeDiagram, beforeNotes] = splitNotes(before);
  const [nowDiagram, nowNotes] = splitNotes(now);
  const lines = outline(beforeDiagram, nowDiagram);
  const notes = noteLines(beforeNotes, nowNotes, nowDiagram);
  const newNotes = notes.some((l) => l[0] !== ' ');
  if (lines) console.log(`Changed since you last looked (+ new, ~ changed; by frame):\n${lines.join('\n')}`);
  else console.log('No changes to the diagram since you last looked.');
  if (notes.length) console.log(`\nNotes from the user (resolve each once addressed):\n${notes.join('\n')}`);
  if (lines || newNotes) {
    const r = await render();
    console.log(r.path ? `\nRender: ${r.path}${r.warning ? ` (${r.warning})` : ''}` : `\nNo render: ${r.error}.`);
  }
  markSeen(now);
}

if (cmd === 'resolve') {
  if (!rest.length) { console.error('usage: diagram.mjs resolve <file.excalidraw> <note-id>...'); process.exit(2); }
  await ensureServer();
  const r = await fetch(`${BASE}/api/resolve${q}`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ids: rest }),
  }).then((x) => x.json());
  const missing = rest.filter((id) => !r.resolved?.includes(id));
  console.log(`Resolved ${r.resolved?.length ?? 0} note(s).${missing.length ? ` Not found: ${missing.join(', ')}` : ''}`);
}

// ---- picture library ----

const libraryPath = () => path.join(path.dirname(file), 'library.excalidrawlib');
const readLibrary = () => {
  try { return JSON.parse(fs.readFileSync(libraryPath(), 'utf8')).libraryItems ?? []; } catch { return []; }
};
function writeJson(target, data) {
  const tmp = `${target}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(tmp, target);
}
const randomId = () => Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
const sizeOf = (els) => {
  const bs = els.map(boundsOf);
  const x = Math.min(...bs.map((b) => b[0])), y = Math.min(...bs.map((b) => b[1]));
  return { x, y, width: Math.max(...bs.map((b) => b[2])) - x, height: Math.max(...bs.map((b) => b[3])) - y };
};

if (cmd === 'icons') {
  const items = readLibrary();
  if (!items.length) console.log(`No pictures yet in ${libraryPath()}.`);
  for (const item of items) {
    const { width, height } = sizeOf(item.elements);
    console.log(`${item.name ?? item.id}  (${Math.round(width)}×${Math.round(height)})`);
  }
}

if (cmd === 'save-icon') {
  const [name, ...ids] = rest;
  if (!name || !ids.length) { console.error('usage: diagram.mjs save-icon <file> <name> <element-id>...'); process.exit(2); }
  const elements = readElements().filter((e) => !e.isDeleted);
  const wanted = new Set(ids);
  const picked = elements.filter((e) => wanted.has(e.id) || wanted.has(e.containerId));
  if (picked.length < ids.length || picked.some((e) => !('versionNonce' in e))) {
    console.error('Some ids are missing or not expanded yet; run `open` first, then save.');
    process.exit(1);
  }
  const { x, y } = sizeOf(picked);
  const keep = new Set(picked.map((e) => e.id));
  const icon = picked.map((e) => ({
    ...e, x: e.x - x, y: e.y - y, frameId: null,
    boundElements: (e.boundElements ?? []).filter((b) => keep.has(b.id)),
    startBinding: e.startBinding && keep.has(e.startBinding.elementId) ? e.startBinding : null,
    endBinding: e.endBinding && keep.has(e.endBinding.elementId) ? e.endBinding : null,
  }));
  const items = readLibrary().filter((i) => i.name !== name);
  items.push({ id: randomId(), status: 'unpublished', created: Date.now(), name, elements: icon });
  writeJson(libraryPath(), { type: 'excalidrawlib', version: 2, source: 'diagram', libraryItems: items });
  console.log(`Saved "${name}" (${icon.length} elements) to ${libraryPath()}.`);
}

if (cmd === 'place-icon') {
  const scaleAt = rest.indexOf('--scale');
  const k = scaleAt >= 0 ? Number(rest[scaleAt + 1]) : 1;
  const args = scaleAt >= 0 ? rest.filter((_, i) => i !== scaleAt && i !== scaleAt + 1) : rest;
  const [name, xs, ys, frameId] = args;
  const item = readLibrary().find((i) => i.name === name);
  if (!item || xs === undefined || ys === undefined || !(k > 0)) {
    console.error(item ? 'usage: diagram.mjs place-icon <file> <name> <x> <y> [frame-id] [--scale S]' : `No picture named "${name}"; run \`icons\`.`);
    process.exit(1);
  }
  const box = sizeOf(item.elements);
  const ids = new Map(item.elements.map((e) => [e.id, randomId()]));
  const groups = new Map();
  const group = randomId();
  const remap = (id) => ids.get(id) ?? id;
  const placed = item.elements.map((e) => ({
    ...e,
    id: remap(e.id),
    x: (e.x - box.x) * k + Number(xs), y: (e.y - box.y) * k + Number(ys),
    width: (e.width ?? 0) * k, height: (e.height ?? 0) * k,
    ...(e.points ? { points: e.points.map(([px, py]) => [px * k, py * k]) } : {}),
    ...(e.fontSize ? { fontSize: e.fontSize * k } : {}),
    groupIds: [...(e.groupIds ?? []).map((g) => groups.get(g) ?? groups.set(g, randomId()).get(g)), group],
    containerId: e.containerId ? remap(e.containerId) : e.containerId ?? null,
    boundElements: (e.boundElements ?? []).map((b) => ({ ...b, id: remap(b.id) })),
    startBinding: e.startBinding ? { ...e.startBinding, elementId: remap(e.startBinding.elementId) } : null,
    endBinding: e.endBinding ? { ...e.endBinding, elementId: remap(e.endBinding.elementId) } : null,
    frameId: frameId ?? null,
    version: 1, versionNonce: Math.floor(Math.random() * 2 ** 31), seed: Math.floor(Math.random() * 2 ** 31),
    index: null, isDeleted: false, updated: Date.now(),
  }));
  const scene = JSON.parse(fs.readFileSync(file, 'utf8'));
  scene.elements.push(...placed);
  writeJson(file, scene);
  console.log(`Placed "${name}" at ${xs},${ys}, ${Math.round(box.width * k)}×${Math.round(box.height * k)}, grouped. Element ids: ${placed.map((e) => e.id).join(' ')}`);
}

if (cmd === 'preview' && rest[0] === '--frame') {
  const frame = rest.slice(1).join(' ');
  const r = await render(); // make sure the tab has the latest edit first
  if (!r.path) { console.error(`No render: ${r.error}.`); process.exit(1); }
  const res = await fetch(`${BASE}/api/render-frame${q}&frame=${encodeURIComponent(frame)}`, { method: 'POST' }).then((x) => x.json());
  if (!res.path) { console.error(`No render: ${res.error}.`); process.exit(1); }
  console.log(res.path);
} else if (cmd === 'preview') {
  const r = await render();
  if (!r.path) { console.error(`No render: ${r.error}.`); process.exit(1); }
  if (r.warning) console.error(`Warning: render ${r.warning}.`);
  console.log(r.path);
}
