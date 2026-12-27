// The journal is a standalone page. Answers are in memory only, never in a URL.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const all = query => [...document.querySelectorAll(query)];
  const label = (id, value) => byId(id).setAttribute('aria-label', value);
  const params = new URL(location.href).searchParams;
  const requested = params.get('lang');
  let lang = Object.hasOwn(yearBook, requested) ? requested : 'en';
  let size = lang === 'en' ? 'letter' : 'a4';
  let chosenSize = false, digital = false, sample = 0, step = 0, dirty = false;
  const answers = yearBook.en.chapters.map(() => ['', '']);
  const fields = [byId('one'), byId('two')];
  const book = () => yearBook[lang];
  const ui = () => yearUI[lang];
  const phase = i => i < 4 ? 0 : i < 6 ? 1 : 2;
  const pad = i => String(i + 1).padStart(2, '0');
  const hasText = () => answers.some(pair => pair.some(s => s.trim()));
  const cleanURL = () => new URL('./?lang=' + lang, location.href).href;
  function node(tag, text) {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  }
  function showMode(onScreen) {
    digital = onScreen;
    byId('paper').setAttribute('aria-pressed', String(!digital));
    byId('screen').setAttribute('aria-pressed', String(digital));
    byId('screenPanel').hidden = !digital;
    byId('printPanel').hidden = digital;
    byId('begin').textContent = (step || hasText() ? ui().resume : ui().begin) + ' →';
  }
  function setSize() {
    all('[data-size]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.size === size)));
    const small = size === 'a5' || size === 'half';
    const stock = size === 'a5' ? 'A4' : 'US Letter';
    byId('settings').textContent = small ? stock + ' · ' + ui().fold : ui().full;
    byId('download').href = 'pdf/' + lang + '-' + size + '.pdf';
    byId('download').download = 'Two-Shores-2026-2027-' + lang + '-' + size + '.pdf';
  }
  byId('paper').onclick = () => showMode(false);
  byId('screen').onclick = () => showMode(true);
  all('[data-size]').forEach(b => b.onclick = () => {
    chosenSize = true;
    size = b.dataset.size;
    setSize();
  });

  function contents() {
    const columns = book().phases.map(title => {
      const col = document.createElement('div');
      col.append(node('h3', title));
      return col;
    });
    book().chapters.forEach(([name], i) => {
      const link = node('button', name);
      link.prepend(node('small', pad(i)));
      link.setAttribute('aria-haspopup', 'dialog');
      link.onclick = () => preview(i);
      columns[phase(i)].append(link);
    });
    byId('chapters').replaceChildren(...columns);
  }
  function preview(i) {
    sample = i;
    const [name, guide, first, second] = book().chapters[i];
    const page = byId('page');
    page.querySelector('.chapterTag').textContent = book().phases[phase(i)];
    page.querySelector('h2').textContent = name;
    page.querySelector('.intro').textContent = guide;
    const prompts = page.querySelectorAll('.question');
    prompts[0].textContent = first;
    prompts[1].textContent = second;
    byId('showTitle').textContent = pad(i) + ' / ' + answers.length;
    byId('left').disabled = i === 0;
    byId('right').disabled = i === answers.length - 1;
    const modal = byId('preview');
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }
  byId('peek').onclick = byId('look').onclick = () => preview(0);
  byId('left').onclick = () => preview(sample - 1);
  byId('right').onclick = () => preview(sample + 1);
  byId('preview').onkeydown = e => {
    if (e.key === 'ArrowRight') byId('right').click();
    if (e.key === 'ArrowLeft') byId('left').click();
  };
  byId('writeHere').onclick = () => {
    byId('preview').close();
    write(sample);
  };
  byId('instructions').onclick = () => byId('guide').showModal();
  all('.dismiss').forEach(button => button.onclick = () => button.closest('dialog').close());

  function review() {
    const list = byId('review');
    list.replaceChildren();
    book().chapters.forEach(([name, , ...questions], i) => {
      if (!answers[i].some(s => s.trim())) return;
      list.append(node('h3', name));
      questions.forEach((question, j) => {
        if (answers[i][j].trim()) list.append(node('b', question), node('p', answers[i][j]));
      });
    });
  }
  function mark() {
    [...byId('track').children].forEach((button, i) => {
      button.classList.toggle('filled', answers[i].some(s => s.trim()));
    });
    byId('export').disabled = !hasText();
  }
  function write(index, move = true) {
    step = index;
    showMode(true);
    const finished = step === answers.length;
    byId('welcome').hidden = true;
    byId('desk').hidden = false;
    byId('pair').hidden = byId('next').hidden = finished;
    byId('review').hidden = byId('letter').hidden = !finished;
    byId('printAnswers').hidden = !finished || !hasText();
    byId('previous').disabled = !step;
    const buttons = book().chapters.map(([title], i) => {
      const button = node('button', pad(i));
      button.setAttribute('aria-label', pad(i) + ' · ' + title);
      button.title = title;
      if (i === step) button.setAttribute('aria-current', 'step');
      button.onclick = () => write(i);
      return button;
    });
    byId('track').replaceChildren(...buttons);
    mark();
    if (finished) {
      byId('part').textContent = book().title;
      byId('heading').textContent = book().close;
      byId('hint').textContent = hasText() ? ui().review : book().intro;
      review();
    } else {
      const [name, guide, ...questions] = book().chapters[step];
      byId('part').textContent = book().phases[phase(step)];
      byId('heading').textContent = name;
      byId('hint').textContent = guide;
      fields.forEach((field, i) => {
        field.labels[0].textContent = questions[i];
        field.placeholder = ui().empty;
        field.value = answers[step][i];
      });
      byId('next').textContent = (step === answers.length - 1 ? ui().done : ui().next) + ' →';
    }
    if (move) {
      window.scrollTo(0, 0);
      byId('heading').focus({preventScroll:true});
    }
  }
  byId('next').onclick = () => write(step + 1);
  byId('printAnswers').onclick = () => window.print();
  byId('previous').onclick = () => write(step - 1);
  byId('begin').onclick = () => write(step);
  byId('return').onclick = () => {
    byId('desk').hidden = true;
    byId('welcome').hidden = false;
    showMode(true);
    window.scrollTo(0, 0);
    byId('name').focus({preventScroll:true});
  };

  function warn(e) {
    if (!dirty) return;
    e.preventDefault();
    e.returnValue = ui().warning;
  }
  fields.forEach((field, i) => {
    field.oninput = () => {
      answers[step][i] = field.value;
      dirty = hasText();
      if (dirty) window.addEventListener('beforeunload', warn);
      else window.removeEventListener('beforeunload', warn);
      mark();
    };
  });
  byId('export').onclick = () => {
    const lines = [book().title + ' · 2026 / 2027', 'A New Breath', ''];
    book().chapters.forEach(([name, , ...questions], i) => {
      if (!answers[i].some(s => s.trim())) return;
      lines.push(pad(i) + ' · ' + name, '');
      questions.forEach((question, j) => {
        if (answers[i][j].trim()) lines.push(question, answers[i][j], '');
      });
    });
    const a = document.createElement('a');
    a.download = 'Two-Shores-2026-2027-' + lang + '.txt';
    a.href = URL.createObjectURL(new Blob(['\ufeff', lines.join('\n')], {type:'text/plain;charset=utf-8'}));
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    dirty = false;
    window.removeEventListener('beforeunload', warn);
  };
  // Native print should include all written responses, not just the two visible fields.
  window.addEventListener('beforeprint', () => { if (!byId('desk').hidden) review(); });

  let timer;
  byId('share').onclick = async () => {
    const url = cleanURL();
    if (navigator.share) {
      try {
        await navigator.share({title:document.title, url});
        return;
      } catch (err) { if (err.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      const toast = byId('toast');
      toast.textContent = ui().copied;
      toast.hidden = false;
      clearTimeout(timer);
      timer = setTimeout(() => {toast.hidden = true;}, 2200);
    } catch {
      byId('url').value = url;
      byId('fallback').showModal();
      byId('url').select();
    }
  };

  function translate() {
    const words = ui();
    document.documentElement.lang = lang;
    document.title = book().title + ' · 2026 / 2027 · A New Breath';
    all('[data-word]').forEach(el => {el.textContent = words[el.dataset.word];});
    const picker = byId('lang');
    picker.value = lang;
    byId('selectedLang').textContent = picker.selectedOptions[0].textContent;
    label('lang', words.lang);
    label('peek', words.peek);
    label('share', words.share);
    label('lake', words.back + ' · A New Breath');
    label('sizes', words.size);
    label('mode', words.home);
    label('left', words.prev);
    label('right', words.next);
    label('fallback', words.copy);
    byId('share').title = words.share;
    all('.dismiss').forEach(b => b.setAttribute('aria-label', words.close));
    const [first, ...rest] = book().title.split(' ');
    byId('name').replaceChildren(first + ' ', node('i', rest.join(' ')));
    byId('preface').textContent = book().intro;
    byId('cover').src = lang + '.jpg';
    byId('lake').href = '../?lang=' + lang;
    byId('letter').href = '../?lang=' + lang + '#letter';
    byId('original').href = 'https://yearcompass.com/' + ({be:'by',uk:'ua'}[lang] || lang) + '/';
    if (!chosenSize) size = lang === 'en' ? 'letter' : 'a4';
    setSize();
    showMode(digital);
    contents();
    if (!byId('desk').hidden) write(step, false);
  }
  byId('lang').onchange = e => {
    lang = e.target.value;
    history.replaceState(null, '', cleanURL());
    translate();
  };
  translate();
})();
