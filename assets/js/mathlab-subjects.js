(function () {
  'use strict';

  // Only subjects with a published URL are counted and linked.
  const subjects = [
    {
      icon: '⚛︎',
      title: 'Введение в естествознание',
      description: '28 вопросов · 280 тестовых заданий',
      url: 'https://violenceful.github.io/vve-trainer/'
    },
    {
      iconClass: 'ml-flask-icon',
      title: 'Физическая химия',
      description: 'Теория и практические задания'
    }
  ];

  const count = document.getElementById('subjects-count');
  if (count) {
    count.textContent = `Доступно · ${subjects.filter(subject => subject.url).length}`;
    count.hidden = false;
  }

  const grid = document.getElementById('subjects-grid');
  if (!grid) return;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    return node;
  }

  for (const subject of subjects) {
    const available = Boolean(subject.url);
    const card = document.createElement(available ? 'a' : 'article');
    card.className = available ? 'ml-card' : 'ml-card ml-card-planned';
    if (available) card.href = subject.url;

    const icon = element('span', subject.iconClass ? 'ml-card-icon ' + subject.iconClass : 'ml-card-icon',
      subject.icon ?? '');
    icon.setAttribute('aria-hidden', 'true');
    const bottom = document.createElement('span');
    bottom.className = 'ml-card-bottom';
    bottom.append(element('span', available ? 'ml-status ml-status-ready' : 'ml-status',
      available ? 'Доступен' : 'В разработке'));
    if (available) {
      const arrow = element('span', 'ml-card-arrow', '↗');
      arrow.setAttribute('aria-hidden', 'true');
      bottom.append(arrow);
    }
    card.append(icon, element('h2', '', subject.title), element('p', '', subject.description), bottom);
    grid.append(card);
  }
})();
