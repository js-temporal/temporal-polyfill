import assert from 'assert/strict';
import { spawnSync } from 'child_process';
import { readdirSync } from 'fs';
import { fileURLToPath } from 'url';

const root = fileURLToPath(new URL('.', import.meta.url));

function run(args) {
  const result = spawnSync(process.execPath, args, {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024
  });
  process.stdout.write(result.stdout || '');
  process.stderr.write(result.stderr || '');
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${args.join(' ')} failed`);
  return result.stdout;
}

function getCounts(output) {
  const total = output.match(/^(\d+) tests finished in /m);
  const passed = output.match(/\b(\d+) passed\b(?! unexpectedly)/);
  assert.ok(total && passed, 'Missing Test262 result summary');
  return { total: Number(total[1]), passed: Number(passed[1]) };
}

// Exercise the normal build and full run before checking the CLI filters.
const full = getCounts(run([process.env.npm_execpath, 'run', 'test262']));
assert.ok(full.passed > 0, 'The full Test262 run must pass at least one test');

const fixtureDir = 'PlainDate/prototype/day';
const fixtureFiles = readdirSync(new URL(`test262/test/built-ins/Temporal/${fixtureDir}/`, import.meta.url)).filter(
  (file) => file.endsWith('.js')
);
assert.ok(fixtureFiles.length > 1);
const filtered = getCounts(run(['runtest262.mjs', `${fixtureDir}/*.js`]));
assert.equal(filtered.total, fixtureFiles.length, 'The glob must run only the matching tests');
assert.ok(filtered.passed > 0);
assert.ok(full.total > filtered.total, 'The full run must include more tests than the filtered run');

const single = getCounts(run(['runtest262.mjs', `${fixtureDir}/basic.js`]));
assert.deepEqual(single, { total: 1, passed: 1 });

const help = run(['runtest262.mjs', '--help']);
assert.match(help, /Run test262 tests/);
assert.match(help, /--update-expected-failure-files/);
assert.doesNotMatch(help, /tests finished in/);
