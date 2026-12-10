const source = document.querySelector('#sourceText');
const article = document.querySelector('#sourceCopy');
const sectionMap = new Map([
  ['Почему так происходит', ['why', 'section-heading']],
  ['Программа «Трансформация через личное ВЛИЯНИЕ»', ['concept', 'section-heading']],
  ['СОДЕРЖАНИЕ ПРОГРАММЫ ', ['program', 'section-heading']],
  ['Почему это работает там, где другие попытки проваливались', ['why-works', 'section-heading']],
  ['Что вы получаете в итоге:', ['outcomes', 'section-heading']],
  ['Для кого эта программа', ['audience', 'section-heading']],
  ['Для кого НЕ подходит ', ['not-fit', 'section-heading']],
  ['Условия участия: ', ['conditions', 'section-heading']],
  ['Как присоединиться⬇️', ['join', 'subheading']],
  ['ВНИМАНИЕ!  При этом мы убираем слово «достигаторство».', ['difference', 'section-heading']],
  ['ВНИМАНИЕ!', ['attention', 'section-heading']],
  ['Автор и эксперт программы', ['expert', 'section-heading']]
]);

function addLine(parent, text) {
  if (!text) return;
  if (text.trim() === '«условия участия» — расскажу детали и отвечу на вопросы.') return;
  // Keep the hidden source verbatim while presenting arrow characters as clean separators.
  const displayText = text.replace(/[↗↘↖⬆⬇➡→]/gu, ' · ').replace(/\s*·\s*/gu, ' · ').replace(/^(?:·\s*)+/u, '').trim();
  const paragraph = document.createElement('p');
  paragraph.className = 'source-line';
  if (/^[✔️☑❌]/u.test(text)) paragraph.classList.add('source-list-line');
  if (text.startsWith('•')) paragraph.classList.add('source-task-line');
  if (text.startsWith('>')) paragraph.classList.add('source-quote-line');
  if (text.startsWith('^')) paragraph.classList.add('source-condition-line');
  if (/^(Задача:|Как устроено:|Результат:)/u.test(text)) paragraph.classList.add('source-label-line');
  if (text.startsWith('Одним словом — увидеть себя иначе.')) paragraph.classList.add('momentum-line', 'momentum-start');
  if (text.startsWith('И оно годами переписывается. Из года в год.')) paragraph.classList.add('momentum-line', 'momentum-repeat');
  if (text.startsWith('А вы всё едете и едете по тем же рельсам')) paragraph.classList.add('momentum-line', 'momentum-rails');

  const urlLine = text.match(/^(ТГ|WhatsApp|MAX) (https:\/\/\S+)$/u);
  if (urlLine) {
    const link = document.createElement('a');
    link.className = 'messenger-card';
    link.href = urlLine[2];
    link.target = '_blank';
    link.rel = 'noreferrer';
    const label = document.createElement('span');
    label.className = 'messenger-label';
    label.textContent = urlLine[1];
    link.append(label);
    paragraph.append(link);
  } else {
    paragraph.textContent = displayText;
  }
  parent.append(paragraph);
}

function makeSection(id, title, className) {
  const section = document.createElement('section');
  section.className = `copy-section ${className || ''}`;
  section.id = id;
  const heading = document.createElement(id === 'expert' ? 'h2' : 'h2');
  heading.className = 'copy-heading';
  heading.textContent = title;
  section.append(heading);
  const legacyAnchor = { concept: 'method', program: 'journey', expert: 'about', join: 'participate' }[id];
  if (legacyAnchor) {
    const alias = document.createElement('span');
    alias.id = legacyAnchor;
    alias.className = 'anchor-alias';
    alias.setAttribute('aria-hidden', 'true');
    section.append(alias);
  }
  if (id === 'expert') {
    const portrait = document.createElement('img');
    portrait.className = 'expert-photo';
    portrait.src = 'portrait.jpg';
    portrait.alt = 'Алёна Николаенко, клинический психолог, КПТ - ориентированный психолог. Стаж практики: 15 + лет';
    section.append(portrait);
  }
  article.append(section);
  return section;
}

if (source && article) {
  const text = source.textContent.replace(/\r/g, '');
  const lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  document.querySelector('#heroTitle').textContent = lines[0] || '';
  document.querySelector('#heroSubtitle').textContent = lines[1] || '';
  const lead = 'Вы годами переписываете одно и то же желание. ';
  document.querySelector('.hero-index').textContent = lead;
  const leadIndex = lines.indexOf(lead);
  let current = null;
  let currentMonth = null;
  let monthContainer = null;
  let attentionCount = 0;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (index < 2 || index === leadIndex) continue;
    if (!line.trim()) {
      if (current) {
        const gap = document.createElement('div');
        gap.className = 'copy-gap';
        gap.setAttribute('aria-hidden', 'true');
        current.append(gap);
      }
      continue;
    }

    if (line.startsWith('Месяц ')) {
      const details = document.createElement('details');
      details.className = 'month-card';
      if (line.startsWith('Месяц 1.')) details.open = true;
      const summary = document.createElement('summary');
      summary.textContent = line;
      const body = document.createElement('div');
      body.className = 'month-body';
      details.append(summary, body);
      (monthContainer || current || article).append(details);
      currentMonth = body;
      current = body;
      continue;
    }

    const mapped = sectionMap.get(line);
    if (mapped) {
      if (line === 'ВНИМАНИЕ!') attentionCount += 1;
      const id = line === 'ВНИМАНИЕ!' ? `attention-${attentionCount}` : mapped[0];
        current = makeSection(id, line.replace(/[↗↘↖⬆⬇➡→️]/gu, '').trim(), mapped[1]);
      currentMonth = null;
      monthContainer = id === 'program' ? current : null;
      continue;
    }

    if (!current) current = article;
    addLine(currentMonth || current, line);
  }
} else {
  document.body.classList.add('copy-error');
}

const loopControl = document.querySelector('#loopControl');
loopControl?.addEventListener('click', () => {
  const active = loopControl.getAttribute('aria-pressed') !== 'true';
  loopControl.setAttribute('aria-pressed', String(active));
  loopControl.classList.toggle('is-open', active);
});

document.querySelectorAll('.month-card').forEach((details) => {
  details.addEventListener('toggle', () => details.classList.toggle('is-open', details.open));
});

const navigationLinks = [...document.querySelectorAll('.topbar nav a, .contents-rail a')];
const observedSections = [...new Set(navigationLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean))];

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    const active = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (!active) return;
    navigationLinks.forEach((link) => {
      const current = link.getAttribute('href') === `#${active.target.id}`;
      link.classList.toggle('is-current', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-18% 0px -68% 0px', threshold: [0, 0.1] });
  observedSections.forEach((section) => observer.observe(section));
}

