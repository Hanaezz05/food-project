(function(){
 const list=document.getElementById('cart-items'), empty=document.getElementById('cart-empty'), form=document.getElementById('checkout-form'), message=document.getElementById('order-message');
 const money=n=>n.toLocaleString('en-EG')+' EGP';
 function render(){
  const entries=getCart().map(e=>({item:window.items.find(i=>i.id===e.id),qty:e.qty})).filter(e=>e.item && e.qty>0);
  list.replaceChildren(); let total=0;
  entries.forEach(({item,qty})=>{
   total+=item.price*qty;
   const row=document.createElement('article');row.className='cart-item';
   row.innerHTML=`<img src="${item.image}" alt="${item.name}"><div><h3><a href="details.html?id=${item.id}">${item.name}</a></h3><p>${money(item.price)} each</p><div class="cart-controls"><button type="button" data-action="minus" aria-label="Decrease ${item.name}">−</button><span>${qty}</span><button type="button" data-action="plus" aria-label="Increase ${item.name}">+</button></div></div><div><strong>${money(item.price*qty)}</strong><button class="cart-remove" type="button" data-action="remove">Remove</button></div>`;
   row.addEventListener('click',e=>{const action=e.target.dataset.action;if(!action)return; if(action==='remove')removeFromCart(item.id);else updateQuantity(item.id,qty+(action==='plus'?1:-1));render();});list.append(row);
  });
  empty.hidden=entries.length>0;document.getElementById('checkout-btn').disabled=!entries.length;
  document.getElementById('cart-subtotal').textContent=money(total);document.getElementById('cart-total').textContent=money(total);
 }
 form.addEventListener('submit',e=>{e.preventDefault();if(!getCart().length)return;const name=document.getElementById('customer-name'),address=document.getElementById('customer-address');if(name.value.trim().length<2||address.value.trim().length<5){message.className='cart-message-error';message.textContent='Please enter a valid name and address.';return;}const total=document.getElementById('cart-total').textContent;clearCart();form.reset();render();message.className='cart-message-success';message.replaceChildren();const icon=document.createElement('span');icon.className='cart-success-icon';icon.setAttribute('aria-hidden','true');icon.textContent='✓';const copy=document.createElement('span');const title=document.createElement('strong');title.textContent='Order confirmed!';const detail=document.createElement('span');detail.textContent='Total: '+total+'. This is a demo order; no real order was sent.';copy.append(title,detail);message.append(icon,copy);});
 window.addEventListener('storage',e=>{if(e.key==='foodCart')render();});render();
})();