import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const home = read('index.html');
const about = read('about/index.html');
const script = read('scripts/build-personal-site.py');

test('the opening keeps the signed two-line treatment and the three direct action links',()=>{
  const hero=read('site-fragments/01-hero.html');
  const signature='<h1>Creative ideas.<br><span>Working systems.</span></h1>';
  for(const text of [hero, home, script]){
    assert.ok(text.includes(signature));
    assert.match(text,/class="hero-copy">[^<]*20\+ years[^<]*war in Ukraine[^<]*Los Angeles/);
    assert.match(text,/href="#directions">Services ↓/);
  }
  for(const text of [home,hero]){
    assert.ok(text.includes('class="portrait-universe"'));
    assert.ok(text.includes('class="orbit-field"'));
    for(const item of ['Portfolio']) assert.ok(text.includes('href="/downloads/Sergey_Ulyanov_'+item+'.pdf"'));
    assert.match(text,/Authorized to work in the U\.S\./);
  }
  assert.ok(home.includes('id="work"'));
  assert.match(home,/href="\/downloads\/Sergey_Ulyanov_Resume.pdf"/);
  assert.match(hero,/href="\/work\/">All projects/);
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
    assert.ok(text.includes('Send me a job description or a few lines about your project.'));
    assert.ok(text.includes('href="mailto:ulyanoow@gmail.com"'));
    assert.ok(text.includes('href="https://www.linkedin.com/in/charaunic/"'));
    assert.ok(text.includes('class="inquiry-disclosure"'));
  }
});
