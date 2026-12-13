// Kesar Bakes — DOM rendering, menu filters, cart persistence and form validation.
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

// 1. Menu data lives in this JavaScript array. Cards are rendered from this data.
const menuItems = [
 {id:'kesar',name:'Kesar pista cake',category:'cakes',price:650,unit:'500 g',description:'Saffron, pistachio & soft vanilla sponge.',image:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=520&q=68',alt:'Kesar pista celebration cake',tag:'BESTSELLER'},
 {id:'truffle',name:'Chocolate truffle cake',category:'cakes',price:600,unit:'500 g',description:'Deep chocolate layers with silky ganache.',image:'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=520&q=68',alt:'Rich chocolate truffle cake'},
 {id:'custom',name:'Custom birthday cake',category:'cakes',price:1200,unit:'From 1 kg',description:'Your theme, your flavour, your moment.',image:'https://images.unsplash.com/photo-1558301211-0d8c8d3f2f5c?auto=format&fit=crop&w=520&q=68',alt:'Custom decorated birthday cake',tag:'MADE FOR YOU'},
 {id:'cookies',name:'Atta jaggery cookies',category:'cookies',price:220,unit:'250 g',description:'Wholesome, gently sweet and wonderfully crisp.',image:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=520&q=68',alt:'Golden homemade cookies'},
 {id:'crackers',name:'Millet crackers',category:'cookies',price:180,unit:'200 g',description:'A savoury, crunchy companion to chai.',image:'https://images.unsplash.com/photo-1590080877777-6d5f4a6e7c3c?auto=format&fit=crop&w=520&q=68',alt:'Crunchy savoury crackers'},
 {id:'brownies',name:'Eggless brownies',category:'brownies',price:360,unit:'Box of 6',description:'Fudgy centres and crackly tops.',image:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=520&q=68',alt:'Fudgy chocolate brownies',tag:'CHOCOLATE LOVE'},
 {id:'cupcakes',name:'Rose milk cupcakes',category:'brownies',price:320,unit:'Box of 4',description:'Delicate rose, soft crumb and creamy swirls.',image:'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=520&q=68',alt:'Pink frosted cupcakes'},
 {id:'banana',name:'Whole-wheat banana bread',category:'healthy',price:280,unit:'One loaf',description:'Comforting, hearty and naturally sweet.',image:'https://images.unsplash.com/photo-1606101273945-e9eba91c0b8a?auto=format&fit=crop&w=520&q=68',alt:'Freshly baked banana bread loaf'}
];
const categoryLabels={all:'Everything',cakes:'Cakes',cookies:'Cookies',brownies:'Brownies & cupcakes',healthy:'Healthy bakes'};

// Mobile navigation.
const navToggle=$('.nav-toggle'), navLinks=$('.nav-links');
navToggle.addEventListener('click',()=>{const open=navToggle.getAttribute('aria-expanded')==='true';navToggle.setAttribute('aria-expanded',String(!open));navLinks.classList.toggle('open',!open);});
$$('.nav-links a').forEach(a=>a.addEventListener('click',()=>{navToggle.setAttribute('aria-expanded','false');navLinks.classList.remove('open');}));

// 2. Generate filter buttons and menu cards from JavaScript data.
const filterList=$('.filter-list');
filterList.innerHTML=Object.entries(categoryLabels).map(([key,label],i)=>`<button class="filter-btn${i===0?' active':''}" data-filter="${key}" aria-pressed="${i===0}">${label}</button>`).join('');
let activeFilter='all'; const searchInput=$('#menu-search');
function renderMenu(){
 const q=searchInput.value.trim().toLowerCase();
 const visible=menuItems.filter(item=>(activeFilter==='all'||item.category===activeFilter)&&`${item.name} ${item.description}`.toLowerCase().includes(q));
 $('#menu-grid').innerHTML=visible.map(item=>`<article class="menu-card"><div class="product-image"><img src="${item.image}" alt="${item.alt}" loading="lazy" decoding="async" width="520" height="360">${item.tag?`<span class="product-tag">${item.tag}</span>`:''}</div><div class="product-info"><div class="product-title"><h3>${item.name}</h3><span>₹${item.price.toLocaleString('en-IN')}</span></div><p>${item.unit} · ${item.description}</p><button class="add-btn" data-id="${item.id}">Add to bag <span>+</span></button></div></article>`).join('');
 $('#no-results').hidden=visible.length!==0;
}
filterList.addEventListener('click',e=>{const b=e.target.closest('.filter-btn');if(!b)return;activeFilter=b.dataset.filter;$$('.filter-btn',filterList).forEach(x=>{const selected=x===b;x.classList.toggle('active',selected);x.setAttribute('aria-pressed',String(selected));});renderMenu();});
searchInput.addEventListener('input',renderMenu); renderMenu();

// 3. Cart: add/remove/change quantity and calculate the total in Indian rupees.
// 4. localStorage keeps the cart after a browser refresh.
const STORAGE_KEY='kesarBakesCartV1';
function loadCart(){try{const data=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}');if(!data||typeof data!=='object'||Array.isArray(data))return {};return Object.fromEntries(Object.entries(data).filter(([id,n])=>menuItems.some(p=>p.id===id)&&Number.isInteger(n)&&n>0&&n<100));}catch{return {};}}
let cart=loadCart();
const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
function saveCart(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(cart));}catch{showToast('Unable to save cart in this browser.');}}
function updateQuantity(id,delta){const n=(cart[id]||0)+delta;if(n<=0)delete cart[id];else cart[id]=Math.min(n,99);saveCart();renderCart();}
function renderCart(){
 const items=Object.entries(cart).map(([id,quantity])=>({...menuItems.find(p=>p.id===id),quantity})).filter(x=>x.id);
 const count=items.reduce((s,x)=>s+x.quantity,0),total=items.reduce((s,x)=>s+x.price*x.quantity,0);
 $('#cart-count').textContent=count;$('#cart-total').textContent=money(total);const target=$('#cart-items');target.replaceChildren();
 if(!items.length){const p=document.createElement('p');p.className='empty-cart';p.textContent='Your bag is waiting for something sweet. ♡';target.append(p);}
 items.forEach(item=>{const row=document.createElement('div');row.className='cart-item';const name=document.createElement('span');name.className='cart-item-name';name.textContent=item.name;const controls=document.createElement('div');controls.className='cart-item-controls';const minus=document.createElement('button');minus.type='button';minus.textContent='−';minus.setAttribute('aria-label',`Remove one ${item.name}`);minus.addEventListener('click',()=>updateQuantity(item.id,-1));const qty=document.createElement('span');qty.textContent=item.quantity;const plus=document.createElement('button');plus.type='button';plus.textContent='+';plus.setAttribute('aria-label',`Add one ${item.name}`);plus.addEventListener('click',()=>updateQuantity(item.id,1));controls.append(minus,qty,plus);const price=document.createElement('span');price.className='cart-item-price';price.textContent=money(item.price*item.quantity);row.append(name,controls,price);target.append(row);});
 $('#delivery-note').textContent=total>=800?'Lovely! Your order qualifies for free delivery within 5 km.':`Add ${money(800-total)} more for free delivery within 5 km.`;
}
$('#menu-grid').addEventListener('click',e=>{const b=e.target.closest('.add-btn');if(!b)return;updateQuantity(b.dataset.id,1);const item=menuItems.find(x=>x.id===b.dataset.id);showToast(`${item.name} added to your bag`);});
renderCart();

// Small toast and discount-code copy buttons.
const toast=$('#toast');let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2300);}
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);showToast(`Code ${b.dataset.copy} copied!`);}catch{showToast(`Use code ${b.dataset.copy} at checkout.`);}}));

