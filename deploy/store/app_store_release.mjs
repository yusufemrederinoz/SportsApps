import { createHash } from 'node:crypto';
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { api, APP } from './asc.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url)).replace(/[\\/]$/, '');
const DOC = readFileSync(`${ROOT}/docs/magaza-metinleri.md`, 'utf8').replace(/\r\n/g, '\n');
const [mode = 'plan', VERSION, BUILD, SHOT = '03-duel.png'] = process.argv.slice(2);
if (!VERSION || !BUILD) throw new Error('usage: node app_store_release.mjs <plan|prepare|verify|submit|release> <version> <build> [screenshot]');
const SECTIONS = {
  tr: '## Türkçe (tr-TR, tr)',
  'en-GB': '## İngilizce (en-US, en-GB)',
  'en-US': '## İngilizce (en-US, en-GB)',
  'de-DE': '## Almanca (de-DE)',
  'es-ES': '## İspanyolca (es-ES)',
  'fr-FR': '## Fransızca (fr-FR)',
  it: '## İtalyanca (it-IT, it)',
};
const SHOTS = { tr: 'screenshots-tr' };

function section(title) {
  const start = DOC.indexOf(title);
  if (start < 0) throw new Error(`missing section ${title}`);
  const end = DOC.indexOf('\n## ', start + title.length);
  return DOC.slice(start, end < 0 ? undefined : end);
}

function block(text, header) {
  const at = text.indexOf(header);
  if (at < 0) return null;
  const open = text.indexOf('```\n', at) + 4;
  const close = text.indexOf('\n```', open);
  return text.slice(open, close);
}

function wanted(locale) {
  const part = section(SECTIONS[locale]);
  const result = {
    description: block(part, '**App Store tam açıklaması**'),
    whatsNew: block(part, `**${VERSION} sürüm notu**`),
  };
  if (locale === 'tr') result.keywords = block(part, `**App Store anahtar kelimeleri (${VERSION} ile girilecek`);
  if (locale === 'en-GB') result.keywords = block(part, `**App Store anahtar kelimeleri (en-GB, ${VERSION} ile girilecek`);
  if (!result.description || !result.whatsNew) throw new Error(`missing texts for ${locale}`);
  if (!result.keywords) delete result.keywords;
  return result;
}

function lineDiff(before, after) {
  const old = new Set(before.split('\n'));
  const now = new Set(after.split('\n'));
  return [
    ...before.split('\n').filter((line) => !now.has(line)).map((line) => `  - ${line}`),
    ...after.split('\n').filter((line) => !old.has(line)).map((line) => `  + ${line}`),
  ];
}

const reviewNotes = block(DOC.slice(DOC.indexOf('## App Store inceleme notu')), `### ${VERSION}`);
const trSubtitle = block(section(SECTIONS.tr), `**App Store alt başlığı (${VERSION} ile girilecek)**`);

async function versionByString(text) {
  const versions = await api(`/v1/apps/${APP}/appStoreVersions?limit=5`);
  return versions.data.find((v) => v.attributes.versionString === text) ?? null;
}

async function localizations(versionId) {
  const result = await api(`/v1/appStoreVersions/${versionId}/appStoreVersionLocalizations?limit=20`);
  return Object.fromEntries(result.data.map((item) => [item.attributes.locale, item]));
}

async function previousVersion() {
  const versions = await api(`/v1/apps/${APP}/appStoreVersions?limit=5`);
  return versions.data.find((v) => v.attributes.appStoreState === 'READY_FOR_SALE');
}

async function plan() {
  const live = await previousVersion();
  const current = await localizations(live.id);
  for (const locale of Object.keys(SECTIONS)) {
    const next = wanted(locale);
    const now = current[locale].attributes;
    console.log(`== ${locale}: whatsNew ${next.whatsNew.length} chars`);
    console.log(lineDiff(now.description, next.description).join('\n') || '  description unchanged');
    if (next.keywords) console.log(`  keywords: ${now.keywords} -> ${next.keywords} (${Buffer.byteLength(next.keywords)} bytes)`);
  }
  console.log('tr subtitle ->', trSubtitle ? `${trSubtitle} (${trSubtitle.length} chars)` : 'kept');
  console.log('review notes', reviewNotes.length, 'chars');
}

