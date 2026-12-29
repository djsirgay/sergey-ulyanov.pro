import {readFileSync,existsSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';

const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
const concept=read('chakravision/index.html');
const manifest=JSON.parse(read('chakravision/site.webmanifest'));

test('web design gallery and deep link both reach the HTTPS concept without exposing personal contact details',()=>{
 const page=read('case-studies/web-design/index.html');
 assert.match(page, /class="case-image-link" href="\/chakravision\/"/);
 assert.match(page, /id="chakravision"[^]*?href="\/chakravision\/">Explore the website concept/);
 assert.match(concept,/href="\/case-studies\/web-design\/#chakravision"/);
 assert.match(concept, /name="robots" content="noindex,nofollow"/);
 assert.match(concept, /rel="canonical" href="https:\/\/sergey-ulyanov\.pro\/chakravision\/"/);
 assert.doesNotMatch(concept,/mailto:|tel:|chac?kravision\.sergey-ulyanov\.pro/i);
 assert.doesNotMatch(read('sitemap.xml'), /\/chakravision\//);
});

test('preview and its manifest resolve within the Chakravision directory',()=>{
 assert.equal(manifest.scope,'/chakravision/');
 assert.equal(manifest.start_url,manifest.scope);
 const assets=new Set([...concept.matchAll(/assets\/[\w./-]+/g)].map(match=>match[0]));
 for(const icon of manifest.icons) assets.add(icon.src);
 assert.ok(assets.has('assets/social-preview.png'));
 assert.ok(assets.has('assets/charles.webp'));
 for(const asset of assets) assert.ok(existsSync(new URL('chakravision/'+asset,root)),asset);
});
