'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const list = read('skills/model-choice/list.md').trim();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'model-choice-test-'));
process.on('exit', () => fs.rmSync(tmp, { recursive: true, force: true }));

function hook(args, input, script = path.join(root, 'hooks/model-choice.cjs')) {
  const run = spawnSync(process.execPath, [script, ...args], { input, encoding: 'utf8', env: { ...process.env, TMPDIR: tmp, T3CODE_HOME: tmp } });
  assert.strictEqual(run.status, 0);
  return run.stdout && JSON.parse(run.stdout);
}
const answer = (tool_name, tool_input) => hook(['stop'], JSON.stringify({ session_id: 's', tool_name, tool_input }))
  ?.hookSpecificOutput?.permissionDecisionReason ?? '';
const agent = (model, effort, prompt = 'Do it.') => answer('Agent', { model, effort, prompt });
const t3 = (name, input) => answer(`mcp__t3-code__${name}`, input);
const high = { model: 'claude-opus-5-6', options: { effort: 'high' } };

test('silent calls', () => {
  assert.strictEqual(agent('haiku', 'max'), '');
  assert.strictEqual(agent('sonnet', 'medium'), '');
  assert.strictEqual(agent('opus', 'medium'), '');
  assert.strictEqual(agent('opus', undefined), '');
  assert.strictEqual(agent(undefined, 'max'), '');
  assert.strictEqual(t3('delegate_task', { task: 'x', target: { model: 'gpt-6.3-astra', options: { effort: 'xhigh' } } }), '');
  assert.strictEqual(t3('schedule_task', { prompt: 'x' }), '');
});

test('Opus high needs the line', () => {
  const said = agent('opus', 'high');
  assert.ok(said.startsWith(`${list}\n\nOpus high is for`));
  assert.strictEqual(agent('opus', 'high', 'Do it.\nWhy stronger: Opus low failed at it.'), '');
});

test('Fable, xhigh and max need the words of the person', () => {
  for (const [model, effort] of [['fable', 'low'], ['sonnet', 'xhigh'], ['claude-opus-5-6', 'max']]) {
    assert.match(agent(model, effort, 'Why stronger: hard.'), /Only when the person asked/);
    assert.strictEqual(agent(model, effort, 'The person asked: "use it"\nDo it.'), '');
  }
});

test('the T3 tools', () => {
  assert.match(t3('delegate_task', { task: 'x', target: high }), /Why stronger/);
  assert.match(t3('t3_thread_launch', { title: 't', message: 'x', modelSelection: high }), /Why stronger/);
  assert.match(t3('create_threads', { threads: [{ prompt: 'x' }, { prompt: 'y', target: high }] }), /Why stronger/);
  assert.match(t3('schedule_task', { prompt: 'x', modelSelection: high }), /Why stronger/);
});

test('a call with no order passes when made again', () => {
  const call = { threadId: 'a', modelSelection: high };
  assert.match(t3('t3_thread_configure', call), /Why stronger/);
  assert.strictEqual(t3('t3_thread_configure', call), '');
});

let sqlite;
try { sqlite = require('node:sqlite'); } catch {}

test('a message to a thread that runs stronger', { skip: !sqlite }, () => {
  const send = (threadId, more) => t3('t3_thread_send', { threadId, message: 'x', ...more });
  assert.strictEqual(send('high'), '');
  const data = path.join(tmp, 'userdata');
  fs.mkdirSync(data);
  fs.writeFileSync(path.join(data, 'environment-id'), 'here\n');
  const db = new sqlite.DatabaseSync(path.join(data, 'statev2.sqlite'));
  db.exec('CREATE TABLE orchestration_v2_projection_threads (thread_id TEXT PRIMARY KEY, payload_json TEXT)');
  const add = (id, model, effort) => db.prepare('INSERT INTO orchestration_v2_projection_threads VALUES (?, ?)')
    .run(id, JSON.stringify({ modelSelection: { model, options: [{ id: 'effort', value: effort }] } }));
  add('high', 'claude-opus-5-6', 'high');
  add('max', 'claude-sonnet-5-6', 'max');
  add('low', 'claude-opus-5-6', 'low');
  db.close();
  assert.strictEqual(send('low'), '');
  assert.strictEqual(send('unknown'), '');
  assert.strictEqual(send('high', { environmentId: 'elsewhere' }), '');
  assert.ok(send('high', { environmentId: 'here' }).startsWith(`${list}\n\nOpus high is for`));
  assert.match(send('max'), /Only when the person asked/);
  assert.strictEqual(send('max'), '');
  assert.strictEqual(send('high', { message: 'Why stronger: it holds the context.' }), '');
});

test('a fault lets the call through', () => {
  assert.strictEqual(hook(['stop'], 'not json'), '');
  const alone = path.join(tmp, 'hooks/model-choice.cjs');
  fs.mkdirSync(path.dirname(alone), { recursive: true });
  fs.copyFileSync(path.join(root, 'hooks/model-choice.cjs'), alone);
  assert.strictEqual(hook(['stop'], JSON.stringify({ tool_name: 'Agent', tool_input: { model: 'fable' } }), alone), '');
  assert.strictEqual(hook(['list', 'claude'], '', alone), '');
});

test('the list at the start', () => {
  assert.strictEqual(hook(['list', 'claude']).hookSpecificOutput.additionalContext, list);
  assert.strictEqual(hook(['list', 'copilot']).additionalContext, list);
  assert.strictEqual(hook(['list', 'cursor']).additional_context, list);
  assert.strictEqual(hook(['list', 'antigravity']).injectSteps[0].systemMessage.systemMessage, list);
});

test('the tables name the picks of the list', () => {
  const picks = (line) => [...line.matchAll(/(Haiku|Sonnet|Opus|Fable) ([\d.]+),? (low|medium|high|xhigh|max)/g)]
    .map((m) => m.slice(1).join(' '));
  const lines = list.split('\n').slice(1).map(picks);
  const expected = [...lines.slice(0, 4), [], lines.slice(1, 4).flat(), []];
  for (const file of ['skills/model-choice/SKILL.md', 'README.md']) {
    const rows = read(file).split('\n').filter((l) => l.startsWith('|')).slice(2);
    assert.deepStrictEqual(rows.map(picks), expected, file);
  }
});
