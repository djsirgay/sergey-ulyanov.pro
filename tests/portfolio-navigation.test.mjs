import assert from 'node:assert/strict';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => readFileSync(join(root, name), 'utf8');
const tags = (source, tag) => [...source.matchAll(new RegExp('<'+tag+'\\b([^>]*)>', 'g'))].map(match => match[1]);
const attr = (markup, name) => markup.match(new RegExp('(?:^|\\s)'+name+'="([^"]*)"'))?.[1];

const cases = readdirSync(join(root, 'case-studies'), {withFileTypes:true})
  .filter(entry => entry.isDirectory() && existsSync(join(root, 'case-studies', entry.name, 'index.html')))
  .map(entry => 'case-studies/'+entry.name+'/index.html');
const professionalPages = ['index.html','about/index.html','press/index.html','work/index.html','work-with-me/index.html','evidence/index.html',...cases];

test('professional external sources, PDFs and image previews stay in a separate tab without an opener', () => {
  let count = 0;
  for (const page of professionalPages) {
    for (const a of tags(read(page), 'a')) {
      const href = attr(a, 'href');
      if (!href || !/^(?:https?:|\/)/.test(href)) continue;
      const url = new URL(href, 'https://sergey-ulyanov.pro');
      if (url.hostname === 'sergey-ulyanov.pro' && !/\.(?:pdf|jpe?g|png|webp|avif)$/i.test(url.pathname) && !url.pathname.startsWith('/research/')) continue;
      assert.equal(attr(a,'target'), '_blank', page+' '+href);
      assert.ok(attr(a,'rel')?.split(/\s+/).includes('noopener'), page+' '+href);
      count++;
    }
  }
  assert.ok(count > 35);
  const caseLink = tags(read('index.html'), 'a').find(a => attr(a,'href') === '/case-studies/scream-7-complex/');
  assert.equal(attr(caseLink,'target'), undefined);
});

test('portfolio links reach actual local routes and fragments', () => {
  for (const page of professionalPages) {
    for (const a of tags(read(page), 'a')) {
      const href = attr(a, 'href');
      if (!href?.startsWith('/') && !href?.startsWith('#')) continue;
      const url = new URL(href, 'https://sergey-ulyanov.pro/'+page);
      if (url.hostname !== 'sergey-ulyanov.pro') continue;
      const path = url.pathname.endsWith('/') ? url.pathname+'index.html' : url.pathname;
      assert.ok(existsSync(join(root,path)), page+' '+href);
      if (url.hash && path.endsWith('.html')) {
        assert.ok(read(path).includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'), page+' '+href);
      }
    }
  }
});

test('four editing previews are actual watch links and the two McDonald’s cases keep results separate', () => {
  const editing = tags(read('case-studies/video-editing/index.html'), 'a');
  assert.equal(editing.filter(a => attr(a,'class') === 'case-image-link').length,4);
  for (const id of ['Si3cF-w06IU','x0K94uUbcEE','BT2fksGo6S0','XkWH1pLDH08']) {
    assert.ok(editing.some(a => attr(a,'class') === 'case-image-link' && attr(a,'href')?.endsWith(id)), id);
  }
  assert.doesNotMatch(read('case-studies/mcdonalds-campaigns/index.html'), /200K|230K/);
  assert.match(read('case-studies/mchappy-day/index.html'), /href="\/case-studies\/mcdonalds-campaigns\/"/);
});

test('Work and About expose specialised sections without duplicating the primary links', () => {
  const awards = readdirSync(join(root,'recognition'),{withFileTypes:true})
    .filter(dir=>dir.isDirectory()).map(dir=>'recognition/'+dir.name+'/index.html');
  for (const page of [...professionalPages,...awards,'privacy/index.html']) {
    const main=read(page).match(/<nav [^>]*aria-label="Primary"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(main,page);
    assert.match(main,/<a class="nav-cta" href="\/work-with-me\/">Work with me/);
    assert.doesNotMatch(main,/Résumé|>Contact</);
    assert.deepEqual(tags(main,'a').map(a=>attr(a,'href')),['/','/work/','/press/','/about/','/work-with-me/'],page);
    assert.ok(!read(page).includes('href="/hire/'),page);
  }
  assert.match(read('case-studies/unmute-belarus/index.html'),/href="https:\/\/research\.sergey-ulyanov\.pro\/system\//);
  assert.match(read('case-studies/community-advocacy/index.html'),/aria-label="Community topics"/);
  assert.match(read('about/index.html'),/href="\/press\/">Speaking &amp; Media/);
  assert.match(read('about/index.html'),/href="\/work-with-me\/#speaking"/);
  assert.match(read('about/index.html'),/<title>About — Sergéy Ulyanov<\/title>/);
  assert.match(read('hire/index.html'),/location\.replace\('\/about\/'\+location\.search\+location\.hash\)/);
  assert.doesNotMatch(read('sitemap.xml'),/\.pro\/hire\//);
  assert.match(read('sitemap.xml'),/\.pro\/about\//);
});

test('action links use the new form and email is always an explicit option',()=>{
  for(const page of professionalPages) {
    const html=read(page);
    assert.ok(html.includes('href="mailto:ulyanoow@gmail.com">ulyanoow@gmail.com'),page);
    for (const a of tags(html,'a')) {
      const url=attr(a,'href')||'';
      assert.doesNotMatch(url,/^\/(?:hire\/|press\/#contact|#contact)|^mailto:.*\?subject/i,page);
      if(url.startsWith('/work-with-me/#')) assert.match(url,/#(project|role|speaking|collaboration)$/,page);
    }
  }
  assert.ok(read('case-studies/belarusian-language-systems/index.html').includes('/work-with-me/#collaboration'));
});

test('The X Factor uses the approved standalone slide and not the earlier event deck',()=>{
  const page=read('case-studies/x-factor/index.html');
  const work=read('work/index.html');
  for (const ext of ['pdf','webp']) {
    const path='assets/work-stories/walter-afanasieff.'+ext;
    assert.ok(page.includes('/'+path));
    assert.ok(existsSync(join(root,path)));
  }
  for (const source of [work,page,read('index.html')]) {
    assert.ok(source.includes('/assets/work-stories/afanasieff-afterparty.webp'));
    assert.ok(!source.includes('/assets/work-2026/case-art/15_xfactor.webp'));
  }
  assert.ok(!page.includes('event-production.pdf#page=5'));
  assert.ok(!page.includes('/assets/work-stories/45.webp'));
});
