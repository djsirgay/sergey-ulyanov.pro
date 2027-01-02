(() => {
  const tabs = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.folio-item')];
  const collection = document.getElementById('collection');
  if (collection) {
    const label = document.getElementById('results');
    const menu = document.querySelector('.folio-tabs');
    const bar = document.querySelector('.folio-selection');
    const toggle = bar?.querySelector('button');
    const groups = [...menu.querySelectorAll('.folio-group')];
    const compact = matchMedia('(max-width: 980px)');
    const choices = document.createElement('div');
    choices.className = 'folio-choices';
    choices.setAttribute('role','group');
    choices.setAttribute('aria-label','Browse by');
    const buttons = groups.map(group => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = group.getAttribute('aria-label');
      button.setAttribute('aria-controls',group.id);
      button.addEventListener('click',() => showGroup(group));
      choices.append(button);
      return button;
    });
    if (groups.length) menu.prepend(choices);

    function showGroup(selected) {
      groups.forEach((group, i) => {
        group.hidden = compact.matches && group !== selected;
        buttons[i].setAttribute('aria-pressed', String(group === selected));
      });
    }
    function showMenu(open) {
      if (!toggle) return;
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }
    // The bar's own coordinates follow the viewport once it sticks.
    const heading = document.querySelector('.folio-head');
    function goToMenu() {
      const start = window.scrollY + heading.getBoundingClientRect().bottom;
      window.scrollTo({top:start,behavior:'instant'});
    }
    if (toggle) {
      toggle.hidden = false;
      toggle.addEventListener('click', () => {
        const scrolled = heading.getBoundingClientRect().bottom < -1;
        showMenu(menu.hidden || scrolled);
        if (scrolled) goToMenu();
      });
    }

    function select() {
      const chosen = tabs.find(a => a.hash === location.hash) || tabs[0];
      const key = chosen.dataset.filter;
      showGroup(chosen.closest('.folio-group') || groups[0]);
      tabs.forEach(a => a === chosen ? a.setAttribute('aria-current','true') : a.removeAttribute('aria-current'));
      const visible = cards.filter(card => {
        card.hidden = !(key === 'all' || card.dataset.categories.split(' ').includes(key));
        return !card.hidden;
      });
      visible.forEach((card,i) => {
        const tail = visible.length % 5;
        const width = i % 5 < 2;
        card.classList.toggle('wide',tail && i >= visible.length-tail ? tail !== 3 : width);
        card.querySelector('a').search = '?from=' + key;
      });
      label.textContent = chosen.firstChild.textContent + ' · ' + visible.length;
      label.classList.toggle('folio-sr', key === 'all' || !bar);
    }
    tabs.forEach(a => a.addEventListener('click', ev => {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      if (location.hash !== a.hash) history.pushState(null,'',a.hash);
      select();
      if (bar && (compact.matches || bar.getBoundingClientRect().top <= 1)) goToMenu();
    }));
    compact.addEventListener('change', select);
    addEventListener('hashchange', select);
    addEventListener('pageshow',select);
    select();
  }
  const source = new URLSearchParams(location.search).get('from');
  const names={all:'All work',
    campaigns:'Campaigns',products:'Digital',tools:'AI & tools',events:'Events',film:'Film & music',print:'Print & packaging',community:'Community',research:'Research',
    websites:'Websites',apps:'Apps',spatial:'3D & 360°',video:'Video & motion',identity:'Brand identity',posters:'Posters',covers:'Album art',outdoor:'Outdoor',
    music:'Music',screen:'Film & TV',education:'Education',technology:'Technology',health:'Health',food:'Food & drink',agriculture:'Agriculture',nonprofits:'Nonprofits'
  };
  if (Object.hasOwn(names,source)) document.querySelectorAll('[data-back],.case-end a[href^="/work/"]').forEach(a => {
    a.href='/work/#'+source;
    a.textContent='← '+names[source];
    a.addEventListener('click',e=>{
      if (e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||!document.referrer||history.length<=1) return;
      const ref = new URL(document.referrer);
      if (ref.origin===location.origin && ref.pathname==='/work/') { e.preventDefault();history.back(); }
    });
  });
  const photos = [...document.querySelectorAll('[data-enlarge]')];
  if (!photos.length || !window.HTMLDialogElement) return;
  const dlg = document.createElement('dialog');
  dlg.className='folio-zoom';
  dlg.setAttribute('aria-label','Project artwork');
  dlg.innerHTML='<header><button type="button">Actual size</button><button type="button">Close ×</button></header><div><img alt=""></div>';
  document.body.append(dlg);
  const panel=dlg.querySelector('div'), image=dlg.querySelector('img');
  const [zoom,close]=dlg.querySelectorAll('button');
  const resize = full => {panel.classList.toggle('full',full); zoom.textContent=full?'Fit to screen':'Actual size';panel.scrollTo(0,0)};
  zoom.onclick=image.onclick=()=>resize(!panel.classList.contains('full'));
  close.onclick=()=>dlg.close();
  for (const link of photos) link.addEventListener('click',e=>{
    if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
    e.preventDefault();
    image.src=link.href;
    image.alt=link.querySelector('img').alt;
    dlg.showModal();
    resize(false);
  });
})();
