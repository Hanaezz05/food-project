(function(){
 const list=document.getElementById('cart-items'), empty=document.getElementById('cart-empty'), form=document.getElementById('checkout-form'), message=document.getElementById('order-message');
 const money=n=>n.toLocaleString('en-EG')+' EGP';
 let busy=false; // true while the dishes are loading, so quick clicks do not overlap

 async function render(){
  if(busy)return; busy=true;
  try{
   const cart=getCart();
   // Fetch every dish at the same time. A missing dish (400/404) becomes null.
   const results=await Promise.all(cart.map(async e=>{
    try{return {item:await getItemById(e.id),qty:e.qty};}
    catch(err){
     if(err.message==='Item not found'||err.message==='Invalid item id'){removeFromCart(e.id);return null;}
     throw err; // a server or network problem: keep the entry and show the error
    }
   }));
   const entries=results.filter(e=>e && e.item && e.qty>0);
   list.replaceChildren(); let total=0;
   entries.forEach(({item,qty})=>{
    total+=item.price*qty;
    const row=document.createElement('article');row.className='cart-item';
    const img=document.createElement('img');img.src=itemImageUrl(item);img.alt=item.name;
    const info=document.createElement('div');
    const h3=document.createElement('h3');const link=document.createElement('a');link.href='details.html?id='+item._id;link.textContent=item.name;h3.append(link);
    const each=document.createElement('p');each.textContent=money(item.price)+' each';
    const controls=document.createElement('div');controls.className='cart-controls';
    const minus=document.createElement('button');minus.type='button';minus.dataset.action='minus';minus.setAttribute('aria-label','Decrease '+item.name);minus.textContent='−';
    const count=document.createElement('span');count.textContent=qty;
    const plus=document.createElement('button');plus.type='button';plus.dataset.action='plus';plus.setAttribute('aria-label','Increase '+item.name);plus.textContent='+';
    controls.append(minus,count,plus);info.append(h3,each,controls);
    const side=document.createElement('div');
    const sub=document.createElement('strong');sub.textContent=money(item.price*qty);
    const remove=document.createElement('button');remove.className='cart-remove';remove.type='button';remove.dataset.action='remove';remove.textContent='Remove';
    side.append(sub,remove);
    row.append(img,info,side);
    row.addEventListener('click',e=>{const action=e.target.dataset.action;if(!action)return; if(action==='remove')removeFromCart(item._id);else updateQuantity(item._id,qty+(action==='plus'?1:-1));render();});
    list.append(row);
   });
   empty.hidden=entries.length>0;document.getElementById('checkout-btn').disabled=!entries.length;
   document.getElementById('cart-subtotal').textContent=money(total);document.getElementById('cart-total').textContent=money(total);
  }catch(err){
   list.replaceChildren();
   const p=document.createElement('p');p.className='cart-muted';p.textContent=err.message;list.append(p);
   document.getElementById('checkout-btn').disabled=true;
  }finally{busy=false;}
 }
 form.addEventListener('submit',e=>{e.preventDefault();if(!getCart().length)return;const name=document.getElementById('customer-name'),address=document.getElementById('customer-address');if(name.value.trim().length<2||address.value.trim().length<5){message.className='cart-message-error';message.textContent='Please enter a valid name and address.';return;}const total=document.getElementById('cart-total').textContent;clearCart();form.reset();render();message.className='cart-message-success';message.replaceChildren();const icon=document.createElement('span');icon.className='cart-success-icon';icon.setAttribute('aria-hidden','true');icon.textContent='✓';const copy=document.createElement('span');const title=document.createElement('strong');title.textContent='Order confirmed!';const detail=document.createElement('span');detail.textContent='Total: '+total+'. This is a demo order; no real order was sent.';copy.append(title,detail);message.append(icon,copy);});
 window.addEventListener('storage',e=>{if(e.key==='foodCart')render();});render();
})();