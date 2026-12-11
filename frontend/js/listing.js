// Member 4: render the menu and combine search, category and sorting.
(function () {
  const search = document.getElementById('listing-search');
  const categoryBar = document.getElementById('listing-categories');
  const heading = document.getElementById('listing-heading');
  let selectedCategory = 'all';
  const sort = document.getElementById('listing-sort');
  const grid = document.getElementById('listing-grid');
  const count = document.getElementById('listing-count');
  const empty = document.getElementById('listing-empty');
  const status = document.getElementById('listing-status');

  // Build the category options from the shared data.
  const categories = [...new Set(items.map(item => item.category))];
  categoryBar.innerHTML = ['all', ...categories].map(name => `
    <button type="button" data-category="${name}" aria-pressed="${name === 'all'}">
      ${name === 'all' ? 'All items' : name}
      <span>${name === 'all' ? items.length : items.filter(item => item.category === name).length}</span>
    </button>`).join('');

  categoryBar.addEventListener('click', event => {
    const button = event.target.closest('button[data-category]');
    if (!button) return;
    selectedCategory = button.dataset.category;
    refresh();
  });

  function getResults() {
    const query = search.value.trim().toLowerCase();
    const results = items.filter(item => {
      const matchesSearch = (item.name + ' ' + item.shortDesc + ' ' + item.category).toLowerCase().includes(query);
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
    // filter() creates a new array, so sorting does not change shared data.
    if (sort.value === 'price-low') results.sort((a, b) => a.price - b.price);
    if (sort.value === 'price-high') results.sort((a, b) => b.price - a.price);
    if (sort.value === 'rating') results.sort((a, b) => b.rating - a.rating);
    if (sort.value === 'name') results.sort((a, b) => a.name.localeCompare(b.name));
    return results;
  }

  function quantity(id) { return typeof window.getCart === 'function' ? (window.getCart().find(e => e.id === id)?.qty || 0) : 0; }
  function cartControl(item) {
    const qty = quantity(item.id);
    return qty ? `<div class="listing-quantity" role="group" aria-label="Quantity for ${item.name}"><button type="button" class="listing-add" data-id="${item.id}" data-action="minus" aria-label="Decrease ${item.name}">−</button><span aria-live="polite">${qty}</span><button type="button" class="listing-add" data-id="${item.id}" data-action="plus" aria-label="Increase ${item.name}">+</button></div>` : `<button class="listing-add" data-id="${item.id}" type="button" aria-label="Add ${item.name} to cart">Add to cart</button>`;
  }
  function syncControls() {
    grid.querySelectorAll('.listing-cart-control').forEach(el => {
      const item = items.find(i => i.id === Number(el.dataset.item));
      if (item) el.innerHTML = cartControl(item);
    });
  }
  function render() {
    const results = getResults();

    // All card content comes from our own static data.js, not user input.
    function card(item) { return `
      <article class="listing-card">
        <a href="details.html?id=${item.id}" aria-label="View ${item.name}"><img src="${item.image}" alt="${item.name} serving suggestion" loading="lazy"></a>
        <div class="listing-card-body">
          <div class="listing-card-meta"><span>${item.category}</span><span class="listing-rating" aria-label="Rating ${item.rating} out of 5">★ ${item.rating.toFixed(1)}</span></div>
          <h3><a href="details.html?id=${item.id}">${item.name}</a></h3>
          <p>${item.shortDesc}</p>
          <div class="listing-card-bottom"><strong>${item.price} EGP</strong><div class="listing-cart-control" data-item="${item.id}">${cartControl(item)}</div></div>
        </div>
      </article>`; }
    // Keep categories together even when a sort option is selected.
    grid.innerHTML = categories.map(name => {
      const group = results.filter(item => item.category === name);
      if (!group.length) return '';
      return `<section class="listing-section" aria-label="${name}">
        <div class="listing-section-heading"><h2>${name}</h2><span>${group.length} items</span></div>
        <div class="listing-grid">${group.map(card).join('')}</div>
      </section>`;
    }).join('');
    heading.textContent = selectedCategory === 'all' ? 'All dishes' : selectedCategory;
    count.textContent = `${results.length} of ${items.length} items`;
    categoryBar.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.category === selectedCategory));
    });
    empty.hidden = results.length !== 0;
  }

  function refresh() { status.textContent = ''; render(); }
  search.addEventListener('input', refresh);
  sort.addEventListener('change', refresh);
  document.getElementById('listing-reset').addEventListener('click', () => {
    search.value = ''; selectedCategory = 'all'; sort.value = 'default'; refresh();
  });

  // Member 5 owns cart.js. Do not create a second cart implementation.
  grid.addEventListener('click', event => {
    const button = event.target.closest('.listing-add');
    if (!button) return;
    const id = Number(button.dataset.id);
    if (typeof window.addToCart !== 'function' && typeof addToCart !== 'function') {
      status.textContent = 'Cart is not connected yet. Please try again after integration.';
      return;
    }
    try {
      if (button.dataset.action === 'minus') {
        updateQuantity(id, quantity(id) - 1);
        status.textContent = 'Cart quantity updated.';
      } else {
        addToCart(id);
        status.textContent = items.find(item => item.id === id).name + ' added to cart.';
      }
      syncControls();
      const next = grid.querySelector(`.listing-cart-control[data-item="${id}"]`);
      if (next) (next.querySelector(`[data-action="${button.dataset.action || 'plus'}"]`) || next.querySelector('button'))?.focus();
      if (typeof window.updateCartCount === 'function') window.updateCartCount();
    } catch (error) { status.textContent = 'Could not add this item. Please try again.'; }
  });
  window.addEventListener("storage", e => { if (e.key === "foodCart") syncControls(); });
  window.addEventListener("pageshow", syncControls);
  render();
})();
