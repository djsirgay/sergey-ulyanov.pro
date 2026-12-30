import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const home = read('index.html');
const about = read('about/index.html');
const script = read('scripts/build-personal-site.py');

test('the opening keeps the signed two-line treatment and the three direct action links',()=>{
  const hero=read('site-fragments/01-hero.html');
  const signature='<h1>I was created<br><span>to create.</span></h1>';
  for(const text of [hero, home, script]){
    assert.ok(text.includes(signature));
    assert.match(text,/class="hero-copy">[^<]*SCREAM 7 poster exhibited at Complex LA[^<]*3D walk through Long Beach/);
    assert.match(text,/href="#work">See my work ↗/);
  }
  for(const text of [home,hero]){
    assert.ok(text.includes('class="portrait-universe"'));
    assert.ok(text.includes('class="orbit-field"'));
    for(const item of ['Portfolio','Resume']) assert.ok(text.includes('href="/downloads/Sergey_Ulyanov_'+item+'.pdf"'));
    assert.match(text,/Authorized to work in the U\.S\./);
  }
  assert.ok(home.includes('id="work"'));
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
