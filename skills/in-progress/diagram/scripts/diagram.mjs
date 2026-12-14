#!/usr/bin/env node
// diagram.mjs open <file>     show the diagram live in the browser (opens a tab only if none shows it)
// diagram.mjs changes <file>  outline with what changed since the agent last looked, plus a render
// diagram.mjs preview <file>  print the path of an up-to-date PNG render

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.DIAGRAM_PORT) || 4318;
const BASE = `http://127.0.0.1:${PORT}`;
const STATE = path.join(os.tmpdir(), 'excalidraw-diagram');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const [cmd, arg] = process.argv.slice(2);
if (!['open', 'changes', 'preview'].includes(cmd) || !arg) {
  console.error('usage: diagram.mjs open|changes|preview <file.excalidraw>');
  process.exit(2);
}
const file = path.resolve(arg);
const q = `?file=${encodeURIComponent(file)}`;

const snapshotPath = () =>
  path.join(STATE, 'seen', createHash('sha1').update(file).digest('hex').slice(0, 16) + '.json');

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

async function ensureServer() {
  if ((await get('/api/ping'))?.app === 'excalidraw-diagram') return;
  fs.mkdirSync(STATE, { recursive: true });
  const log = fs.openSync(path.join(STATE, 'server.log'), 'a');
  spawn(process.execPath, [path.join(HERE, 'server.mjs')], { detached: true, stdio: ['ignore', log, log] }).unref();
  for (let i = 0; i < 50; i++) {
    await sleep(100);
    if ((await get('/api/ping'))?.app === 'excalidraw-diagram') return;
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
const textOf = (e) => e.originalText ?? e.text;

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
function outline(before, after) {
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
    if (resized(a, b)) note(id, 'resized');
    else if (JSON.stringify(a.points) !== JSON.stringify(b.points)) note(id, 'reshaped');
    if (a.startBinding?.elementId !== b.startBinding?.elementId || a.endBinding?.elementId !== b.endBinding?.elementId) note(id, `reconnected, was ${oldLabel(a)}`);
    if (restyled(a, b)) note(id, 'restyled');
    if ((a.frameId ?? null) !== (b.frameId ?? null)) note(id, `moved ${b.frameId ? 'into' : 'out of'} a frame`);
  }
  if (!added.size && !notes.size && !removed.length) return null;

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
    const mark = added.has(e.id) ? '+' : notes.has(e.id) ? '~' : ' ';
    const bare = e.type === 'text' ? mark !== ' ' : e.type !== 'frame' && !labelled(e) && !e.startBinding && !e.endBinding;
    const extra = notes.has(e.id) ? `  (${notes.get(e.id).join(', ')})` : '';
    return `${mark} ${label(e)}${bare ? near(e) : ''}${extra}`;
  };
  const readingOrder = (a, b) => Math.round((a.y ?? 0) / 40) - Math.round((b.y ?? 0) / 40) || (a.x ?? 0) - (b.x ?? 0);

  const frames = items.filter((e) => e.type === 'frame').sort(readingOrder);
  const frameIds = new Set(frames.map((f) => f.id));
  const lines = [];
  for (const f of frames) {
    lines.push(describeItem(f));
    for (const e of items.filter((c) => c.frameId === f.id).sort(readingOrder)) lines.push(`  ${describeItem(e)}`);
  }
  for (const e of items.filter((c) => c.type !== 'frame' && !frameIds.has(c.frameId)).sort(readingOrder)) lines.push(describeItem(e));
  if (removed.length) lines.push('Removed:', ...removed.map((r) => `- ${r}`));
  return lines;
}

// Path of a PNG render that includes the latest edit; the open tab renders it.
async function render() {
  await ensureServer();
  const fileMtime = fs.existsSync(file) ? fs.statSync(file).mtimeMs : 0;
  let status;
  for (let i = 0; i < 60; i++) {
    status = await get(`/api/status${q}`);
    if (!status?.clients) return { error: 'no browser tab shows this diagram; run `open` first' };
    if (status.previewMtime && status.previewMtime >= fileMtime) return { path: status.preview };
    await sleep(250);
  }
  return status?.previewMtime ? { path: status.preview, warning: 'may be older than the latest edit' } : { error: 'no render yet' };
}

// ---- commands ----

if (cmd === 'open') {
  await ensureServer();
  const url = `${BASE}/${q}`;
  if (!(await get(`/api/status${q}`))?.clients) openBrowser(url);
  // Wait for the editor to expand simplified elements, so the expansion
  // isn't later reported as the user's changes.
  const pending = () => readElements().some((e) => !('versionNonce' in e) && !e.isDeleted);
  for (let i = 0; i < 80 && pending(); i++) await sleep(250);
  if (pending()) console.error('The editor has not picked up the latest edit yet; is the tab open?');
  markSeen(readElements());
  console.log(url);
}

if (cmd === 'changes') {
  const now = readElements();
  let before = [];
  try { before = JSON.parse(fs.readFileSync(snapshotPath(), 'utf8')); } catch {}
  const lines = outline(before, now);
  if (!lines) console.log('No changes since you last looked.');
  else {
    const r = await render();
    console.log(`Changed since you last looked (+ new, ~ changed):\n${lines.join('\n')}`);
    console.log(r.path ? `\nRender: ${r.path}${r.warning ? ` (${r.warning})` : ''}` : `\nNo render: ${r.error}.`);
  }
  markSeen(now);
}

if (cmd === 'preview') {
  const r = await render();
  if (!r.path) { console.error(`No render: ${r.error}.`); process.exit(1); }
  if (r.warning) console.error(`Warning: render ${r.warning}.`);
  console.log(r.path);
}
