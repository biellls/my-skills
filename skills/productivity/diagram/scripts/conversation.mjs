#!/usr/bin/env node
// conversation.mjs [--since TIME]  print what the user and the agent said in this Claude Code session,
//                                  without tool calls, tool output or loaded skills.
// A sub-agent has its parent's session id, so it gets the conversation it was launched from.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const since = args[0] === '--since' ? Date.parse(args[1]) : 0;
if (Number.isNaN(since) || (args.length && args[0] !== '--since')) {
  console.error('usage: conversation.mjs [--since TIME]');
  process.exit(2);
}

const session = process.env.CLAUDE_CODE_SESSION_ID;
const projects = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), 'projects');
const transcript = session && fs.existsSync(projects) && fs.readdirSync(projects)
  .map((p) => path.join(projects, p, `${session}.jsonl`)).find((f) => fs.existsSync(f));
if (!transcript) {
  console.error('No transcript found for this session.');
  process.exit(1);
}

for (const line of fs.readFileSync(transcript, 'utf8').split('\n')) {
  let entry;
  try { entry = JSON.parse(line); } catch { continue; } // blank, or still being written
  const { type, timestamp, message, origin } = entry;
  if (type !== 'user' && type !== 'assistant') continue;
  if (entry.isMeta || entry.isSidechain || entry.isCompactSummary) continue;
  if (type === 'user' && origin && origin.kind !== 'human') continue; // notifications, other agents
  if (Date.parse(timestamp) <= since) continue;
  const content = message?.content;
  const text = typeof content === 'string' ? content
    : (content ?? []).filter((c) => c.type === 'text').map((c) => c.text).join('\n');
  if (text.trim()) console.log(`## ${type === 'user' ? 'User' : 'Agent'}, ${timestamp}\n\n${text.trim()}\n`);
}
