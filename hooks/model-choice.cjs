'use strict';
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const WHY = 'Opus high is for analysis nobody will check, or after Opus low failed at this very task. If that is so, add the line `Why stronger: …` to the order and call again.';
const ASKED = 'Only when the person asked for it. If they did, add the line `The person asked: "…"` with their words and call again.';

const list = () => fs.readFileSync(path.join(__dirname, '..', 'skills', 'model-choice', 'list.md'), 'utf8').trim();

const effortOf = (options) => Array.isArray(options)
  ? options.find((o) => o.id === 'effort' || o.id === 'reasoningEffort')?.value
  : options?.effort ?? options?.reasoningEffort;

const order = (at, text) => ({ model: at?.model, effort: effortOf(at?.options), text });

// T3's own files: a Node.js without node:sqlite, or a change of their shape, throws and the call goes through.
function runsOn({ threadId, environmentId }) {
  const data = path.join(process.env.T3CODE_HOME || path.join(os.homedir(), '.t3'), 'userdata');
  if (environmentId && environmentId !== fs.readFileSync(path.join(data, 'environment-id'), 'utf8').trim()) return null;
  const { DatabaseSync } = require('node:sqlite');
  const db = new DatabaseSync(path.join(data, 'statev2.sqlite'), { readOnly: true });
  const row = db.prepare('SELECT payload_json FROM orchestration_v2_projection_threads WHERE thread_id = ?').get(threadId);
  return row && JSON.parse(row.payload_json).modelSelection;
}

function orders(tool, input) {
  if (tool === 'Agent') return [{ model: input.model, effort: input.effort, text: input.prompt }];
  switch (/^mcp__.+__([a-z0-9_]+)$/.exec(tool)?.[1]) {
    case 'delegate_task': return [order(input.target, input.task)];
    case 'create_threads': return input.threads.map((t) => order(t.target, t.prompt));
    case 't3_thread_launch':
    case 't3_thread_configure': return [order(input.modelSelection, input.message)];
    case 'schedule_task': return [order(input.modelSelection, input.prompt)];
    case 't3_thread_send': return [{ ...order(runsOn(input), input.message), again: true }];
    default: return [];
  }
}

function missing({ model, effort, text }) {
  const name = String(model ?? '').toLowerCase();
  if (!/claude|opus|sonnet|fable/.test(name) || name.includes('haiku')) return null;
  const said = typeof text === 'string' ? text : '';
  if (name.includes('fable') || effort === 'xhigh' || effort === 'max') {
    return /^[ \t]*The person asked:[ \t]*["“].*\S.*["”]/m.test(said) ? null : ASKED;
  }
  if (name.includes('opus') && effort === 'high') {
    return /^[ \t]*Why stronger:[ \t]*\S/m.test(said) ? null : WHY;
  }
  return null;
}

// A call that carries no order has nowhere to put the line, and a message may need none: saying it twice is the answer.
function repeated(call) {
  const key = crypto.createHash('sha1').update(JSON.stringify([call.session_id, call.tool_name, call.tool_input])).digest('hex');
  const file = path.join(os.tmpdir(), `model-choice-${os.userInfo().uid}-${key}`);
  try {
    if (Date.now() - fs.statSync(file).mtimeMs < 10 * 60 * 1000) return true;
  } catch {}
  fs.writeFileSync(file, '');
  return false;
}

function stop(call) {
  const all = orders(call.tool_name, call.tool_input);
  const stopped = all.map((o) => ({ ...o, answer: missing(o) })).filter((o) => o.answer);
  if (!stopped.length) return null;
  if (stopped.every((o) => o.again || !o.text) && repeated(call)) return null;
  const answer = stopped.some((o) => o.answer === ASKED) ? ASKED : WHY;
  return {
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: `${list()}\n\n${answer}`,
    },
  };
}

function start(program) {
  const text = list();
  if (program === 'copilot') return { additionalContext: text };
  if (program === 'cursor') return { additional_context: text };
  if (program === 'antigravity') return { injectSteps: [{ systemMessage: { systemMessage: text } }] };
  return { hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text } };
}

try {
  const [mode, program] = process.argv.slice(2);
  const out = mode === 'list' ? start(program) : stop(JSON.parse(fs.readFileSync(0, 'utf8')));
  if (out) process.stdout.write(JSON.stringify(out));
} catch {}
