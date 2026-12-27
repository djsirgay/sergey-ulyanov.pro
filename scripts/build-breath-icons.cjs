// Run with Node and sharp. All exports use the very same rose as the lake header.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const dir = path.join(__dirname, '..', 'first-light');
const mark = fs.readFileSync(path.join(dir,'star.svg'), 'utf8').match(/<path d="([^"]+)"/)[1];

const tab = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">
<rect width="60" height="60" rx="13" fill="#0c243b"/>
<circle cx="30" cy="30" r="19" stroke="#f4cf88" stroke-width="2.8" fill="none"/>
<path d="${mark}" transform="translate(3 3) scale(.9)" fill="#ffe09c" stroke="#ffe09c" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="30" cy="30" r="3.7" fill="#0c243b"/>
</svg>`;

function lake(maskable) {
  // Keep even the north point in the central 80% circle under launcher masks.
  const scale = maskable ? 4.85 : 5.4;
  const cy = maskable ? 218 : 202;
  const ticks = Array.from({length:48}, (_,i) =>
    i%6 ? `<path transform="rotate(${7.5*i})" d="M0 -22.8V-24.25"/>` : ''
  ).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#06182d"/><stop offset=".42" stop-color="#1c4461"/>
      <stop offset=".64" stop-color="#c17f75"/><stop offset=".74" stop-color="#ffce83"/>
    </linearGradient>
    <radialGradient id="light">
      <stop stop-color="#ffe7aa" stop-opacity=".36"/><stop offset="1" stop-color="#ffa062" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sun" x2="0" y2="1">
      <stop stop-color="#ffffdb"/><stop offset=".45" stop-color="#ffedb0"/><stop offset="1" stop-color="#ffb458"/>
    </linearGradient>
    <linearGradient id="water" x2="0" y2="1">
      <stop stop-color="#e09d77"/><stop offset=".09" stop-color="#39627a"/>
      <stop offset=".52" stop-color="#14334e"/><stop offset="1" stop-color="#081b31"/>
    </linearGradient>
  </defs>
  <path fill="url(#sky)" d="M0 0H512V512H0Z"/>
  <circle cx="256" cy="218" r="238" fill="url(#light)"/>
  <g fill="#ffeab7">
    <circle cx="71" cy="154" r="3"/><circle cx="129" cy="72" r="2.6"/><circle cx="427" cy="103" r="3"/>
    <circle cx="471" cy="176" r="2"/><circle cx="344" cy="58" r="2"/><circle cx="53" cy="213" r="2"/>
    <path d="M92 78l3 11 10 3-10 3-3 11-3-11-10-3 10-3zM438 143l3 12 10 3-10 3-3 12-3-12-10-3 10-3z"/>
  </g>
  <path fill="#875467" d="M0 232 48 202 126 270 165 256 240 332 316 296 369 271 392 275 465 216 512 236V372H0Z"/>
  <path fill="#403f60" d="M0 245 104 295 149 285 231 333 313 329 421 270 512 250V372H0Z"/>
  <path fill="#172f49" d="M0 273 124 317 252 357 350 322 462 282 512 269V372H0Z"/>
  <path fill="#061c31" d="M0 309 128 342 237 367 315 357 412 327 512 310V372H0Z"/>
  <g transform="translate(256 ${cy}) scale(${scale})">
    <circle r="21.6" fill="#102942" stroke="#ffdc92" stroke-width="1.15"/>
    <g stroke="#ffdf9c" stroke-width=".44" opacity=".85">${ticks}</g>
    <path d="${mark}" transform="translate(-30 -30)" fill="url(#sun)" stroke="#ffe5a1" stroke-width=".45" stroke-linejoin="round"/>
    <circle r="3.2" fill="#112b40"/>
    <circle r="1.33" fill="#ffeab2"/>
  </g>
  <path fill="url(#water)" d="M0 372H512V512H0Z"/>
  <g stroke-linecap="round" fill="none">
    <path d="M135 396h42m-77 22h62m162-27h39m-43 49h81m-201 16h25" stroke="#fff2c1" stroke-width="3" opacity=".43"/>
    <path d="M211 377h87m-109 13h123m-88 15h61" stroke="#ffedaf" stroke-width="8"/>
    <path d="M207 419h64m-28 14h40m-35 14h15" stroke="#ffbe79" stroke-width="6"/>
  </g>
</svg>`;
}

async function emit(svg, name, size) {
  const input = Buffer.from(svg);
  await sharp(input,{density:288}).resize(size,size).png().toFile(path.join(dir,name));
}
async function build() {
  fs.writeFileSync(path.join(dir,'compass.svg'), tab + '\n');
  for (const size of [16,32]) await emit(tab,'compass-'+size+'.png',size);
  for (const size of [180,192,512]) await emit(lake(false),'icon-'+size+'.png',size);
  await emit(lake(true),'icon-maskable.png',512);
}
build().catch(e => {console.error(e);process.exitCode=1;});
