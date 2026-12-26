(() => {
  'use strict';
  const form = document.getElementById('estimate-form');
  if (!form) return;
  const total = document.getElementById('estimate-total');
  const advance = document.getElementById('estimate-advance');
  const note = document.getElementById('estimate-note');
  const message = document.getElementById('estimate-message');
  const notes = document.getElementById('estimate-notes');
  const copy = document.getElementById('copy-brief');
  const send = document.getElementById('send-brief');
  const status = document.getElementById('copy-status');
  const currency = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
  const kindLabels = {single:'Одностраничный сайт',multiple:'Многостраничный сайт',update:'Доработка существующего сайта'};
  const hostingLabels = {free:'Бесплатный хостинг',paid:'Собственный домен / платный хостинг'};
  function update() {
    const data = new FormData(form);
    const kind = data.get('kind');
    const hosting = data.get('hosting');
    const extras = data.getAll('extra');
    const base = kind === 'single' ? (hosting === 'paid' ? 7000 : 4500) : null;
    const estimate = base === null ? 'По индивидуальной оценке' : 'от ' + currency(base);
    total.textContent = estimate;
    advance.textContent = base === null ? 'Предоплата 35% от согласованной суммы' : 'Предоплата 35% · от ' + currency(base * 35 / 100);
    note.textContent = base === null
      ? 'Цена зависит от структуры, количества страниц и функций. Размещение и дополнительные задачи согласуем отдельно'
      : 'Это базовая стоимость разработки и размещения. ' + (hosting === 'paid' ? 'Тариф хостинга и домен уточняются отдельно. ' : '') + (extras.length ? 'Дополнительные функции требуют оценки' : 'Итоговую стоимость согласуем после обсуждения');
    const brief = ['Здравствуйте! Хочу обсудить проект', '', 'Тип: ' + kindLabels[kind], 'Размещение: ' + hostingLabels[hosting],
      'Ориентир: ' + estimate, 'Дополнительно: ' + (extras.length ? extras.join(', ') : 'Не выбрано'),
      notes.value.trim() ? 'Описание: ' + notes.value.trim() : ''].filter(v => v !== '').join('\n');
    message.value = brief;
    send.href = 'https://t.me/instrumenetal?text=' + encodeURIComponent(brief);
    status.textContent = 'Бриф не отправляется автоматически';
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      status.textContent = 'Бриф скопирован — можно вставить его в Telegram';
    } catch (error) {
      message.focus();
      message.select();
      status.textContent = 'Выделил бриф — скопируйте его вручную';
    }
  });
  update();
})();
