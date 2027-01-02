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
    assert.ok(text.includes('<p class="hero-copy">I connect strategy, storytelling and hands-on production — from brand campaigns and video to digital products and AI-assisted workflows.</p>'));
    assert.doesNotMatch(text,/class="hero-copy">[^<]*\d+\+? years/);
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
  assert.equal(new Set([...work.matchAll(/data-slug="(.*?)"/g)].map(m=>m[1])).size,43);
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
    assert.ok(text.includes('Work with me'));
    assert.ok(text.includes('href="mailto:ulyanoow@gmail.com"'));
    assert.ok(text.includes('href="https://www.linkedin.com/in/charaunic/"'));
    const contact=text.match(/<section [^>]*id="contact"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    for (const path of ['project','role','speaking','collaboration']) assert.ok(contact.includes('href="/work-with-me/#'+path+'"'));
  }
});

test('The shared inquiry form supports all four intents and a direct email fallback',()=>{
  const contact=read('work-with-me/index.html');
  assert.match(contact,/<form [^>]*id="inquiry"[^>]*>/);
  for(const field of ['name','email','organization','inquiry_type','message','_honey','budget','service','role','compensation','format','date']) assert.ok(contact.includes('name="'+field+'"'));
  assert.ok(contact.includes('id="inquiry-status"'));
  assert.ok(contact.includes('mailto:ulyanoow@gmail.com'));
  for (const path of ['project','role','speaking','collaboration']) {
    assert.ok(contact.includes('data-path="'+path+'"'));
    assert.ok(contact.includes('id="'+path+'"'));
  }
  assert.ok(contact.includes('/work-with-me/brief.js'));
});

