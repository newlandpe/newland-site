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

// Мобільне меню: кнопка-гамбургер для .nl-nav. Без скрипта посилання лишаються видимими.
(() => {
  const nav = document.querySelector('.nl-nav');
  if (!nav) return;
  const menu = document.createElement('div');
  menu.className = 'nl-menu';
  menu.id = 'nl-menu';
  menu.append(...nav.children);
  const brand = document.createElement('a');
  brand.className = 'nl-brand';
  brand.href = 'index.html';
  brand.textContent = 'NewLand';
  const burger = document.createElement('button');
  burger.type = 'button';
  burger.className = 'nl-burger';
  burger.setAttribute('aria-controls', menu.id);
  burger.append(document.createElement('span'));
  const set = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
  };
  set(false);
  burger.onclick = () => set(!nav.classList.contains('open'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) set(false) });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false) });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); burger.focus() }
  });
  nav.append(brand, burger, menu);
  nav.classList.add('js');
})();
