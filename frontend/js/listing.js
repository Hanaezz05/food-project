// Member 5: load menu dishes from the API and keep the existing grouped card layout.
(function () {
  'use strict';

  const search = document.getElementById('listing-search');
  const categoryBar = document.getElementById('listing-categories');
  const heading = document.getElementById('listing-heading');
  const sort = document.getElementById('listing-sort');
  const grid = document.getElementById('listing-grid');
  const count = document.getElementById('listing-count');
  const empty = document.getElementById('listing-empty');
  const status = document.getElementById('listing-status');
  const reset = document.getElementById('listing-reset');

  // These are the four category values fixed by the team's shared API contract.
  const categories = ['Burgers', 'Pizza', 'Desserts', 'Drinks'];
  let selectedCategory = 'all';
  let allItems = [];
  let visibleItems = [];
  let requestNumber = 0;

  function showStatus(message) {
    status.textContent = message;
  }

  function renderCategoryButtons() {
    categoryBar.innerHTML = ['all', ...categories].map(name => {
      const total = name === 'all'
        ? allItems.length
        : allItems.filter(item => item.category === name).length;
      return `
        <button type="button" data-category="${name}" aria-pressed="${name === selectedCategory}">
          ${name === 'all' ? 'All items' : name}
          <span>${total}</span>
        </button>`;
    }).join('');
  }

  function cartQuantity(id) {
    if (typeof window.getCart !== 'function') return 0;
    const entry = window.getCart().find(item => item.id === String(id));
    return entry ? entry.qty : 0;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function cartControl(item) {
    const id = String(item._id);
    const qty = cartQuantity(id);
    function button(text, label, action) {
      const node = element('button', 'listing-add', text);
      node.type = 'button';
      node.dataset.id = id;
      if (action) node.dataset.action = action;
      node.setAttribute('aria-label', label);
      return node;
    }
    if (qty > 0) {
      const group = element('div', 'listing-quantity');
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', `Quantity for ${item.name}`);
      const quantity = element('span', '', qty);
      quantity.setAttribute('aria-live', 'polite');
      group.append(button('−', `Decrease ${item.name}`, 'minus'), quantity,
        button('+', `Increase ${item.name}`, 'plus'));
      return group;
    }
    return button('Add to cart', `Add ${item.name} to cart`);
  }

  function syncCartControls() {
    grid.querySelectorAll('.listing-cart-control').forEach(container => {
      const item = visibleItems.find(dish => String(dish._id) === container.dataset.item);
      if (item) container.replaceChildren(cartControl(item));
    });
  }

  function sortInBrowser(items) {
    const results = items.slice();
    // The API supports price_asc, price_desc and rating_desc. Name sorting is a
    // Phase 1 option, so it is deliberately applied in the browser after fetching.
    if (sort.value === 'name') {
      results.sort((a, b) => a.name.localeCompare(b.name));
    }
    return results;
  }

  function renderCards(items) {
    function card(item) {
      const href = `details.html?id=${encodeURIComponent(String(item._id))}`;
      const article = element('article', 'listing-card');
      const imageLink = element('a');
      imageLink.href = href;
      imageLink.setAttribute('aria-label', `View ${item.name}`);
      const image = element('img');
      image.alt = `${item.name} serving suggestion`;
      image.loading = 'lazy';
      image.addEventListener('error', () => {
        image.src = itemImageUrl({});
      }, { once: true });
      image.src = itemImageUrl(item);
      imageLink.append(image);
      const body = element('div', 'listing-card-body');
      const meta = element('div', 'listing-card-meta');
      const rating = Number(item.rating).toFixed(1);
      const stars = element('span', 'listing-rating', `★ ${rating}`);
      stars.setAttribute('aria-label', `Rating ${rating} out of 5`);
      meta.append(element('span', '', item.category), stars);
      const title = element('h3');
      const titleLink = element('a', '', item.name);
      titleLink.href = href;
      title.append(titleLink);
      const bottom = element('div', 'listing-card-bottom');
      const controls = element('div', 'listing-cart-control');
      controls.dataset.item = String(item._id);
      controls.append(cartControl(item));
      bottom.append(element('strong', '', `${item.price} EGP`), controls);
      body.append(meta, title, element('p', '', item.shortDesc), bottom);
      article.append(imageLink, body);
      return article;
    }

    // Keep the original category groups and card classes.
    grid.replaceChildren();
    categories.forEach(name => {
      const group = items.filter(item => item.category === name);
      if (!group.length) return;
      const section = element('section', 'listing-section');
      section.setAttribute('aria-label', name);
      const header = element('div', 'listing-section-heading');
      header.append(element('h2', '', name), element('span', '', `${group.length} items`));
      const cards = element('div', 'listing-grid');
      group.forEach(item => cards.append(card(item)));
      section.append(header, cards);
      grid.append(section);
    });

    heading.textContent = selectedCategory === 'all' ? 'All dishes' : selectedCategory;
    count.textContent = `${items.length} dishes found`;
    empty.hidden = items.length !== 0;
    categoryBar.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.category === selectedCategory));
    });
  }

  async function refresh() {
    const thisRequest = ++requestNumber;
    showStatus('Loading...');
    empty.hidden = true;
    grid.innerHTML = '';

    const filters = { available: true };
    if (selectedCategory !== 'all') filters.category = selectedCategory;
    const query = search.value.trim();
    if (query) filters.search = query;

    // Send supported sort values to the API. Name sort is handled locally.
    if (sort.value === 'price-low') filters.sort = 'price_asc';
    if (sort.value === 'price-high') filters.sort = 'price_desc';
    if (sort.value === 'rating') filters.sort = 'rating_desc';

    try {
      const items = await getItems(filters);
      if (thisRequest !== requestNumber) return; // ignore an older, slower response
      visibleItems = sortInBrowser(items);
      showStatus('');
      renderCards(visibleItems);
    } catch (error) {
      if (thisRequest !== requestNumber) return;
      visibleItems = [];
      grid.innerHTML = '';
      empty.hidden = true;
      showStatus(`Could not load dishes. ${error.message || 'Please check your connection and try again.'}`);
      count.textContent = '';
    }
  }

  async function init() {
    showStatus('Loading...');
    try {
      // Load once to calculate the category counts without using frontend hard-coded dishes.
      allItems = await getItems({ available: true });
      renderCategoryButtons();
      await refresh();
    } catch (error) {
      showStatus(`Could not load dishes. ${error.message || 'Please check your connection and try again.'}`);
      count.textContent = '';
    }
  }

  categoryBar.addEventListener('click', event => {
    const button = event.target.closest('button[data-category]');
    if (!button) return;
    selectedCategory = button.dataset.category;
    refresh();
  });

  search.addEventListener('input', refresh);
  sort.addEventListener('change', refresh);

  reset.addEventListener('click', () => {
    search.value = '';
    selectedCategory = 'all';
    sort.value = 'default';
    renderCategoryButtons();
    refresh();
  });

  // M3 owns cart.js. This page only calls its existing public functions with MongoDB IDs.
  grid.addEventListener('click', event => {
    const button = event.target.closest('.listing-add');
    if (!button) return;

    const id = button.dataset.id; // keep MongoDB _id as a string; never convert to Number
    const item = visibleItems.find(dish => String(dish._id) === id);
    if (!item) return;

    if (typeof window.addToCart !== 'function' || typeof window.updateQuantity !== 'function') {
      showStatus('Cart is not connected yet. Please try again after integration.');
      return;
    }

    try {
      if (button.dataset.action === 'minus') {
        window.updateQuantity(id, cartQuantity(id) - 1);
        showStatus('Cart quantity updated.');
      } else if (button.dataset.action === 'plus') {
        window.addToCart(id);
        showStatus(`${item.name} added to cart.`);
      } else {
        window.addToCart(id);
        showStatus(`${item.name} added to cart.`);
      }
      syncCartControls();
      if (typeof window.updateCartCount === 'function') window.updateCartCount();
    } catch (error) {
      showStatus('Could not update your cart. Please try again.');
    }
  });

  window.addEventListener('storage', event => {
    if (event.key === 'foodCart') syncCartControls();
  });
  window.addEventListener('pageshow', syncCartControls);

  init();
})();
