(function () {
  const list = document.getElementById('cart-items');
  const empty = document.getElementById('cart-empty');
  const form = document.getElementById('checkout-form');
  const message = document.getElementById('order-message');
  const checkoutBtn = document.getElementById('checkout-btn');

  const money = n => Number(n).toLocaleString('en-EG') + ' EGP';

  let renderVersion = 0;

  async function render() {
    const version = ++renderVersion;

    list.replaceChildren();
    empty.hidden = true;
    checkoutBtn.disabled = true;

    document.getElementById('cart-subtotal').textContent = money(0);
    document.getElementById('cart-total').textContent = money(0);

    const cart = getCart();

    if (!cart.length) {
      empty.hidden = false;
      return;
    }

    const loading = document.createElement('p');
    loading.textContent = 'Loading your cart...';
    list.append(loading);

    try {
      // Fetch cart items from MongoDB through the API.
      const results = await Promise.all(
        cart.map(async entry => {
          try {
            return {
              id: entry.id,
              item: await getItemById(entry.id),
              qty: Number(entry.qty)
            };
          } catch (error) {
            // Dish was deleted by the admin: skip it
            if (error.message === 'Item not found') {
              return { id: entry.id, item: null, qty: 0 };
            }
            throw error;
          }
        })
      );

      if (version !== renderVersion) return;

      // Remove deleted dishes from the cart, keep the valid ones
      const removed = results.filter(r => !r.item);
      removed.forEach(r => removeFromCart(r.id));
      const entries = results.filter(r => r.item && r.qty >= 1);

      list.replaceChildren();

      if (removed.length) {
        const notice = document.createElement('p');
        notice.textContent =
          'Some dishes are no longer available and were removed from your cart.';
        list.append(notice);
      }

      let total = 0;

      entries.forEach(({ item, qty }) => {
        if (!item || qty < 1) return;

        const id = item._id;
        const price = Number(item.price);

        total += price * qty;

        const row = document.createElement('article');
        row.className = 'cart-item';

        row.innerHTML = `
          <img alt="">
          <div>
            <h3><a></a></h3>
            <p class="item-price"></p>

            <div class="cart-controls">
              <button type="button" data-action="minus"
                aria-label="Decrease quantity">−</button>

              <span class="item-quantity"></span>

              <button type="button" data-action="plus"
                aria-label="Increase quantity">+</button>
            </div>
          </div>

          <div>
            <strong class="item-total"></strong>

            <button class="cart-remove" type="button"
              data-action="remove">Remove</button>
          </div>
        `;

        const image = row.querySelector('img');

        image.src = itemImageUrl(item);
        image.alt = item.name;

        image.onerror = function () {
          this.onerror = null;
          this.src = '/assets/images/items/default-dish.jpg';
        };

        const link = row.querySelector('h3 a');

        link.textContent = item.name;
        link.href = 'details.html?id=' + encodeURIComponent(id);

        row.querySelector('.item-price').textContent =
          money(price) + ' each';

        row.querySelector('.item-quantity').textContent = qty;

        row.querySelector('.item-total').textContent =
          money(price * qty);

        row.addEventListener('click', e => {
          const action = e.target.dataset.action;

          if (!action) return;

          if (action === 'remove') {
            removeFromCart(id);
          } else {
            updateQuantity(
              id,
              qty + (action === 'plus' ? 1 : -1)
            );
          }

          render();
        });

        list.append(row);
      });

      empty.hidden = entries.length > 0;
      checkoutBtn.disabled = !entries.length;

      document.getElementById('cart-subtotal').textContent =
        money(total);

      document.getElementById('cart-total').textContent =
        money(total);

    } catch (error) {
      if (version !== renderVersion) return;

      list.replaceChildren();

      const errorMessage = document.createElement('p');

      errorMessage.textContent =
        'Unable to load your cart. ' + error.message;

      errorMessage.style.color = '#B42318';

      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = 'Try again';
      retry.addEventListener('click', render);

      list.append(errorMessage, retry);

      checkoutBtn.disabled = true;
    }
  }

  // Checkout form
  form.addEventListener('submit', e => {
    e.preventDefault();

    if (!getCart().length || checkoutBtn.disabled) return;

    const name = document.getElementById('customer-name');
    const address = document.getElementById('customer-address');

    if (
      name.value.trim().length < 2 ||
      address.value.trim().length < 5
    ) {
      message.className = 'cart-message-error';
      message.textContent =
        'Please enter a valid name and address.';

      return;
    }

    const total = document.getElementById('cart-total').textContent;

    clearCart();
    form.reset();
    render();

    message.className = 'cart-message-success';
    message.replaceChildren();

    const icon = document.createElement('span');
    icon.className = 'cart-success-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '✓';

    const copy = document.createElement('span');

    const title = document.createElement('strong');
    title.textContent = 'Order confirmed!';

    const detail = document.createElement('span');
    detail.textContent =
      'Total: ' + total +
      '. This is a demo order; no real order was sent.';

    copy.append(title, detail);
    message.append(icon, copy);
  });

  window.addEventListener('storage', e => {
    if (e.key === 'foodCart') render();
  });

  render();
})();