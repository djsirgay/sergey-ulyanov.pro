'use strict';

/* A separate rehearsal using the same comparison and CSV engine as Guest List Review. */
(() => {
  const at = id => document.getElementById(id);
  // Use a first name only in the recipient's browser. Never send it with the request.
  const welcome = at('scenario');
  if (welcome) {
    const intro = welcome.textContent;
    const greet = () => {
      const first = /^#for=([A-Z][a-z]{1,20})$/.exec(window.location.hash);
      welcome.textContent = first
        ? first[1] + ', you asked how I’d handle a last-minute seating change and a revised sponsor logo. I built this rehearsal so you can try both decisions before the doors open.'
        : intro;
    };
    greet();
    window.addEventListener('hashchange', greet);
  }
  const panel = at('work');
  const num = n => String(n).padStart(2, '0');
  const seats = Array.from({length: 10}, (_, i) => i + 1);
  const guests = ['G061', 'G062'];
  const front = [2, 3, 4];
  const proofs = {
    2: {name: 'North Pier Fund', file: 'table-03-v2.svg', color: 'original'},
    3: {name: 'North Pier Foundation', file: 'table-03-v3.svg', color: 'new'}
  };
  const eventName = 'Community Impact Awards · March 14';
  const original = Review.demo().confirmations;
  // Five guests are already at table 13. Their original places are now free.
  [12, 23, 24, 31, 36].forEach((index, i) => {
    Object.assign(original[index], {Table: '13', Seat: String(i + 1)});
  });
  original[60].Guest = 'Alex Rivera';
  original[61].Guest = 'Jordan Lane';

  const openings = table => seats.filter(seat =>
    !original.some(r => +r.Table === table && +r.Seat === seat));
  function adjacent(table) {
    const free = openings(table);
    const first = free.find(n => free.includes(n % 10 + 1));
    return first ? [first, first % 10 + 1] : null;
  }
  let step, choice, approvedSeat, approvedVersion, printVersion, inspected;
  function reset() {
    choice = approvedSeat = printVersion = null;
    inspected = false;
    approvedVersion = 2;
    go(1, false);
  }
  function destination() {
    const pair = adjacent(choice);
    if (!pair || !front.includes(choice)) return null;
    return guests.map((id, i) => ({
      ...original.find(r => r.GuestID === id),
      Table: String(choice), Seat: String(pair[i])
    }));
  }
  function seating() {
    if (approvedSeat === null || approvedSeat !== choice) return null;
    const updates = destination();
    if (!updates) return null;
    const find = id => updates.find(r => r.GuestID === id);
    const working = original.map(r => ({...(find(r.GuestID) || r)}));
    // Confirmations are keyed separately by ticket so ticket or ID drift cannot pass silently.
    const confirmed = original.map(r => {
      const request = updates.find(u => u.Ticket === r.Ticket);
      return request ? {...r, Table: request.Table, Seat: request.Seat} : {...r};
    });
    const review = Review.compare(working, confirmed);
    if (review.flags.length || Review.compare(original, confirmed).fix.length !== guests.length) return null;
    return {working, confirmed, updates};
  }
  function canPrint() {
    return inspected && printVersion !== null && printVersion === approvedVersion;
  }
  function enabled(page) {
    return page === 1 || (!!seating() && (page === 2 || (page === 3 && canPrint())));
  }
  function go(page, focus = true) {
    if (!enabled(page)) return;
    step = page;
    draw();
    if (focus) {
      const title = at('task');
      title.focus({preventScroll:true});
      const anchor = document.querySelector('nav');
      if (anchor.getBoundingClientRect().top < 0 || title.getBoundingClientRect().bottom > window.innerHeight) {
        anchor.scrollIntoView({block:'start'});
      }
    }
  }
  const heading = (text, detail, note, value) => `
    <div class="heading">
      <div><h2 id="task" tabindex="-1">${text}</h2><p>${detail}</p></div>
      <div class="stamp">${note}<b>${value}</b></div>
    </div>`;
  function draw() {
    for (const button of document.querySelectorAll('[data-step]')) {
      const i = +button.dataset.step;
      if (i === step) button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
      button.disabled = !enabled(i);
    }
    if (step === 1) renderSeats();
    if (step === 2) renderProof();
    if (step === 3) renderHandoff();
  }
  function tableGraphic(table) {
    const free = openings(table);
    const chairs = seats.map(n => {
      const angle = Math.PI * 2 * (n - 1) / 10;
      const x = (76 + 58 * Math.sin(angle)).toFixed(2);
      const y = (76 - 58 * Math.cos(angle)).toFixed(2);
      const open = free.includes(n);
      return `<g transform="translate(${x} ${y})"><circle class="seat${open ? ' free' : ''}" r="13"/><text class="seatnum${open ? ' open' : ''}" y="3.7">${n}</text></g>`;
    }).join('');
    return `<svg aria-hidden="true" viewBox="0 0 152 152"><circle class="disc" cx="76" cy="76" r="40"/><text class="number" x="76" y="85">${num(table)}</text>${chairs}</svg>`;
  }
  function renderSeats() {
    let note = 'Choose a table. No seat will move until you approve the change.';
    if (choice !== null) {
      const free = openings(choice);
      note = destination()
        ? `<b class="good">Seats ${free.join(' and ')} are together.</b> Both tickets stay the same. Approval releases seats 1 and 2 at table 07.`
        : free.length < 2
          ? '<b class="warn">Just one opening.</b> The other nine seats are taken. Try another table.'
          : '<b class="warn">These seats are apart.</b> The guests asked to sit together. Try another table.';
    }
    if (approvedSeat) note = '<b class="good">Move approved.</b> Both new seats are reserved. Change your selection to reopen this decision.';
    panel.innerHTML = heading('Seat two people together.',
      'The event lead confirmed a move for Alex Rivera and Jordan Lane from table 07. Pick two neighboring seats at a front table. Keep all other bookings intact.',
      'Guest list', '120 confirmed') + `
      <div class="floor">
        <div class="stage">Main stage</div>
        <div class="tables">${front.map(t => {
          const free = openings(t);
          return `<button class="table" data-table="${t}" aria-pressed="${choice===t}" aria-label="Table ${t}, open seats ${free.join(' and ')}">${tableGraphic(t)}
            <span><strong>Table ${num(t)}</strong><span class="mini">${free.length===1?'Seat ':'Seats '}${free.join(' + ')}</span></span></button>`;
        }).join('')}</div>
        <div class="legend"><span><i class="open"></i>Open before move</span><span><i></i>Reserved</span></div>
      </div>
      <div class="actions">
        <p id="response" role="status">${note}</p>
        <button id="move" class="primary" ${destination()?'':'disabled'}>${approvedSeat ? 'Continue to sponsor' : 'Approve seat change'} →</button>
      </div>`;
    for (const b of panel.querySelectorAll('[data-table]')) b.onclick = () => {
      const next = +b.dataset.table;
      if (next !== choice) approvedSeat = null;
      choice = next;
      draw();
      panel.querySelector('[data-table="'+next+'"]').focus({preventScroll:true});
    };
    at('move').onclick = () => {
      if (!destination()) return;
      approvedSeat = choice;
      go(2);
    };
  }
  function symbol(v) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 58 55" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.3">
        <path d="M5 29V12h48v17M5 20h48M17 20v9m24-9v9"/>
        <path d="M2 35q6-5 13 0t14 0t14 0t13 0M2 44q6-5 13 0t14 0t14 0t13 0"/>
        ${v===3?'<circle cx="29" cy="7" r="5" fill="currentColor" stroke="none"/>':''}
      </svg>`;
  }
  function logo(v) {
    return `<span class="art ${proofs[v].color}">
      ${symbol(v)}<b>North Pier<em>${v === 2 ? 'Fund' : 'Foundation'}</em></b></span>`;
  }
  function tableSign(v) {
    const color = v === 2 ? '#223946' : '#12353f';
    const accent = v === 2 ? '#f1eee3' : '#e1f8e6';
    const mark = symbol(v).replace('<svg ', '<svg width="100" height="95" x="375" y="773" ').replaceAll('currentColor',color);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="8.5in" height="11in" viewBox="0 0 850 1100" role="img" aria-labelledby="title">
<title id="title">Community Impact Awards · Table 03 · ${proofs[v].name} · Demo proof v${v}</title>
<rect width="850" height="1100" fill="white"/>
<rect x="44" y="44" width="762" height="1012" rx="16" fill="${accent}"/>
<g fill="${color}" font-family="Helvetica Neue, Arial, sans-serif" text-anchor="middle">
<text x="425" y="134" font-size="22" font-weight="700" letter-spacing="3">COMMUNITY IMPACT AWARDS</text>
<path d="M112 180H738 M112 732H738" stroke="${color}" stroke-width="2"/>
<text x="425" y="292" font-size="38" font-weight="700" letter-spacing="10">TABLE</text>
<text x="425" y="635" font-size="395" font-weight="700">03</text>
${mark}
<text x="425" y="933" font-size="45" font-weight="700" letter-spacing="-1.5">${proofs[v].name}</text>
<text x="425" y="1008" font-size="16" letter-spacing="2">MARCH 14 · REHEARSAL · V${v}</text>
</g></svg>`;
  }
  function renderProof() {
    const approved = approvedVersion === 3;
    const correct = canPrint();
    let note = 'Select the proof that has written approval. You can also see what happens if the sponsor signs off before the cutoff.';
    if (printVersion) note = correct
      ? `<b class="good">Proof v${printVersion} matches the sign-off.</b> Use it for the replacement table sign. Keep v${printVersion === 2 ? 3 : 2} out of the print queue.`
      : approved
        ? '<b class="warn">The earlier sign is out of date.</b> Select v3 to match the signed proof.'
        : '<b class="warn">New artwork is awaiting sign-off.</b> Keep the approved proof or simulate the sponsor’s reply.';
    panel.innerHTML = heading('Which proof goes to print?',
      'The sponsor sent a new logo and a longer name for the table sign. Check the event lead’s written approval before the print runner leaves at 6:50 PM.',
      'Table 03', '1 replacement sign') + `
      <div class="proofs">${[2,3].map(v => {
        const ok = approvedVersion === v;
        const status = ok ? 'Approved' : v===3 ? 'Pending' : 'Superseded';
        return `<button class="proof" data-proof="${v}" aria-pressed="${v===printVersion}">
           <span class="facts"><span>Proof v${v}</span><span class="${ok?'good':'warn'}">${status}</span></span>
           ${logo(v)}
           <span>${ok ? (v===2?'Signed off at 5:15 PM':'Signed off at 6:47 PM') : v===3 ? 'Received at 6:42 PM' : 'Replaced at 6:47 PM'}</span>
        </button>`;
      }).join('')}</div>
      <div class="actions"><p id="response" role="status">${note}</p>
        <button id="reply">${approved?'Undo simulated reply':'Simulate v3 approval'}</button>
        <button id="prepare" class="primary" ${correct?'':'disabled'}>Prepare handoff →</button>
      </div>`;
    for (const b of panel.querySelectorAll('[data-proof]')) b.onclick = () => {
      printVersion = +b.dataset.proof;
      inspected = true;
      draw();
      panel.querySelector('[data-proof="'+printVersion+'"]').focus({preventScroll:true});
    };
    at('reply').onclick = () => {
      approvedVersion = approved ? 2 : 3;
      inspected = false;
      printVersion = null;
      draw();
      at('response').textContent = approved
        ? 'The simulated approval was removed. Choose the last signed proof.'
        : '6:47 PM · The event lead confirmed the sponsor’s approval of the new name and logo. Select the matching proof.';
      at('reply').focus({preventScroll:true});
    };
    at('prepare').onclick = () => go(3);
  }
  function download(filename, text, type = 'text/plain') {
    const url = URL.createObjectURL(new Blob([text], {type:type+';charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    at('downloaded').textContent = 'Download requested · ' + filename;
  }
  function renderHandoff() {
    const final = seating();
    if (!final || !canPrint()) return;
    const proof = proofs[printVersion];
    const omit = printVersion === 2 ? 3 : 2;
    const change = final.updates.map(g => `${g.Guest} · ${g.Ticket} · Table ${num(g.Table)} · Seat ${g.Seat}`);
    const discreet = 'Welcome! I have your updated seats. May I show you to your table?';
    const fileHeader = eventName + '\nFictional rehearsal only\n\n';
    const sign = `Table 03 · Print one replacement sign\n${proof.name}\nUse ${proof.file} only. Hold v${omit}.\nApproval recorded at ${printVersion===2?'5:15 PM':'6:47 PM'}.\nGive to the print runner by 6:50 PM. Replace the existing sign before doors open at 7 PM.`;
    panel.innerHTML = heading('One decision for each team.',
      'All 120 tickets and seats match the updated confirmations. The desk gets two changes. The print runner gets one approved version and no guest names.',
      'Rechecked', '0 conflicts') + `
       <div class="pack">
        <section class="brief"><div class="eyebrow">Check-in lead · Private</div>
          <h3>Escort them to table 03</h3>
          <div class="desk">${final.updates.map(r => `<div class="guest-row"><span>${r.Guest}</span><b>Seat ${r.Seat}</b></div>`).join('')}</div>
          <p>Speak quietly and offer to walk the guests over. No announcement or special label on the door list.</p>
          <p>“${discreet}”</p>
          <button id="desk">Save private desk note ↓</button>
        </section>
        <section class="brief"><div class="eyebrow">Print runner · Before 6:50 PM</div>
          <h3>Replace one table sign</h3>
          ${logo(printVersion)}
          <p>Table 03 · Use <strong>${proof.file}</strong>. Hold v${omit}. Confirm the replacement is in place before doors open at 7 PM.</p>
          <div class="print-actions"><button id="sign">Save sign · US Letter ↓</button><button id="print">Save print instructions ↓</button></div>
        </section>
       </div>
       <div class="actions"><p><b>Check-in list · 120 guests</b><br>Only two seat assignments changed. No private notes are included.</p>
         <button class="primary" id="doors">Export check-in CSV ↓</button></div>
       <p id="downloaded" role="status"></p>
       <details><summary>Verify the two changes independently</summary>
       <p>In <a href="../" target="_blank" rel="noopener">Guest List Review ↗</a>, choose “Use my CSV files”. Compare the original list with the updated confirmations to see two changes. Repeat with the exported check-in list to verify zero differences. All files use fictional data.</p>
       <button id="prior">Original list ↓</button><button id="reference">Updated confirmations ↓</button></details>`;
    at('desk').onclick = () => download('desk-private.txt', fileHeader + 'Check-in lead only · Keep this note private\n' + change.join('\n') + '\n\nOffer to escort the guests quietly. No announcement.\n“' + discreet + '”\n');
    at('sign').onclick = () => download(proof.file, tableSign(printVersion), 'image/svg+xml');
    at('print').onclick = () => download('print-instructions-v'+printVersion+'.txt', fileHeader + sign + '\n');
    at('doors').onclick = () => download('gala-check-in.csv', Review.csv(final.working), 'text/csv');
    at('prior').onclick = () => download('gala-original.csv', Review.csv(original), 'text/csv');
    at('reference').onclick = () => download('gala-confirmed.csv', Review.csv(final.confirmed), 'text/csv');
  }
  for (const b of document.querySelectorAll('[data-step]')) b.onclick = () => go(+b.dataset.step);
  at('restart').onclick = () => {
    reset();
    document.querySelector('nav').scrollIntoView({block:'start'});
    at('task').focus({preventScroll:true});
  };
  reset();
})();
