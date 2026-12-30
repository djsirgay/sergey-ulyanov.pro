/* Jumps are ordinary anchors and the index works without scripting. */
(() => {
  const bar = document.querySelector('.speaker-index')
  const menu = bar.querySelector('details')
  const header = document.querySelector('.personal-nav')
  const links = [...bar.querySelectorAll('a')]
  const sections = [...menu.querySelectorAll('a')].map(link => document.getElementById(link.hash.slice(1)))
  const mediaGroups = sections.filter(section => section.classList.contains('speaking-media-group'))

  // Align jumps under the two sticky rows even with larger text or a wrapped wordmark.
  function measure() {
    document.body.style.setProperty('--speaker-header', header.offsetHeight + 'px')
  }
  measure()
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(header)
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false
      menu.querySelector('summary').focus()
    }
  })
  document.addEventListener('click', event => {
    if (menu.open && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false
  })
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target)) menu.open = false
  })

  // Use the topmost section below the controls, including direct visits by hash.
  let current, frame
  function markCurrent() {
    frame = null
    const start = bar.getBoundingClientRect().bottom + 32
    let visible = sections[0]
    for (const section of sections) {
      if (!section.hidden && section.getBoundingClientRect().top <= start) visible = section
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) visible = sections.at(-1)
    if (visible === current) return
    current = visible
    for (const link of links) {
      const group = mediaGroups.includes(visible) && link.hash === '#articles' && !menu.contains(link)
      if (group || link.hash === '#' + visible.id) link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    }
  }
  function queueUpdate() {
    if (!frame) frame = requestAnimationFrame(markCurrent)
  }
  window.addEventListener('scroll', queueUpdate, {passive:true})
  window.addEventListener('resize', queueUpdate)
  window.addEventListener('pageshow', queueUpdate)
  markCurrent()

  // Never offer a jump to a group hidden by a search.
  const groupLinks = [...document.querySelectorAll('.speaker-contents-panel a,.speaker-library-links a')]
  function syncGroups() {
    for (const group of mediaGroups) {
      for (const link of groupLinks) {
        if (link.hash === '#' + group.id) link.hidden = group.hidden
      }
    }
    queueUpdate()
  }
  const filters = new MutationObserver(syncGroups)
  for (const group of mediaGroups) filters.observe(group, {attributes:true,attributeFilter:['hidden']})
  syncGroups()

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
