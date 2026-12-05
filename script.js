const products = [
  {id:1,name:'The Noor Co-ord Set',category:'Co-ords',price:2890,tag:'BESTSELLER',image:'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=850&q=85'},
  {id:2,name:'The Aira Everyday Dress',category:'Everyday',price:2190,tag:'NEW ARRIVAL',image:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=850&q=85'},
  {id:3,name:'The Saanjh Statement Set',category:'Occasion',price:3490,tag:'LIMITED EDITION',image:'https://images.unsplash.com/photo-1583391733956-6c78276477e8?auto=format&fit=crop&w=850&q=85'},
  {id:4,name:'The Mira Relaxed Co-ord',category:'Co-ords',price:2590,tag:'',image:'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=850&q=85'},
  {id:5,name:'The Inaaya Soft Kurta',category:'Everyday',price:1890,tag:'EASY EVERYDAY',image:'https://images.unsplash.com/photo-1585487000160-6ebcfcej6c8?auto=format&fit=crop&w=850&q=85'},
  {id:6,name:'The Zoya Evening Edit',category:'Occasion',price:3990,tag:'',image:'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=850&q=85'},
  {id:7,name:'The Isha Modern Co-ord',category:'Co-ords',price:2790,tag:'NEW ARRIVAL',image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=850&q=85'},
  {id:8,name:'The Sia Day-to-Night Set',category:'Everyday',price:2390,tag:'',image:'https://images.unsplash.com/photo-1539106544810-ffb9c6f8e2c5?auto=format&fit=crop&w=850&q=85'}
];
let cart = [];
const grid = document.getElementById('productGrid');
const money = value => '₹' + value.toLocaleString('en-IN');
function renderProducts(filter='All') {
  const visible = filter === 'All' ? products : products.filter(p => p.category === filter);
  grid.innerHTML = visible.map(p => `<article class="product-card"><div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.tag ? `<span class="product-tag">${p.tag}</span>` : ''}<button class="quick-add" data-add="${p.id}">ADD TO BAG — ${money(p.price)}</button></div><div class="product-info"><div><div class="product-name">${p.name}</div><div class="product-category">${p.category}</div></div><div class="product-price">${money(p.price)}</div></div></article>`).join('');
}
function updateCart(){
  const count = cart.reduce((sum,item)=>sum+item.qty,0);
  const total = cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  document.getElementById('bagCount').textContent=count;
  document.getElementById('drawerCount').textContent=count;
  document.getElementById('subtotal').textContent=money(total);
  const container=document.getElementById('cartItems');
  if(!cart.length){container.innerHTML='<p class="empty-cart">Your bag is waiting for something lovely.</p>';return;}
  container.innerHTML=cart.map(item=>`<div class="cart-item"><img src="${item.image}" alt="${item.name}"><div><h3>${item.name}</h3><p>${money(item.price)}</p><div class="quantity"><button data-qty="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${item.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${item.id}">REMOVE</button></div>`).join('');
}
function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200);}
function openCart(){document.getElementById('cartDrawer').classList.add('open');document.getElementById('cartDrawer').setAttribute('aria-hidden','false');document.getElementById('cartOverlay').classList.add('show');}
function closeCart(){document.getElementById('cartDrawer').classList.remove('open');document.getElementById('cartDrawer').setAttribute('aria-hidden','true');document.getElementById('cartOverlay').classList.remove('show');}
grid.addEventListener('click',e=>{const btn=e.target.closest('[data-add]');if(!btn)return;const product=products.find(p=>p.id===Number(btn.dataset.add));const existing=cart.find(i=>i.id===product.id);existing?existing.qty++:cart.push({...product,qty:1});updateCart();showToast(`${product.name} added to your bag`);});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('.filter.active')?.classList.remove('active');btn.classList.add('active');renderProducts(btn.dataset.filter);}));
document.getElementById('cartItems').addEventListener('click',e=>{const qty=e.target.closest('[data-qty]');const remove=e.target.closest('[data-remove]');if(qty){const item=cart.find(i=>i.id===Number(qty.dataset.qty));item.qty+=Number(qty.dataset.change);if(item.qty<=0)cart=cart.filter(i=>i.id!==item.id);}if(remove)cart=cart.filter(i=>i.id!==Number(remove.dataset.remove));updateCart();});
document.getElementById('openCart').addEventListener('click',openCart);document.getElementById('closeCart').addEventListener('click',closeCart);document.getElementById('cartOverlay').addEventListener('click',closeCart);
document.getElementById('checkoutButton').addEventListener('click',()=>showToast(cart.length?'Checkout needs a payment and order system to be connected.':'Your bag is empty'));
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));
document.querySelectorAll('[data-filter-link]').forEach(a=>a.addEventListener('click',()=>{const filter=a.dataset.filterLink;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter===filter));renderProducts(filter);}));
document.getElementById('newsletterForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('newsletterMessage').textContent='Thank you for joining the NML Vogue list.';e.target.reset();});
document.getElementById('year').textContent=new Date().getFullYear();
renderProducts();updateCart();
