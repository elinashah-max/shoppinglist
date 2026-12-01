const byId = id => document.getElementById(id);
function read(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

const saved = new Set(read('candlewood-menu-saved'));
let view = 'discover';
let category = categories[0];
let statusTimer;
const edits = [
  {
    "title": "Coffee break",
    "image": "https://static.wixstatic.com/media/03ec9b_d689bfbce9844cb28523d25ec100a881~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "ids": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "description": "Coffee, matcha and chai."
  },
  {
    "title": "Breakfast or lunch",
    "image": "https://static.wixstatic.com/media/03ec9b_463817ad2c424bfa96a1c08db92beb64~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "ids": [
      "6",
      "7",
      "8",
      "9",
      "10"
    ],
    "description": "Bagels, breakfast sandwiches, pastries and lunch."
  },
  {
    "title": "Something cold",
    "image": "https://static.wixstatic.com/media/03ec9b_98c9aa9daa2c4e8eb4833c411cfe54be~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "ids": [
      "11",
      "12",
      "13",
      "14"
    ],
    "description": "Smoothies, juice, ice cream and milkshakes."
  }
];
let currentEdit;
const pageSize = 24;
let visibleLimit = pageSize;

function announce(message) {
  byId('status').textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => byId('status').textContent = '', 2600);
}

function persist() {
  try {
    localStorage.setItem('candlewood-menu-saved', JSON.stringify([...saved]));
    return true;
  } catch {
    return false;
  }
}

function node(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value) element.textContent = value;
  return element;
}

function externalLink(item, className, label) {
  const link = node('a', className, label);
  link.href = item.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function card(item) {
  const article = node('article', 'card');
  const media = node('div', 'card-media');
  const imageLink = externalLink(item, '');
  imageLink.setAttribute('aria-label', 'View the official menu for ' + item.title);
  const image = node('img');
  image.src = item.image;
  image.alt = '';
  image.loading = 'lazy';
  imageLink.append(image);
  const heart = node('button', 'heart');
  function syncHeart() {
    const selected = saved.has(item.id);
    heart.textContent = selected ? '♥' : '♡';
    heart.setAttribute('aria-pressed', selected);
    heart.setAttribute('aria-label', (selected ? 'Remove saved item ' : 'Save ') + item.title);
  }
  syncHeart();
  heart.addEventListener('click', () => {
    const selected = saved.has(item.id);
    if (selected) saved.delete(item.id);
    else saved.add(item.id);
    const stored = persist();
    byId('count').textContent = saved.size || '';
    if (view === 'saved' && selected) {
      render();
      (byId('grid').querySelector('.heart') || byId('search')).focus();
    } else {
      syncHeart();
    }
    announce(stored ? (selected ? 'Removed from your board' : 'Saved to your board') : 'Available for this session only');
  });
  media.append(imageLink, node('span', 'source', item.source), heart);
  article.append(media, node('h3', '', item.title), node('p', '', item.category));
  article.append(externalLink(item, 'shop', 'View official menu'));
  return article;
}

function render({append = false} = {}) {
  const personal = view === 'saved';
  const query = byId('search').value.toLowerCase().trim();
  const order = byId('sort').value;
  const items = (personal ? catalog.filter(item => saved.has(item.id)) : catalog)
    .filter(item => (!currentEdit || currentEdit.ids.includes(item.id))
      && (category === categories[0] || category === item.category)
      && [item.title, item.category, item.source, item.store].join(' ').toLowerCase().includes(query));
  if (order === 'az') items.sort((a,b) => a.title.localeCompare(b.title));
  if (order === 'category') items.sort((a, b) => a.category.localeCompare(b.category));
  byId('count').textContent = saved.size || '';
  const visible = items.slice(0, visibleLimit);
  byId('results').textContent = visible.length < items.length
    ? visible.length + ' of ' + items.length + ' items'
    : items.length + (items.length === 1 ? ' item' : ' items');
  byId('show-more').hidden = visible.length === items.length;
  byId('edits-section').hidden = personal;
  byId('clear-edit').hidden = !currentEdit;
  byId('kicker').textContent = personal ? 'YOUR COLLECTION' : 'MENU FINDER';
  byId('section-title').textContent = personal ? 'Your saved menu picks' : currentEdit?.title ?? 'Browse the menu';
  document.querySelectorAll('.nav').forEach(button => {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active);
  });
  const grid = byId('grid');
  if (append) grid.append(...visible.slice(grid.children.length).map(card));
  else grid.replaceChildren(...visible.map(card));
  byId('empty').hidden = items.length > 0;
  byId('empty').textContent = personal && saved.size === 0
    ? 'Tap a heart to save a menu item for later.'
    : 'No matches. Try a different search or category.';
}

function show(nextView, edit) {
  currentEdit = edit;
  visibleLimit = pageSize;
  byId('sort').value = '';
  view = nextView;
  category = categories[0];
  byId('search').value = '';
  renderFilters();
  render();
  byId('browse').scrollIntoView({block:'start'});
}

function renderFilters() {
  byId('filters').replaceChildren(...categories.map(value => {
    const button = node('button', 'filter', value);
    button.setAttribute('aria-pressed', value === category);
    button.addEventListener('click', () => {
      category = value;
      visibleLimit = pageSize;
      for (const filter of byId('filters').children) {
        filter.setAttribute('aria-pressed', filter === button);
      }
      render();
    });
    return button;
  }));
}

document.querySelectorAll('.nav').forEach(button => button.addEventListener('click', () => show(button.dataset.view)));
byId('explore').addEventListener('click', () => show('discover'));
function resetResults() {
  visibleLimit = pageSize;
  render();
}
byId('search').addEventListener('input', resetResults);
byId('sort').addEventListener('change', resetResults);
byId('show-more').addEventListener('click', () => {
  const next = byId('grid').children.length;
  visibleLimit += pageSize;
  render({append: true});
  byId('grid').children[next]?.querySelector('a, button')?.focus();
});
byId('clear-edit').addEventListener('click', () => show('discover'));
for (const edit of edits) {
  const button = node('button', 'edit-card');
  const image = node('img');
  image.src = edit.image;
  image.alt = '';
  image.loading = 'lazy';
  const label = node('span', 'edit-label');
  label.append(node('strong', '', edit.title), node('span', '', edit.description));
  button.append(image, label);
  button.addEventListener('click', () => show('discover', edit));
  byId('edits').append(button);
}
renderFilters();
render();
