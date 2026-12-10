const stages = [
  {
    title: 'Снять чужие «надо»',
    task: 'Под слоями ожиданий найти желание, которое действительно имеет значение для вас, — и понять, почему оно важно.',
    list: ['Аудиозадания для самостоятельной работы', 'Личное сопровождение: разбираем ответы и замечаем слепые зоны', 'Групповая встреча, чтобы закрепить найденное'],
    outcome: 'Вы яснее понимаете, чего хотите на самом деле и зачем.', glyph: '◎'
  },
  {
    title: 'Перевести желание в действие',
    task: 'Сделать выбранное «хочу» частью реальной жизни: определить действия и встроить их в неделю, не теряя ориентир среди повседневных дел.',
    list: ['Регулярная фиксация действий — ежедневно или еженедельно', 'Групповые встречи: что получилось, что было сложно, что дальше', 'Поддерживающая среда, в которой движение не остаётся только намерением'],
    outcome: 'У вас появляется рабочая последовательность шагов к выбранному ориентиру.', glyph: '↗︎'
  },
  {
    title: 'Сделать изменения устойчивее',
    task: 'Поддержать движение, когда возникают трудности, результат отличается от ожиданий или хочется обесценить уже пройденный путь.',
    list: ['Регулярные отчёты по специальному алгоритму', 'Обратная связь от участников группы', 'Итоговая групповая встреча для интеграции опыта'],
    outcome: 'Новый способ организовывать жизнь и принимать решения получает пространство для закрепления.', glyph: '✳'
  }
];

const tabs = [...document.querySelectorAll('.month-tab')];
const panel = document.querySelector('#monthDetail');
function showStage(index, focusPanel = false) {
  const stage = stages[index];
  tabs.forEach((tab, i) => {
    const active = i === index;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', `tab-${index + 1}`);
  document.querySelector('#detailStage').textContent = `ЭТАП 0${index + 1} / 03`;
  document.querySelector('#detailTitle').textContent = stage.title;
  document.querySelector('#detailTask').textContent = stage.task;
  document.querySelector('#detailGlyph').textContent = stage.glyph;
  document.querySelector('#detailOutcome').textContent = stage.outcome;
  const list = document.querySelector('#detailList');
  list.replaceChildren(...stage.list.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  if (focusPanel) panel.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showStage(index));
  tab.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 :
      (index + (['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1) + tabs.length) % tabs.length;
    showStage(next);
    tabs[next].focus();
  });
});

const loopButton = document.querySelector('#breakLoop');
loopButton.addEventListener('click', () => {
  const opened = loopButton.getAttribute('aria-pressed') !== 'true';
  loopButton.setAttribute('aria-pressed', String(opened));
  document.querySelector('.loop-panel').classList.toggle('is-open', opened);
  document.querySelector('#loopCenter').innerHTML = opened ? 'ВАШЕ<br>«ХОЧУ»' : 'СНОВА<br>СНАЧАЛА';
  document.querySelector('#loopCaption').textContent = opened
    ? 'Начать можно с одного важного для вас желания.'
    : 'Знакомый круг может повторяться годами.';
  loopButton.innerHTML = opened ? 'Вернуть круг <span>↺︎</span>' : 'Показать выход <span>↗︎</span>';
  document.querySelector('.loop-top span:first-child').textContent = opened ? 'ПЕРВЫЙ ШАГ — ЯСНОСТЬ' : 'ЗНАКОМЫЙ СЦЕНАРИЙ';
  document.querySelector('.loop-top .index').textContent = opened ? '02 / 02' : '01 / 02';
});