test('About includes the full record, twenty linked entries and twelve individually credited voices',()=>{
  assert.equal((about.match(/class="portrait-quote"/g)||[]).length,4);
  assert.equal((about.match(/class="voice"/g)||[]).length,8);
  assert.equal((about.match(/class="milestone"/g)||[]).length,20);
  assert.equal((about.match(/class="moment"/g)||[]).length,20);
  const awards=about.split('id="awards"')[1].split('</section>')[0];
  const links=[...new Set(Array.from(awards.matchAll(/href="(\/recognition\/[^"]+)"/g),m=>m[1]))];
  assert.equal(links.length,12);
  for(const link of links) assert.ok(read(link.slice(1)+'index.html').length>100);
  for(const m of about.matchAll(/src="(\/about\/people\/[^"]+)"/g)) assert.ok(read(m[1].slice(1)).length>500);
  assert.ok(about.includes('/about/profile.js'));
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

test('The homepage, About intro and speaker bio link both new projects alongside the studio and label',()=>{
  const bios = [
    home.split('class="roles"')[1].split('class="status"')[0],
    about.split('class="profile-copy"')[1].split('class="profile-links"')[0],
    read('press/index.html').split('id="speaker-short-bio"')[1].split('</p>')[0],
  ];
  for(const bio of bios){
    assert.ok(bio.includes('Sergey ϟ Studio') && bio.includes('NostalgAI Recordz'));
    assert.ok(bio.includes('href="https://usactors.pro/"') && bio.includes('>USActors'));
    assert.ok(bio.includes('href="/first-light/"') && bio.includes('>A New Breath'));
    assert.doesNotMatch(bio,/two independent businesses|Creator of|I launched|I also built/);
    assert.match(bio,/founder of|founded/i);
  }
  for(const bio of bios.slice(1)){
    assert.match(bio,/label for musicians in exile/);
    assert.match(bio,/meditation app/);
  }
});

test('Both founding roles are consistent and the project link is a right-aligned text link below the cards',()=>{
  for(const html of [home,about,read('press/index.html')]){
    assert.match(html,/Founder|founder/);
    assert.ok(html.includes('Sergey ϟ Studio') && html.includes('NostalgAI Recordz'));
    if(html!==read('press/index.html')) assert.ok(html.includes('https://www.youtube.com/@Sergey.Studio'));
  }
  assert.ok(home.includes('class="service-link"><a class="text-link" href="/work/">Explore all work ↗'));
  assert.match(read('styles-home.css'),/service-link \{[^}]*justify-content:flex-end/);
  assert.ok(about.includes('<details class="experience-more">'));
});

test('the reader links feedback to individual authors and public evidence only',()=>{
  const section=about.split('id="recommendations"')[1].split('</section>')[0];
  const people=Array.from(section.matchAll(/data-person="([^"]+)"/g),m=>m[1]);
  assert.equal(new Set(people).size,12);
  assert.deepEqual(people.slice(0,4),['igor-kalitventsev','kenya-hooker','rudra-khakhar','louis-colaianni']);
  assert.equal(section.match(/<blockquote>/g).length,12);
  for(const mark of ['google.png','youtube.svg','complex.svg','calpoly.svg','usc.svg','phl.png']){
    assert.ok(section.includes('src="/about/marks/'+mark+'"'));
    assert.ok(readFileSync(new URL('../about/marks/'+mark,import.meta.url)).length>100);
  }
  assert.equal(section.match(/class="reader-face"/g).length,12);
  assert.match(section,/MRKT · Publicity for the Complex LA art show/);
  assert.match(section,/Cal Poly/);
  assert.match(section,/Proposed cover for Authentic Voice and Speech/);
  assert.doesNotMatch(section,/mail\.google|docs\.google|@mrktco|@gmail|@calpoly|@usc\./);
  assert.ok(about.includes('/about/voices.js'));
  for (const file of section.matchAll(/src="(\/[^"]+\.webp)"/g)) assert.ok(read(file[1].slice(1)).length>500);
});

test('timeline entries have matching captions, links and keyboard targets',()=>{
  const keys=[...about.matchAll(/class="milestone".+? data-year="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(keys).size,20);
  for (const key of keys) {
    assert.ok(about.includes('id="moment-'+key+'"'));
    assert.ok(about.includes('value="'+key+'"'));
  }
  assert.match(about,/one of the winning posters/);
  assert.ok(about.includes('/about/chronology.css'));
});

test('The White Square trophy introduces recognition and the Emmy badge credits Kramer as a nominee',()=>{
  const head=about.split('class="award-title"')[1].split('id="award-timeline"')[0];
  assert.match(head,/src="\/about\/people\/recognition.webp"/);
  const kramer=about.split('data-person="charles-kramer"')[1].split('</details>')[0];
  assert.match(kramer,/Chakravision.*emmy\.webp.*2× Emmy nominee/);
  assert.ok(kramer.includes('https://www.televisionacademy.com/bios/charles-kramer'));
  assert.ok(read('case-studies/x-factor/index.html').includes('English adaptation'));
  assert.ok(read('case-studies/x-factor/index.html').includes('Original Russian poster'));
});

test('The studio name carries the same lightning mark in case labels and the evidence index',()=>{
  for (const path of ['scripts/site-content.json','scripts/build-personal-site.py','evidence/index.html',
    ...['release-to-commerce','video-editing','web-design'].map(slug=>'case-studies/'+slug+'/index.html')]){
    const page=read(path);
    assert.ok(page.includes('Sergey ϟ Studio'),path);
    assert.doesNotMatch(page,/Serg[eé]y Studio/i);
  }
});

test('About introduces both speaking topics and the digital service names its featured location',()=>{
  const intro = about.split('class="profile-copy"')[1].split('class="profile-links"')[0];
  assert.match(intro, /href="\/press\/#bio">public speaker/);
  assert.match(intro, /LGBTQ\+ rights and the immigrant experience/);
  const cover = home.split('class="area" href="/work/#products"')[1].split('</a>')[0];
  assert.match(cover, /long-beach-marina\.webp/);
  assert.match(cover, /Long Beach, CA/);
});
