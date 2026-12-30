(() => {
  const grid = document.getElementById('award-timeline')
  const dialog = grid?.parentElement.querySelector('.award-viewer')
  if (typeof dialog?.showModal !== 'function') return

  const choices = [...grid.querySelectorAll('[data-year]')]
  const panels = choices.map(choice => document.getElementById('moment-' + choice.dataset.year))
  if (!choices.length || !panels.every(Boolean)) return

  const picker = dialog.querySelector('select')
  const number = dialog.querySelector('.chronology-count b')
  const status = dialog.querySelector('[role=status]')
  const pages = dialog.querySelector('.moments')
  const close = dialog.querySelector('.award-close')
  const arrows = dialog.querySelectorAll('[data-delta]')
  let current = 0

  function select(index) {
    if (index < 0 || index >= choices.length) return
    panels[current].hidden = true
    current = index
    const panel = panels[index]
    panel.hidden = false
    const image = panel.querySelector('img')
    if (image) image.loading = 'eager'
    const heading = panel.querySelector('h3')
    dialog.setAttribute('aria-labelledby', heading.id)
    picker.value = choices[index].dataset.year
    number.textContent = String(index + 1).padStart(2, '0')
    status.textContent = [panel.querySelector('.eyebrow').textContent, heading.textContent,
      (index + 1) + ' of ' + choices.length].join(', ')
    pages.scrollTop = 0
    for (const arrow of arrows) {
      const next = index + Number(arrow.dataset.delta)
      arrow.disabled = next < 0 || next >= choices.length
    }
    if (dialog.open && !dialog.contains(document.activeElement)) close.focus({preventScroll:true})
  }

  choices.forEach((choice, i) => {
    choice.setAttribute('aria-haspopup', 'dialog')
    choice.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      select(i)
      dialog.showModal()
    })
  })
  for (const arrow of arrows) {
    arrow.addEventListener('click', () => select(current + Number(arrow.dataset.delta)))
  }
  picker.addEventListener('change', () => select(picker.selectedIndex))
  close.addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close()
  })
  dialog.addEventListener('keydown', e => {
    if (e.target === picker || e.ctrlKey || e.metaKey || e.altKey) return
    const next = {ArrowRight:current+1, ArrowLeft:current-1, Home:0, End:choices.length-1}[e.key]
    if (typeof next === 'number') {
      e.preventDefault()
      select(next)
    }
  })
})()
