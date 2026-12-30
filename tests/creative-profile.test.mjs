import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const home = read('index.html');
const about = read('about/index.html');
const script = read('scripts/build-personal-site.py');

test('the opening keeps the signed two-line treatment and focuses on professional services',()=>{
  const hero=read('site-fragments/01-hero.html');
  const signature='<h1>Creative ideas.<br><span>Working systems.</span></h1>';
  for(const text of [hero, home, script]){
    assert.ok(text.includes(signature));
    assert.match(text,/class="hero-copy">[^<]*20\+ years[^<]*global brands/);
    assert.match(text,/href="#directions">Explore services ↓/);
  }
  for(const text of [home,hero]){
    assert.ok(text.includes('class="portrait-universe"'));
    assert.ok(text.includes('class="orbit-field"'));
    assert.doesNotMatch(text,/war in Ukraine|Belarus|exile|\/downloads\/|home-archive|data-cover-kind|data-rail=/i);
    assert.match(text,/Authorized to work in the U\.S\./);
  }
  assert.ok(home.includes('id="work"'));
  assert.match(about,/war in Ukraine led me to move to the United States/);
  assert.doesNotMatch(hero,/href="\/work\/"/);
  assert.ok(home.lastIndexOf('class="area"')<home.indexOf('Explore all work ↗'));
  assert.ok(home.indexOf('Explore all work ↗')<home.indexOf('id="contact"'));
  assert.equal(home.split('Explore all work ↗').length,2);
  assert.match(hero,/sergey-digital-portrait.webp/);
  assert.match(about,/sergey-green-portrait.webp/);
  assert.doesNotMatch(about,/sergey-digital-portrait.webp/);
  assert.ok((hero.match(/\bI\b/g)||[]).length<=1);
});

test('the brand strip precedes six service cards and every service has a real filter',()=>{
  const work=read('work/index.html');
  const links=[...home.matchAll(/class="area" href="\/work\/#(\w+)"/g)].map(m=>m[1]);
  assert.deepEqual(links,['campaigns','products','tools','events','film','print']);
  assert.ok(home.indexOf('class="brand-section"')<home.indexOf('id="directions"'));
  for(const key of [...links,'research','community']){
    assert.ok(work.includes('data-filter="'+key+'"'));
    assert.ok(home.includes('href="/work/#'+key+'"'));
  }
  assert.deepEqual([...work.matchAll(/data-slug="(.*?)"/g)].slice(0,3).map(m=>m[1]),['mchappy-day','long-beach','ai-compliance-platform']);
  assert.equal(new Set([...work.matchAll(/data-slug="(.*?)"/g)].map(m=>m[1])).size,41);
});

test('profile pages identify the creative lead, campaign result and prototype accurately',()=>{
  for(const page of [home,about]){
    const data=JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
    assert.equal(data.author.name,'Sergéy Ulyanov');
    assert.equal(data.author.jobTitle,'Creative Lead');
    for(const key of ['og:description','twitter:description']){
      const description=page.match(/<meta name="description" content="([^"]+)"/)[1];
      assert.ok(page.includes(key+'" content="'+description+'"'));
    }
  }
  for(const text of [about,script]){
    assert.match(text,/I wrote scripts and designed banners for McDonald’s McHappy Day, a campaign that raised over \$230,000/);
    assert.ok(text.includes('I designed and built EHS Mentor, a prototype'));
  }
  for(const text of [home,read('site-fragments/06-contact-tail.html')]){
    assert.ok(text.includes('Start a project'));
    assert.ok(text.includes('href="mailto:ulyanoow@gmail.com"'));
    assert.ok(text.includes('href="https://www.linkedin.com/in/charaunic/"'));
    const contact=text.match(/<section [^>]*id="contact"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.match(contact,/<form [^>]*id="inquiry"[^>]*>/);
    assert.doesNotMatch(contact,/<details/);
    for(const field of ['name','email','organization','inquiry_type','message','_honey']) assert.ok(contact.includes('name="'+field+'"'));
    assert.ok(contact.includes('id="inquiry-status"'));
  }
});

test('Work keeps both public PDF links together above the category controls',()=>{
  const work=read('work/index.html');
  const intro=work.split('<main')[1].split('<nav')[0];
  for(const file of ['Portfolio','Resume']){
    const href='/downloads/Sergey_Ulyanov_'+file+'.pdf';
    assert.equal(work.split('href="'+href+'"').length,2);
    assert.ok(intro.includes('href="'+href+'"'));
    assert.equal(readFileSync(new URL('..'+href,import.meta.url)).subarray(0,5).toString(),'%PDF-');
  }
  assert.ok(intro.includes('Portfolio PDF ↗') && intro.includes('Résumé PDF ↗'));
});
