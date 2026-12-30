(() => {
  const form = document.getElementById('inquiry')
  const options = [...form.querySelectorAll('[data-path]')]
  const prompts = {
    project: ['A launch, a website or a tool for your team? Start with the problem you want to solve.', 'What would you like to make, and by when?'],
    role: ['I’m based in Los Angeles and open to full-time and contract roles. A job link or a short introduction is enough.', 'What would I work on, where and with whom?'],
    speaking: ['Interviews, panels and talks in English, Belarusian or Russian. Available in Los Angeles and remotely.', 'What’s the topic, who’s listening and where will it take place?'],
    collaboration: ['Have an idea for a creative partnership or a community initiative? There’s room here for ideas in progress.', 'What could we do together?']
  }
  function update(option) {
    const path = option.dataset.path
    for (const group of form.querySelectorAll('[data-fields]')) {
      group.hidden = group.dataset.fields !== path
      for (const field of group.querySelectorAll('select,input')) field.disabled = group.hidden
    }
    const [prompt,question] = prompts[path]
    document.getElementById('prompt').textContent = prompt
    document.getElementById('question').textContent = question
  }
  function fromLink() {
    const selected = options.find(option => '#' + option.dataset.path === location.hash) || options[0]
    selected.checked = true
    update(selected)
  }
  form.addEventListener('change', event => {
    const option = event.target
    if (!options.includes(option)) return
    update(option)
    history.replaceState(history.state,'','#' + option.dataset.path)
  })
  window.addEventListener('hashchange',fromLink)
  window.addEventListener('pageshow',fromLink)
  form.addEventListener('reset',() => queueMicrotask(fromLink))
  fromLink()
})()
