(() => {
  const rail = document.querySelector('.timeline')
  if (!rail) return
  const choices = [...rail.querySelectorAll('[data-year]')]
  const panels = choices.map(link => document.getElementById('moment-' + link.dataset.year))
  if (!choices.length || !panels.every(Boolean)) return
  function select(i, moveFocus) {
    choices.forEach((choice,k) => {
      choice.setAttribute('aria-selected',String(i === k))
      choice.tabIndex = i === k ? 0 : -1
      panels[k].hidden = i !== k
    })
    if (moveFocus) choices[i].focus({preventScroll:true})
  }
  rail.setAttribute('role','tablist')
  choices.forEach((choice,i) => {
    choice.setAttribute('role','tab')
    choice.setAttribute('aria-controls',panels[i].id)
    panels[i].setAttribute('role','tabpanel')
    panels[i].setAttribute('aria-labelledby',choice.id)
    choice.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      select(i,true)
    })
    choice.addEventListener('keydown', e => {
      const next = {ArrowRight:(i+1)%choices.length,ArrowLeft:(i+choices.length-1)%choices.length,
        Home:0,End:choices.length-1,' ':i}[e.key]
      if (typeof next === 'number') {
        e.preventDefault()
        select(next,true)
      }
    })
  })
  select(0,false)
})()
