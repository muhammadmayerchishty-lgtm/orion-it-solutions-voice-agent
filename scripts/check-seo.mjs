import fs from 'node:fs';
import assert from 'node:assert/strict';
import { ROUTE_SEO, SEO_FAQS } from '../src/data/seo-content.ts';
const decode = (s) => s.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>');
for (const [route, meta] of Object.entries(ROUTE_SEO)) {
  const html = fs.readFileSync(`dist${route === '/' ? '' : route}/index.html`, 'utf8');
  assert.equal(decode(html.match(/<title>(.*?)<\/title>/s)[1]), meta.title);
  assert.ok(html.includes(`rel="canonical" href="${meta.canonical}"`));
  for (const tag of ['og:type','og:site_name','og:title','og:description','og:url','og:image','og:image:width','og:image:height','og:image:alt','twitter:card','twitter:title','twitter:description','twitter:image']) {
    assert.ok(new RegExp(`<meta (?:property|name)="${tag}" content="[^"]+"`).test(html), `${route}: missing ${tag}`);
  }
  assert.ok(html.includes(`property="og:url" content="${meta.canonical}"`));
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(schema, meta.jsonLd);
  assert.ok(!/\b(?:CEO|Founder)\b/i.test(JSON.stringify(schema)));
  assert.ok(!html.includes('orion-it-solutions-voice-agent.vercel.app'));
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  for (const faq of SEO_FAQS) assert.ok(decode(html).includes(faq.answer));
  for (const match of html.matchAll(/(?:src|href)="(\/(?:assets|images)\/[^"?#]+)"/g)) assert.ok(fs.existsSync(`dist${match[1]}`), match[1]);
  console.log(`PASS ${route}: canonical, social tags, JSON-LD, semantic FAQ, assets`);
}
const png = fs.readFileSync('dist/og-image.png');
assert.equal(png.readUInt32BE(16),1200); assert.equal(png.readUInt32BE(20),630);
for (const file of ['robots.txt','sitemap.xml','llms.txt','llms-full.txt']) {
 const content = fs.readFileSync(`dist/${file}`,'utf8');
 assert.ok(content.includes('https://orionitsolutions.pro/'));
 assert.ok(!content.includes('orion-it-solutions-voice-agent.vercel.app'));
 assert.equal(content,fs.readFileSync(`public/${file}`,'utf8'));
}
const robots = fs.readFileSync('dist/robots.txt','utf8').replaceAll('\r\n','\n');
for(const bot of ['*','Googlebot','Bingbot','OAI-SearchBot','GPTBot','ChatGPT-User','ClaudeBot','claude-web','PerplexityBot','Google-Extended','Applebot-Extended']) assert.ok(robots.includes(`User-agent: ${bot}\nAllow: /`));
const sitemap = fs.readFileSync('dist/sitemap.xml','utf8');
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]),Object.values(ROUTE_SEO).map(m=>m.canonical));
console.log('PASS crawler files, sitemap routes and 1200x630 PNG');
