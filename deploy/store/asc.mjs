import { createPrivateKey, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
const eas = JSON.parse(readFileSync(new URL('../../app/eas.json', import.meta.url), 'utf8')).submit.production.ios;
const key = createPrivateKey(readFileSync(join(homedir(), '.challengegoal', 'AuthKey_427PKGHLTA.p8')));
const b64 = (value) => Buffer.from(value).toString('base64url');
export function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64(JSON.stringify({ alg: 'ES256', kid: eas.ascApiKeyId, typ: 'JWT' }));
  const body = b64(JSON.stringify({ iss: eas.ascApiKeyIssuerId, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' }));
  const signature = sign('sha256', Buffer.from(`${head}.${body}`), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url');
  return `${head}.${body}.${signature}`;
}
export const APP = eas.ascAppId;
export async function api(path, options = {}) {
  const url = path.startsWith('http') ? path : `https://api.appstoreconnect.apple.com${path}`;
  const response = await fetch(url, { ...options, headers: { Authorization: `Bearer ${token()}`, 'Content-Type': 'application/json', ...(options.headers ?? {}) } });
  const text = await response.text();
  if (!response.ok) throw new Error(`${response.status} ${path} ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}
