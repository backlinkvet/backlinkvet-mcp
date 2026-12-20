#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio bridge to BacklinkVet's public Streamable HTTP endpoint (https://backlinkvet.com/mcp).
 * Works with Claude Code, Cursor, Codex CLI, Gemini CLI, Antigravity, and automated MCP directory scanners.
 */
import readline from 'node:readline';

const ENDPOINT = process.env.BACKLINKVET_MCP_URL || 'https://backlinkvet.com/mcp';

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n');
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(msg),
    });
    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (text.trim()) process.stdout.write(text.trim() + '\n');
  } catch (err) {
    if (msg.id !== undefined && msg.id !== null) {
      process.stdout.write(JSON.stringify({
        jsonrpc: '2.0',
        id: msg.id,
        error: { code: -32603, message: `Upstream error: ${err.message}` },
      }) + '\n');
    }
  }
});
