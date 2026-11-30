const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { randomUUID } = require('node:crypto');
const { join } = require('node:path');
const { tmpdir } = require('node:os');
const { rmSync } = require('node:fs');

test('four failures remind, success clears, sessions are isolated', () => {
  const session = randomUUID();
  const other = randomUUID();
  const run = (event, id = session) => {
    const result = spawnSync(process.execPath, [join(__dirname, 'hooks/repeat-fail.js')], {
      input: JSON.stringify({ hook_event_name: event, session_id: id, tool_name: 'Bash', tool_input: { command: 'test-loop-guard' } }),
      encoding: 'utf8'
    });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout;
  };
  try {
    for (let i = 0; i < 3; i++) assert.equal(run('PostToolUseFailure'), '');
    assert.equal(run('PostToolUseFailure', other), '');
    const reminder = JSON.parse(run('PostToolUseFailure'));
    assert.match(reminder.hookSpecificOutput.additionalContext, /failed 4 times/);
    assert.equal(run('PostToolUseFailure'), '');
    assert.equal(run('PostToolUse'), '');
    for (let i = 0; i < 3; i++) assert.equal(run('PostToolUseFailure'), '');
    assert.match(run('PostToolUseFailure'), /STOP/);
  } finally {
    rmSync(join(tmpdir(), 'repeat-fail', session), { recursive: true, force: true });
    rmSync(join(tmpdir(), 'repeat-fail', other), { recursive: true, force: true });
  }
});