async function replaceScreenshot(localization, file) {
  const sets = await api(`/v1/appStoreVersionLocalizations/${localization.id}/appScreenshotSets`);
  const set = sets.data.find((item) => item.attributes.screenshotDisplayType === 'APP_IPHONE_61');
  const shots = (await api(`/v1/appScreenshotSets/${set.id}/appScreenshots?limit=20`)).data;
  const old = shots.find((item) => item.attributes.fileName === SHOT);
  const bytes = readFileSync(file);
  const reserved = await api('/v1/appScreenshots', {
    method: 'POST',
    body: JSON.stringify({
      data: {
        type: 'appScreenshots',
        attributes: { fileName: SHOT, fileSize: statSync(file).size },
        relationships: { appScreenshotSet: { data: { type: 'appScreenshotSets', id: set.id } } },
      },
    }),
  });
  for (const operation of reserved.data.attributes.uploadOperations) {
    const headers = Object.fromEntries(operation.requestHeaders.map((header) => [header.name, header.value]));
    const response = await fetch(operation.url, {
      method: operation.method,
      headers,
      body: bytes.subarray(operation.offset, operation.offset + operation.length),
    });
    if (!response.ok) throw new Error(`upload ${response.status}`);
  }
  await api(`/v1/appScreenshots/${reserved.data.id}`, {
    method: 'PATCH',
    body: JSON.stringify({
      data: {
        type: 'appScreenshots',
        id: reserved.data.id,
        attributes: { uploaded: true, sourceFileChecksum: createHash('md5').update(bytes).digest('hex') },
      },
    }),
  });
  if (old) await api(`/v1/appScreenshots/${old.id}`, { method: 'DELETE' });
  const order = shots.filter((item) => item.id !== old?.id).map((item) => item.id);
  const index = shots.findIndex((item) => item.id === old?.id);
  order.splice(index < 0 ? 2 : index, 0, reserved.data.id);
  await api(`/v1/appScreenshotSets/${set.id}/relationships/appScreenshots`, {
    method: 'PATCH',
    body: JSON.stringify({ data: order.map((id) => ({ type: 'appScreenshots', id })) }),
  });
}

