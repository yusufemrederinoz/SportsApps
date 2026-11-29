import { createSign } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url)).replace(/[\\/]$/, '');
const PACKAGE = 'com.challengegoal.app';
const [mode = 'plan', VERSION, VERSION_CODE] = process.argv.slice(2);
if (!VERSION || !VERSION_CODE) throw new Error('usage: node play_release.mjs <plan|apply> <version> <version code>');
const BUNDLE = `${ROOT}/data/build/store/submission/google-play/challengegoal-${VERSION}-${VERSION_CODE}.aab`;
const SCREENSHOTS = `${ROOT}/data/build/store/submission/google-play`;
const DOC = readFileSync(`${ROOT}/docs/magaza-metinleri.md`, 'utf8').replace(/\r\n/g, '\n');
const SECTIONS = {
  'tr-TR': '## Türkçe (tr-TR, tr)',
  'en-US': '## İngilizce (en-US, en-GB)',
  'de-DE': '## Almanca (de-DE)',
  'es-ES': '## İspanyolca (es-ES)',
  'fr-FR': '## Fransızca (fr-FR)',
  'it-IT': '## İtalyanca (it-IT, it)',
};
const account = JSON.parse(readFileSync(join(homedir(), '.challengegoal', 'challengegoal-3dc667a9ddad.json'), 'utf8'));
const API = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${PACKAGE}`;
const UPLOAD = `https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/${PACKAGE}`;

function section(title) {
  const start = DOC.indexOf(title);
  const end = DOC.indexOf('\n## ', start + title.length);
  return DOC.slice(start, end < 0 ? undefined : end);
}

function block(text, header) {
  const at = text.indexOf(header);
  if (at < 0) throw new Error(`missing ${header}`);
  const open = text.indexOf('```\n', at) + 4;
  return text.slice(open, text.indexOf('\n```', open));
}

const wanted = Object.fromEntries(
  Object.entries(SECTIONS).map(([language, title]) => {
    const part = section(title);
    return [language, { fullDescription: block(part, '**Google Play tam açıklaması**'), releaseNotes: block(part, `**${VERSION} sürüm notu**`) }];
  }),
);

async function accessToken() {
  const now = Math.floor(Date.now() / 1000);
  const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned = `${encode({ alg: 'RS256', typ: 'JWT' })}.${encode({
    iss: account.client_email,
    scope: 'https://www.googleapis.com/auth/androidpublisher',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(account.private_key, 'base64url');
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }),
  });
  return (await response.json()).access_token;
}

const token = await accessToken();

async function call(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { Authorization: `Bearer ${token}`, ...(options.headers ?? {}) } });
  const text = await response.text();
  if (!response.ok) throw new Error(`${response.status} ${url.replace(API, '').replace(UPLOAD, '')} ${text.slice(0, 400)}`);
  return text ? JSON.parse(text) : null;
}

const json = (body) => ({ method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

function lineDiff(before, after) {
  const old = new Set(before.split('\n'));
  const now = new Set(after.split('\n'));
  return [
    ...before.split('\n').filter((line) => !now.has(line)).map((line) => `  - ${line}`),
    ...after.split('\n').filter((line) => !old.has(line)).map((line) => `  + ${line}`),
  ];
}

const edit = await call(`${API}/edits`, { method: 'POST' });
const base = `${API}/edits/${edit.id}`;
try {
  const listings = (await call(`${base}/listings`)).listings ?? [];
  const production = await call(`${base}/tracks/production`);
  console.log('production now', JSON.stringify(production.releases.map((release) => [release.name, release.versionCodes, release.status])));
  console.log('listing languages', listings.map((listing) => listing.language).join(','));
  for (const [language, next] of Object.entries(wanted)) {
    const live = listings.find((listing) => listing.language === language);
    if (!live) throw new Error(`no live listing for ${language}`);
    if (mode === 'plan') {
      console.log(`== ${language} notes ${next.releaseNotes.length} chars`);
      console.log(lineDiff(live.fullDescription, next.fullDescription).join('\n') || '  description unchanged');
    } else {
      await call(`${base}/listings/${language}`, json({ ...live, fullDescription: next.fullDescription }));
      const folder = language === 'tr-TR' ? 'screenshots-tr' : 'screenshots-en';
      await call(`${base}/listings/${language}/phoneScreenshots`, { method: 'DELETE' });
      for (const file of readdirSync(`${SCREENSHOTS}/${folder}`).filter((name) => name.endsWith('.png')).sort()) {
        await call(`${UPLOAD}/edits/${edit.id}/listings/${language}/phoneScreenshots?uploadType=media`, {
          method: 'POST',
          headers: { 'Content-Type': 'image/png' },
          body: readFileSync(`${SCREENSHOTS}/${folder}/${file}`),
        });
      }
      console.log('listing ready', language);
    }
  }
  if (mode === 'plan') {
    await call(base, { method: 'DELETE' });
    console.log('plan only, edit discarded');
  } else {
    const bundle = await call(`${UPLOAD}/edits/${edit.id}/bundles?uploadType=media`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: readFileSync(BUNDLE),
    });
    console.log('bundle uploaded', bundle.versionCode);
    await call(
      `${base}/tracks/production`,
      json({
        track: 'production',
        releases: [
          {
            name: `${VERSION} (${VERSION_CODE})`,
            versionCodes: [String(VERSION_CODE)],
            status: 'completed',
            releaseNotes: Object.entries(wanted).map(([language, next]) => ({ language, text: next.releaseNotes })),
          },
        ],
      }),
    );
    await call(`${base}:validate`, { method: 'POST' });
    console.log('edit validated');
    const committed = await call(`${base}:commit`, { method: 'POST' });
    console.log('committed', committed.id);
  }
} catch (error) {
  await call(base, { method: 'DELETE' }).catch(() => undefined);
  console.error('edit discarded:', error.message);
  process.exitCode = 1;
}
