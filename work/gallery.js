(() => {
  const tabs = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.folio-item')];
  const collection = document.getElementById('collection');
  if (collection) {
    const label = document.getElementById('results');
    const menu = document.querySelector('.folio-tabs');
    function select() {
      const chosen = tabs.find(a => a.hash === location.hash) || tabs[0];
      const key = chosen.dataset.filter;
      tabs.forEach(a => a === chosen ? a.setAttribute('aria-current','true') : a.removeAttribute('aria-current'));
      const visible = cards.filter(card => {
        card.hidden = !(key === 'all' || card.dataset.categories.split(' ').includes(key));
        return !card.hidden;
      });
      visible.forEach((card,i) => {
        const tail = visible.length % 5;
        const width = i % 5 < 2;
        card.classList.toggle('wide',tail && i >= visible.length-tail ? tail !== 3 : width);
        const link = card.querySelector('a');
        link.search = '?from=' + key;
      });
      label.textContent = chosen.firstChild.textContent + ' · ' + visible.length + ' projects';
    }
    tabs.forEach(a => a.addEventListener('click', ev => {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      const wasSticky = menu.getBoundingClientRect().top <= 1;
      if (location.hash !== a.hash) history.pushState(null,'',a.hash);
      select();
      if (wasSticky) scrollTo({top:collection.getBoundingClientRect().top+scrollY-menu.offsetHeight-18,behavior:'instant'});
    }));
    addEventListener('hashchange', select);
    addEventListener('pageshow',select);
    select();
  }
  const source = new URLSearchParams(location.search).get('from');
  const names={all:'All work',campaigns:'Campaigns',products:'Digital',tools:'AI & tools',events:'Events',film:'Film & music',print:'Print & packaging',community:'Community',research:'Research'};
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
