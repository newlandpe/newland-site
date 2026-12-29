// Перемикач теми й оформлення. Додайте <div class="nl-switch w"></div> там, де він потрібен.
(() => {
  const root = document.documentElement;
  const read = k => { try { return localStorage.getItem(k) } catch { return null } };
  const save = (k, v) => { try { localStorage.setItem(k, v) } catch {} };
  const sets = [
    ['theme', 'Тема', [['', 'Як у системі'], ['light', 'Світла'], ['dark', 'Темна']]],
    ['skin', 'Оформлення', [['', 'Лід'], ['neon', 'Неон'], ['emerald', 'Смарагд'], ['gold', 'Золото']]]
  ];
  for (const [key, label, options] of sets) {
    const apply = v => v ? root.setAttribute('data-' + key, v) : root.removeAttribute('data-' + key);
    const saved = read('nl-' + key);
    if (saved) apply(saved);
    const box = document.querySelector('.nl-switch');
    if (!box) continue;
    const select = document.createElement('select');
    select.id = 'nl-' + key;
    select.setAttribute('aria-label', label);
    options.forEach(([v, t]) => select.add(new Option(t, v)));
    select.value = saved ?? root.getAttribute('data-' + key) ?? '';
    select.onchange = () => { apply(select.value); save('nl-' + key, select.value) };
    box.append(select);
  }
})();
