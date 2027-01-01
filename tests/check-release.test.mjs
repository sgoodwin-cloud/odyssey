import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// A tiny app in a repo of its own, so the check can compare two versions.
function tinyApp(t) {
  const root = mkdtempSync(join(tmpdir(), 'odyssey-release-'));
  t.after(() => rmSync(root, { recursive: true }));
  const git = (...args) => execFileSync('git', [
    '-c', 'user.name=Test', '-c', 'user.email=test@example.com', ...args], { cwd: root, stdio: 'pipe' });
  const write = (file, text) => writeFileSync(join(root, file), text);
  const release = (version, ids) => {
    for (const folder of ['cards', 'css', 'js', 'icons', 'packs', 'tools']) mkdirSync(join(root, folder), { recursive: true });
    cpSync(new URL('../tools/check-release.mjs', import.meta.url), join(root, 'tools/check-release.mjs'));
    write('index.html', '');
    write('manifest.webmanifest', '{}');
    write('js/version.js', `export const VERSION = '${version}';`);
    write('packs/index.json', '[]');
    write('packs/gods-level-1.json', JSON.stringify(ids.map((id) => ({ id }))));
    write('sw.js', `const VERSION = '${version}';\nconst FILES = ['index.html', 'manifest.webmanifest', 'js/version.js', 'packs/index.json', 'packs/gods-level-1.json'];`);
  };
  const commit = () => { git('add', '-A'); git('commit', '-qm', 'Change'); };
  const check = () => spawnSync('node', ['tools/check-release.mjs', 'HEAD'], { cwd: root, encoding: 'utf8' });
  git('init', '-q');
  write('README.md', 'Only documents so far');
  commit();
  return { release, commit, check };
}

test('the first release passes when there are no packs to compare with', (t) => {
  const app = tinyApp(t);
  app.release('0.1.0', ['a']);
  const { status, stderr } = app.check();
  assert.equal(status, 0, stderr);
});

test('later releases still need a new version and every old question', (t) => {
  const app = tinyApp(t);
  app.release('0.1.0', ['a', 'b']);
  app.commit();
  app.release('0.1.0', ['a']);
  const { status, stderr } = app.check();
  assert.equal(status, 1);
  assert.match(stderr, /b has been removed/);
  assert.match(stderr, /version is still 0\.1\.0/);
});