async function prepare() {
  let version = await versionByString(VERSION);
  if (!version) {
    version = (
      await api('/v1/appStoreVersions', {
        method: 'POST',
        body: JSON.stringify({
          data: {
            type: 'appStoreVersions',
            attributes: { platform: 'IOS', versionString: VERSION, releaseType: 'MANUAL' },
            relationships: { app: { data: { type: 'apps', id: APP } } },
          },
        }),
      })
    ).data;
    console.log('created version', version.id);
  }
  const current = await localizations(version.id);
  for (const locale of Object.keys(SECTIONS)) {
    const next = wanted(locale);
    await api(`/v1/appStoreVersionLocalizations/${current[locale].id}`, {
      method: 'PATCH',
      body: JSON.stringify({ data: { type: 'appStoreVersionLocalizations', id: current[locale].id, attributes: next } }),
    });
    const folder = SHOTS[locale] ?? 'screenshots-en';
    await replaceScreenshot(current[locale], `${ROOT}/data/build/store/submission/app-store/${folder}/${SHOT}`);
    console.log('localization ready', locale);
  }
  const infos = await api(`/v1/apps/${APP}/appInfos`);
  const editable = infos.data.find((item) => item.attributes.appStoreState !== 'READY_FOR_SALE');
  const infoLocales = await api(`/v1/appInfos/${editable.id}/appInfoLocalizations?limit=20`);
  const trInfo = infoLocales.data.find((item) => item.attributes.locale === 'tr');
  if (trSubtitle) await api(`/v1/appInfoLocalizations/${trInfo.id}`, {
    method: 'PATCH',
    body: JSON.stringify({ data: { type: 'appInfoLocalizations', id: trInfo.id, attributes: { subtitle: trSubtitle } } }),
  });
  console.log('tr subtitle', trSubtitle ? 'set' : 'kept');
  const builds = await api(`/v1/builds?filter[app]=${APP}&filter[version]=${BUILD}`);
  await api(`/v1/appStoreVersions/${version.id}/relationships/build`, {
    method: 'PATCH',
    body: JSON.stringify({ data: { type: 'builds', id: builds.data[0].id } }),
  });
  console.log('build attached');
  const live = await previousVersion();
  const previous = (await api(`/v1/appStoreVersions/${live.id}/appStoreReviewDetail`)).data.attributes;
  const existing = await api(`/v1/appStoreVersions/${version.id}/appStoreReviewDetail`).catch(() => null);
  const attributes = {
    contactFirstName: previous.contactFirstName,
    contactLastName: previous.contactLastName,
    contactPhone: previous.contactPhone,
    contactEmail: previous.contactEmail,
    demoAccountName: previous.demoAccountName,
    demoAccountPassword: previous.demoAccountPassword,
    demoAccountRequired: previous.demoAccountRequired,
    notes: reviewNotes,
  };
  if (existing?.data) {
    await api(`/v1/appStoreReviewDetails/${existing.data.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ data: { type: 'appStoreReviewDetails', id: existing.data.id, attributes } }),
    });
  } else {
    await api('/v1/appStoreReviewDetails', {
      method: 'POST',
      body: JSON.stringify({
        data: {
          type: 'appStoreReviewDetails',
          attributes,
          relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: version.id } } },
        },
      }),
    });
  }
  console.log('review detail ready');
}

async function verify() {
  const version = await versionByString(VERSION);
  console.log('version', version.attributes.versionString, version.attributes.appStoreState, version.attributes.releaseType);
  const current = await localizations(version.id);
  for (const [locale, item] of Object.entries(current)) {
    const next = wanted(locale);
    const sets = await api(`/v1/appStoreVersionLocalizations/${item.id}/appScreenshotSets`);
    const set = sets.data.find((entry) => entry.attributes.screenshotDisplayType === 'APP_IPHONE_61');
    const shots = (await api(`/v1/appScreenshotSets/${set.id}/appScreenshots?limit=20`)).data;
    const states = shots.map((shot) => `${shot.attributes.fileName}:${shot.attributes.assetDeliveryState?.state}`);
    const same = (key) => (next[key] === undefined ? 'kept' : item.attributes[key] === next[key] ? 'ok' : 'DIFF');
    console.log(locale, 'desc', same('description'), 'whatsNew', same('whatsNew'), 'keywords', same('keywords'), states.join(' '));
  }
  const build = await api(`/v1/appStoreVersions/${version.id}/build`);
  console.log('build', build.data?.attributes?.version);
  const review = await api(`/v1/appStoreVersions/${version.id}/appStoreReviewDetail`);
  console.log('review notes match', review.data.attributes.notes === reviewNotes, 'demo', review.data.attributes.demoAccountRequired);
}

async function submit() {
  const version = await versionByString(VERSION);
  const submission = await api('/v1/reviewSubmissions', {
    method: 'POST',
    body: JSON.stringify({
      data: { type: 'reviewSubmissions', attributes: { platform: 'IOS' }, relationships: { app: { data: { type: 'apps', id: APP } } } },
    }),
  });
  await api('/v1/reviewSubmissionItems', {
    method: 'POST',
    body: JSON.stringify({
      data: {
        type: 'reviewSubmissionItems',
        relationships: {
          reviewSubmission: { data: { type: 'reviewSubmissions', id: submission.data.id } },
          appStoreVersion: { data: { type: 'appStoreVersions', id: version.id } },
        },
      },
    }),
  });
  await api(`/v1/reviewSubmissions/${submission.data.id}`, {
    method: 'PATCH',
    body: JSON.stringify({ data: { type: 'reviewSubmissions', id: submission.data.id, attributes: { submitted: true } } }),
  });
  const after = await versionByString(VERSION);
  console.log('submitted', submission.data.id, after.attributes.appStoreState);
}

async function release() {
  const version = await versionByString(VERSION);
  if (version?.attributes.appStoreState !== 'PENDING_DEVELOPER_RELEASE') throw new Error(`${VERSION} is ${version?.attributes.appStoreState}`);
  const request = await api('/v1/appStoreVersionReleaseRequests', {
    method: 'POST',
    body: JSON.stringify({
      data: { type: 'appStoreVersionReleaseRequests', relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: version.id } } } },
    }),
  });
  const after = await versionByString(VERSION);
  console.log('released', request.data.id, after.attributes.appStoreState);
}

await { plan, prepare, verify, submit, release }[mode]();
