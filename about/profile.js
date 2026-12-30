(() => {
  const rail = document.getElementById('award-timeline')
  if (!rail) return
  const choices = [...rail.querySelectorAll('[data-year]')]
  const panels = choices.map(link => document.getElementById('moment-' + link.dataset.year))
  const tools = rail.parentElement.querySelector('.chronology-tools')
  if (!choices.length || !tools || !panels.every(Boolean)) return

  const picker = tools.querySelector('select')
  const number = tools.querySelector('.chronology-count b')
  const status = tools.querySelector('[role=status]')
  let current = 0

  // Only scroll the strip. Changing a year must never pull the page away from
  // the reader or scroll on load, even when opening a link to a different section.
  function reveal(center) {
    const bounds = rail.getBoundingClientRect()
    const active = choices[current].getBoundingClientRect()
    const visible = active.left >= bounds.left - 1 && active.right <= bounds.right + 1
    if (!center && visible) return
    rail.scrollLeft += (active.left + active.right - bounds.left - bounds.right) / 2
  }

  function select(i, source) {
    current = (i + choices.length) % choices.length
    choices.forEach((choice, k) => {
      choice.setAttribute('aria-selected', String(current === k))
      choice.tabIndex = current === k ? 0 : -1
      panels[k].hidden = current !== k
    })
    const active = choices[current]
    picker.value = active.dataset.year
    number.textContent = String(current + 1).padStart(2, '0')
    if (source === 'tab') active.focus({preventScroll: true})
    if (source === 'button' || source === 'picker') {
      status.textContent = [active.querySelector('span').textContent, panels[current].querySelector('h3').textContent,
        (current + 1) + ' of ' + choices.length].join(', ')
    }
    reveal(source === 'start' || source === 'picker')
  }

  rail.setAttribute('role', 'tablist')
  choices.forEach((choice, i) => {
    choice.setAttribute('role', 'tab')
    choice.setAttribute('aria-controls', panels[i].id)
    panels[i].setAttribute('role', 'tabpanel')
    panels[i].setAttribute('aria-labelledby', choice.id)
    choice.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      select(i, 'tab')
    })
    choice.addEventListener('keydown', e => {
      const next = {ArrowRight:i+1, ArrowLeft:i-1, Home:0, End:choices.length-1, ' ':i}[e.key]
      if (typeof next === 'number') {
        e.preventDefault()
        select(next, 'tab')
      }
    })
  })
  for (const button of tools.querySelectorAll('[data-delta]')) {
    button.addEventListener('click', () => select(current + Number(button.dataset.delta), 'button'))
  }
  picker.addEventListener('change', () => select(picker.selectedIndex, 'picker'))
  tools.hidden = false
  select(Math.max(0, panels.findIndex(panel => !panel.hidden)), 'start')
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => reveal(true)).observe(rail)
  } else {
    window.addEventListener('resize', () => reveal(true))
  }
})()