// 5. Validate required enquiry fields before showing a successful demo state.
const form=$('#enquiry-form');
const fields={name:$('#customer-name'),phone:$('#customer-phone'),email:$('#customer-email'),product:$('#product-choice')};
const errors={name:$('#name-error'),phone:$('#phone-error'),email:$('#email-error'),product:$('#product-error')};
function setError(key,message){errors[key].textContent=message;fields[key].setAttribute('aria-invalid',message?'true':'false');}
form.addEventListener('submit',e=>{
 e.preventDefault();Object.keys(errors).forEach(k=>setError(k,''));$('#consent-error').textContent='';let valid=true;
 if(fields.name.value.trim().length<2){setError('name','Please enter at least 2 characters.');valid=false;}
 if(!/^[6-9]\d{9}$/.test(fields.phone.value.trim())){setError('phone','Enter a valid 10-digit Indian mobile number.');valid=false;}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())){setError('email','Enter a valid email address.');valid=false;}
 if(!fields.product.value){setError('product','Please choose a treat.');valid=false;}
 if(!$('#consent').checked){$('#consent-error').textContent='Please agree to be contacted about this enquiry.';valid=false;}
 if(!valid){const first=form.querySelector('[aria-invalid="true"],#consent:not(:checked)');if(first)first.focus();$('#form-status').textContent='Please check the highlighted fields and try again.';$('#form-status').style.color='#a33c2c';return;}
 $('#form-status').textContent='Thanks! Your details passed validation. This demo does not send your enquiry to a server.';$('#form-status').style.color='var(--leaf)';showToast('Enquiry details validated successfully');form.reset();Object.values(fields).forEach(f=>f.removeAttribute('aria-invalid'));
});
Object.values(fields).forEach(field=>field.addEventListener('input',()=>{const key=Object.keys(fields).find(k=>fields[k]===field);if(errors[key].textContent)setError(key,'');}));
$('#year').textContent=new Date().getFullYear();
