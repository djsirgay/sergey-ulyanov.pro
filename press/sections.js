/* With scripting off the four views are ordinary sections in reading order. */
(() => {
  const bar = document.querySelector('.speaker-index')
  const header = document.querySelector('.personal-nav')
  const links = [...bar.querySelectorAll('a')]
  const panels = [...document.querySelectorAll('[data-press-view]')]
  const groups = [...document.querySelectorAll('.speaking-media-group')]
  const form = document.getElementById('media-filters')
  const search = document.getElementById('media-search')
  const fields = [...form.querySelectorAll('select')]
  const filterLabel = form.querySelector('.media-options')
  const filterFields = document.getElementById('media-fields')
  const results = document.getElementById('media-results')
  filterFields.hidden = true
  filterLabel.hidden = false
  filterLabel.addEventListener('click', () => {
    filterFields.hidden = !filterFields.hidden
    filterLabel.setAttribute('aria-expanded', String(!filterFields.hidden))
  })
  const groupLinks = [...document.querySelectorAll('#articles .speaker-library-links a')]

  function measure() {
    document.body.style.setProperty('--speaker-header', header.offsetHeight + 'px')
    document.body.style.setProperty('--speaker-index', bar.offsetHeight + 'px')
  }
  measure()
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    observer.observe(bar)
  }

  // Reuse each source record and its links. No second, abbreviated search index.
  function makeRow(card) {
    const row = document.createElement('details')
    const summary = document.createElement('summary')
    const info = document.createElement('div')
    const heading = card.querySelector('h3')
    const cover = card.querySelector('.press-editorial-cover img')
    const thumb = document.createElement('span')
    thumb.className = 'story-thumb'
    thumb.setAttribute('aria-hidden','true')
    if (cover) {
      const image = cover.cloneNode(false)
      image.alt = ''
      thumb.append(image)
    } else {
      thumb.classList.add('format-' + card.dataset.mediaFormat.split(' ')[0])
    }
    info.className = 'story-title'
    info.append(card.querySelector('.detail-label'),heading)
    summary.append(thumb, info, card.querySelector('.media-language'))
    const body = document.createElement('div')
    body.className = 'story-body'
    body.append(...card.childNodes)
    row.append(summary,body)
    card.append(row)
  }

  const previewSize = 3
  for (const group of groups) {
    const cards = [...group.querySelectorAll('[data-media-language]')]
    if (!cards.length) continue
    cards.forEach(makeRow)
    const list = cards[0].parentElement
    list.classList.add('story-list')
    list.id = group.id + '-list'
    if (cards.length <= previewSize) continue
    const more = document.createElement('button')
    more.type = 'button'
    more.className = 'more-stories'
    more.setAttribute('aria-controls',list.id)
    function expand(open) {
      list.classList.toggle('preview',!open)
      more.setAttribute('aria-expanded', String(open))
      more.textContent = open ? 'Show fewer −' : 'Show ' + (cards.length - previewSize) + ' more +'
    }
    more.addEventListener('click', () => {
      const open = more.getAttribute('aria-expanded') !== 'true'
      expand(open)
      updatePreviewCount()
      if (open) cards[previewSize].querySelector('summary').focus({preventScroll:true})
      else more.scrollIntoView({block:'nearest'})
    })
    expand(false)
    list.after(more)
  }

  function updatePreviewCount() {
    let total = 0
    let shown = 0
    for (const group of groups) {
      const count = group.querySelectorAll('[data-media-language]').length
      total += count
      shown += group.querySelector('.story-list.preview') ? previewSize : count
    }
    results.textContent = 'Showing ' + shown + ' of ' + total + ' media entries.'
  }

  function syncLibrary() {
    const count = fields.filter(field => field.value !== 'all').length
    filterLabel.textContent = count ? 'Filters (' + count + ')' : 'Filters'
    const active = Boolean(count || search.value.trim())
    const panel = form.closest('[data-press-view]')
    panel.classList.toggle('is-filtered',active)
    if (!active) updatePreviewCount()
    form.querySelector('[type="reset"]').hidden = !active
    for (const link of groupLinks) link.hidden = document.getElementById(link.hash.slice(1)).hidden
  }
  // media-filters.js handles matches synchronously before updating the preview.
  for (const event of ['input','change','reset','submit']) form.addEventListener(event,syncLibrary)
  syncLibrary()

  // One project can belong to several subjects. Share the filtered view by URL.
  const projects = document.getElementById('projects')
  const filters = projects.querySelector('.project-filters')
  const topics = [...filters.querySelectorAll('[data-project-filter]')]
  const cards = [...projects.querySelectorAll('[data-project-topics]')]
  const matches = (card, topic) =>
    topic === 'all' || card.dataset.projectTopics.split(' ').includes(topic)
  for (const link of topics) {
    const count = document.createElement('small')
    count.textContent = cards.filter(card => matches(card, link.dataset.projectFilter)).length
    link.append(' ', count)
  }
  filters.hidden = false

  function filterProjects(target) {
    const selected = topics.find(link => link.hash === '#' + target?.id) || topics[0]
    for (const link of topics) {
      if (link === selected) link.setAttribute('aria-current','true')
      else link.removeAttribute('aria-current')
    }
    for (const card of cards) card.hidden = !matches(card, selected.dataset.projectFilter)
    projects.classList.toggle('by-topic', selected !== topics[0])
  }

  function showView() {
    const target = document.getElementById(location.hash.slice(1))
    const current = panels.find(panel => !panel.hidden)
    const active = target?.closest('[data-press-view]') || (target && current) || panels[0]
    if (active.dataset.pressView === 'projects') filterProjects(target)
    if (target?.hidden && groups.includes(target)) form.reset()
    for (const panel of panels) panel.hidden = panel !== active
    for (const link of links) {
      if (link.hash === '#' + active.dataset.pressView) link.setAttribute('aria-current','page')
      else link.removeAttribute('aria-current')
    }
    if (target) {
      const topic = topics.find(link => link.hash === location.hash)
      const start = topic ? projects : target
      if (!topic || document.activeElement !== topic) {
        start.tabIndex = -1
        start.focus({preventScroll:true})
      }
      start.scrollIntoView({block:'start',behavior:'instant'})
    }
  }
  window.addEventListener('hashchange',showView)
  showView()

  const copy = document.getElementById('copy-bio')
  const bio = document.getElementById('speaker-short-bio')
  const notice = document.getElementById('bio-notice')
  if (!navigator.clipboard?.writeText) return
  copy.hidden = false
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(bio.textContent.trim())
      notice.textContent = 'Bio copied'
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(bio)
      notice.textContent = 'Text selected. Use Copy on your device.'
    }
  })
})()
