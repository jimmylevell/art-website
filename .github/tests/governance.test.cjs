const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { findMissingFields, run } = require('../scripts/plan-gate.cjs');
const { findRisk } = require('../hooks/scripts/block-high-risk-command.cjs');

const template = fs.readFileSync(path.join(__dirname, '../pull_request_template.md'), 'utf8');
const completed = template
  .replace('**Goal:**', '**Goal:** Add search')
  .replace('**Scope (paths/files):**', '**Scope (paths/files):** frontend/src')
  .replace('  1.', '  1. Add the input')
  .replace('**Risks + mitigations:**', '**Risks + mitigations:** None')
  .replace('**Rollback / escalation plan:**', '**Rollback / escalation plan:** Revert');

test('plan gate rejects missing and untouched plans', () => {
  assert.equal(findMissingFields(null).length, 6);
  assert.deepEqual(findMissingFields(template), ['Goal', 'Scope', 'Steps', 'Risks', 'Rollback']);
});

test('plan gate accepts a completed plan, including CRLF line endings', () => {
  assert.deepEqual(findMissingFields(completed), []);
  assert.deepEqual(findMissingFields(completed.replace(/\r?\n/g, '\r\n')), []);
});

test('plan gate still fails the check when it cannot comment', async () => {
  const failures = [];
  const warnings = [];
  await run({
    github: { rest: { issues: {} }, paginate: async () => { throw new Error('read-only token'); } },
    context: { repo: { owner: 'o', repo: 'r' }, payload: { pull_request: { number: 1, body: template } } },
    core: { setFailed: (m) => failures.push(m), warning: (m) => warnings.push(m), info() {} },
  });
  assert.equal(failures.length, 1);
  assert.equal(warnings.length, 1);
});

test('hook blocks high-risk commands', () => {
  for (const command of [
    'rm -rf /', 'rm -r -f dist', 'cd x && rm -fr y', 'Remove-Item dist -Recurse -Force',
    'git push --force', 'git push -f origin x', 'git push origin main', 'git push origin HEAD:main',
    'git -C . reset --hard HEAD~1', 'git clean -fd', 'gh pr merge 1', 'gh repo delete x',
  ]) assert.ok(findRisk('bash', { command }), command);
  assert.ok(findRisk('delete', {}));
});

test('hook allows normal work', () => {
  for (const command of [
    'npm run lint', 'rm file.txt', 'git push origin feature/main-page', 'git push --follow-tags',
    'git push -u origin fix-main', 'git reset HEAD file', 'gh pr create', 'git log main',
  ]) assert.equal(findRisk('bash', { command }), null, command);
  assert.equal(findRisk('edit', { path: 'README.md' }), null);
});

test('hook speaks the Copilot protocol and fails closed', () => {
  const script = path.join(__dirname, '../hooks/scripts/block-high-risk-command.cjs');
  const call = (input) => spawnSync(process.execPath, [script], { input, encoding: 'utf8' });
  const denied = call(JSON.stringify({ toolName: 'bash', toolArgs: JSON.stringify({ command: 'rm -rf x' }) }));
  assert.equal(denied.status, 0);
  assert.equal(JSON.parse(denied.stdout).permissionDecision, 'deny');
  assert.equal(call(JSON.stringify({ toolName: 'bash', toolArgs: { command: 'ls' } })).stdout, '');
  assert.notEqual(call('not json').status, 0);
});

test('the review team only delegates to existing read-only agents', () => {
  const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  const names = [...read('workflows/review-team.md').matchAll(/^\| `([\w-]+)` \|/gm)].map(([, name]) => name);
  assert.equal(names.length, 3);
  for (const name of names) {
    const agent = read(`agents/${name}.agent.md`);
    assert.match(agent, new RegExp(`^name: ${name}\r?$`, 'm'));
    assert.match(agent, /^tools: \["read", "search"\]\r?$/m, name);
  }
});

test('every agent has only the tools its role needs', () => {
  const readOnly = ['read', 'search'];
  const expected = {
    orchestrator: ['read', 'search', 'agent'],
    planner: readOnly,
    designer: ['read', 'edit', 'search'],
    coder: ['read', 'edit', 'search', 'execute'],
    'correctness-reviewer': readOnly,
    'security-reviewer': readOnly,
    'accessibility-reviewer': readOnly,
  };
  const dir = path.join(__dirname, '../agents');
  const files = fs.readdirSync(dir).map((file) => file.replace('.agent.md', ''));
  assert.deepEqual(files.sort(), Object.keys(expected).sort());
  for (const [name, tools] of Object.entries(expected)) {
    const text = fs.readFileSync(path.join(dir, `${name}.agent.md`), 'utf8');
    assert.match(text, new RegExp(`^name: ${name}\\r?$`, 'm'));
    assert.deepEqual(JSON.parse(text.match(/^tools: (.+?)\r?$/m)[1]), tools, name);
  }
});

test('the orchestrator only delegates to existing agents', () => {
  const dir = path.join(__dirname, '../agents');
  const text = fs.readFileSync(path.join(dir, 'orchestrator.agent.md'), 'utf8');
  const names = [...text.matchAll(/^\| `([\w-]+)` \|/gm)].map(([, name]) => name);
  assert.equal(names.length, 6);
  for (const name of names) assert.ok(fs.existsSync(path.join(dir, `${name}.agent.md`)), name);
});

test('every path in CODEOWNERS exists and has an owner', () => {
  const lines = fs.readFileSync(path.join(__dirname, '../CODEOWNERS'), 'utf8').split(/\r?\n/);
  for (const line of lines.filter((l) => l && !l.startsWith('#'))) {
    const [pattern, ...owners] = line.split(/\s+/);
    assert.ok(owners.length > 0 && owners.every((owner) => owner.startsWith('@')), line);
    if (pattern !== '*') assert.ok(fs.existsSync(path.join(__dirname, '../..', pattern)), pattern);
  }
});

test('every job in a hand-written workflow has a timeout', () => {
  const dir = path.join(__dirname, '../workflows');
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.yml') && !f.endsWith('.lock.yml'))) {
    const jobs = fs.readFileSync(path.join(dir, file), 'utf8').split(/^jobs:\r?$/m)[1].split(/^  (?=[\w-]+:)/m).slice(1);
    assert.ok(jobs.length > 0, file);
    for (const job of jobs) assert.match(job, /^    timeout-minutes: \d+/m, `${file}: ${job.split(':')[0]}`);
  }
});

test('every check required by the ruleset exists in a workflow', () => {
  const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  const workflows = read('workflows/code-quality.yml') + read('workflows/plan-gate.yml');
  const names = [...workflows.matchAll(/^    name: (.+?)\r?$/gm)].flatMap(([, name]) =>
    ['frontend', 'backend'].map((project) => name.replace('${{ matrix.project }}', project)));
  const rule = JSON.parse(read('rulesets/main.json')).rules.find((r) => r.type === 'required_status_checks');
  for (const { context } of rule.parameters.required_status_checks) assert.ok(names.includes(context), context);
});
