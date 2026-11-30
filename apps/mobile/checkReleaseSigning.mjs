// Release-signing hygiene (#72 item 5). Reads git and source files only: no keystore, Gradle or network.
// Run: node apps/mobile/checkReleaseSigning.mjs
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';

const mobile = new URL('./', import.meta.url);
const git = (...args) => execFileSync('git', args, { cwd: mobile, encoding: 'utf8' });
const root = git('rev-parse', '--show-toplevel').trim();
const tracked = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n');

// 1. No key material or local signing config is tracked anywhere in the repository.
const secrets = tracked.filter((path) => /\.(jks|keystore|p12|pfx)$/i.test(path) || /(^|\/)keystore\.properties$/.test(path));
assert.deepEqual(secrets, [], `Signing secrets must not be tracked: ${secrets.join(', ')}`);
console.log('PASS: no keystore or keystore.properties is tracked');

// 2. Where a key would go, git ignores it; the example stays tracked.
for (const path of ['apps/mobile/android/keystore.properties', 'apps/mobile/android/release.jks', 'apps/mobile/android/app/release.keystore']) {
  assert.doesNotThrow(() => execFileSync('git', ['check-ignore', '-q', path], { cwd: root }), `${path} must be git-ignored`);
}
assert.ok(tracked.includes('apps/mobile/android/keystore.properties.example'), 'The example signing file must be tracked');
console.log('PASS: keystore.properties and key files are ignored; the example is tracked');

// 3. The Gradle file reads values; it never contains them.
const gradle = await readFile(new URL('android/app/build.gradle', mobile), 'utf8');
assert.doesNotMatch(gradle, /(storePassword|keyPassword|keyAlias|storeFile)\s+["']/, 'Signing values must not be literals in build.gradle');
assert.match(gradle, /rootProject\.file\('keystore\.properties'\)/, 'build.gradle must read android/keystore.properties');
assert.match(gradle, /if \(signRelease\) \{\s*signingConfig signingConfigs\.release/, 'Release builds must sign only when configured');
assert.doesNotMatch(gradle, /println|logger\.(lifecycle|warn|info|quiet).*(Password|password)/, 'Signing values must not be printed');
console.log('PASS: build.gradle reads signing values from keystore.properties or the environment, with no literals');

// 4. The example holds placeholders only.
const example = await readFile(new URL('android/keystore.properties.example', mobile), 'utf8');
assert.match(example, /^storePassword=\s*$/m, 'The example must not contain a store password');
assert.match(example, /^keyPassword=\s*$/m, 'The example must not contain a key password');
console.log('PASS: the example file contains no passwords');
