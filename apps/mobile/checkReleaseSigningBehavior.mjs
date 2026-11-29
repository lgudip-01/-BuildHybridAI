// Run actual Gradle/Groovy configuration logic against synthetic inputs. Never reads a real keystore/config.
// Set CLAUSE_GUARD_GROOVY_CLASSPATH to an installed Groovy runtime jar/classpath; no downloads occur.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, writeFile, rm, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const classpath = process.env.CLAUSE_GUARD_GROOVY_CLASSPATH;
assert.ok(classpath, 'Set CLAUSE_GUARD_GROOVY_CLASSPATH to an existing Groovy runtime; this check never downloads one.');
const java = process.env.CLAUSE_GUARD_JAVA || 'java';
const mobile = new URL('./', import.meta.url);
const source = fileURLToPath(new URL('android/app/build.gradle', mobile));
const harness = fileURLToPath(new URL('tests/release-signing/ConfigurationCheck.groovy', mobile));
const keys = ['storeFile', 'storePassword', 'keyAlias', 'keyPassword'];
const variables = ['CLAUSE_GUARD_STORE_FILE', 'CLAUSE_GUARD_STORE_PASSWORD', 'CLAUSE_GUARD_KEY_ALIAS', 'CLAUSE_GUARD_KEY_PASSWORD'];
const values = ['synthetic key marker', 'synthetic-store-secret', 'synthetic-key-alias', 'synthetic-key-secret'];
const cleanEnv = { ...process.env };
for (const name of variables) delete cleanEnv[name];
const root = await mkdtemp(join(tmpdir(), 'clauseguard-signing-config-'));
let checked = 0;

async function check(name, selected, expected, properties, overrides = {}) {
  const directory = join(root, name);
  await mkdir(directory);
  // An empty marker exercises isFile only. It is not a cryptographic key or a signing identity.
  await writeFile(join(directory, values[0]), '');
  if (properties !== undefined) await writeFile(join(directory, 'keystore.properties'), properties);
  const env = { ...cleanEnv, ...overrides };
  selected.forEach((index) => { env[variables[index]] = values[index]; });
  const output = execFileSync(java, ['-cp', classpath, 'groovy.ui.GroovyMain', harness, source, directory],
    { env, encoding: 'utf8', timeout: 15_000, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  assert.equal(output, expected, name);
  for (const value of values) assert.ok(!output.includes(value), `${name}: diagnostic exposed a configured value`);
  checked++;
}

try {
  // All 16 input-presence combinations: no inputs unsigned; all four configured; every partial case rejected.
  for (let mask = 0; mask < 16; mask++) {
    const selected = keys.map((_, i) => i).filter((i) => mask & (1 << i));
    const missing = keys.filter((_, i) => !(mask & (1 << i)));
    const expected = mask === 0 ? 'UNSIGNED' : mask === 15 ? 'SIGNED_CONFIG'
      : `REJECTED: Release signing is partly configured. Missing: ${missing.join(', ')}. Complete android/keystore.properties or remove it.`;
    await check(`presence-${mask}`, selected, expected);
  }
  console.log('PASS: all 16 signing-input combinations use unsigned/configured/rejected states correctly');
  await check('empty-file', [], 'UNSIGNED', '');
  await check('blank-values', [], 'UNSIGNED', keys.map((key) => `${key}=   `).join('\n'));
  await check('complete-properties', [], 'SIGNED_CONFIG', keys.map((key, i) => `${key}=${values[i]}`).join('\n'));
  await check('partial-properties', [], 'REJECTED: Release signing is partly configured. Missing: storeFile, storePassword, keyPassword. Complete android/keystore.properties or remove it.', 'keyAlias=synthetic-key-alias');
  await check('environment-override', [0], 'SIGNED_CONFIG', keys.map((key, i) => `${key}=${i === 0 ? 'missing-file' : values[i]}`).join('\n'));
  await check('missing-file', [1, 2, 3], 'REJECTED: Release signing storeFile does not exist. Paths are absolute or relative to apps/mobile/android.', undefined,
    { CLAUSE_GUARD_STORE_FILE: join(root, 'absent synthetic marker') });
  console.log(`PASS: ${checked} actual-source configuration cases; properties/environment precedence and diagnostics verified`);
} finally {
  await rm(root, { recursive: true, force: true });
}
