import assert from 'node:assert/strict';
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:4173';
for (const path of ['/', '/ai-voice-agents-for-business', '/robots.txt', '/sitemap.xml', '/llms.txt', '/llms-full.txt', '/og-image.png']) {
  const res = await fetch(origin + path);
  assert.equal(res.status, 200, path);
  if (path === '/og-image.png') assert.match(res.headers.get('content-type'), /image\/png/);
  else {
    const body = await res.text();
    if (path === '/' || path === '/ai-voice-agents-for-business') assert.ok(body.includes(`rel="canonical" href="https://orionitsolutions.pro${path}"`), path);
    if (path.endsWith('.txt')) assert.ok(!body.includes('<!doctype html>'), path);
  }
  console.log(`PASS HTTP ${path}`);
}
