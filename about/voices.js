(() => {
  const section = document.querySelector('#recommendations')
  if (!section) return
  const dialog = section.querySelector('dialog')
  const items = [...section.querySelectorAll('details[data-person]')]
  if (typeof dialog?.showModal !== 'function' || !items.length) return
  const content = dialog.querySelector('.reader-content')
  const dismiss = dialog.querySelector('.reader-top button')
  const read = section.querySelector('.reader-open')
  const counter = dialog.querySelector('.reader-count')
  const count = items.length
  let active = 0

  function change(index) {
    active = (index + count) % count
    const item = items[active]
    const author = document.createElement('div')
    const photo = item.querySelector('.reader-face').cloneNode(true)
    photo.querySelector('img').loading = 'eager'
    const by = item.querySelector('.voice-by').cloneNode(true)
    by.querySelector('strong').id = 'reader-title'
    const quote = item.querySelector('.reader-body').cloneNode(true)
    by.append(quote.querySelector('.reader-role'))
    author.className = 'reader-author'
    author.dataset.person = item.dataset.person
    author.append(photo, by)
    counter.textContent = String(active + 1).padStart(2, '0')
    content.replaceChildren(author, quote)
    content.scrollTop = 0
  }

  function open(index) {
    change(index)
    dialog.showModal()
  }
  items.forEach((item, i) => {
    const trigger = item.querySelector('summary')
    trigger.setAttribute('aria-haspopup', 'dialog')
    trigger.addEventListener('click', e => {
      e.preventDefault()
      open(i)
    })
  })
  read.hidden = false
  read.addEventListener('click', () => open(0))
  dismiss.addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close()
  })
  dialog.querySelectorAll('[data-by]').forEach(button => {
    button.addEventListener('click', () => change(active + Number(button.dataset.by)))
  })
  dialog.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    const index = {ArrowRight:active + 1, ArrowLeft:active - 1, Home:0, End:count - 1}[e.key]
    if (index === undefined) return
    e.preventDefault()
    change(index)
    if (!dialog.contains(document.activeElement)) dismiss.focus({preventScroll:true})
  })
})()
