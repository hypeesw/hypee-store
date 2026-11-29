import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const ready=window.HYPEE_SUPABASE_URL && window.HYPEE_SUPABASE_ANON_KEY && !window.HYPEE_SUPABASE_URL.includes('PEGAR_');
const supabase=ready?createClient(window.HYPEE_SUPABASE_URL,window.HYPEE_SUPABASE_ANON_KEY):null;
const $=s=>document.querySelector(s); const money=n=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(n||0);
let products=[],cart=[]; $('#year').textContent=new Date().getFullYear();
function showEmpty(msg){$('#emptyState').style.display='block';$('#emptyState').innerHTML=msg;}
async function loadProducts(){
 if(!supabase){showEmpty('LA TIENDA ESTÁ EN CONFIGURACIÓN.<br><span>Próximamente vas a encontrar nuestras prendas acá.</span>');return;}
 const {data,error}=await supabase.from('products').select('id,name,description,price,category,sizes,colors,image_url,stock').eq('active',true).order('created_at',{ascending:false});
 if(error){showEmpty('NO PUDIMOS CARGAR EL CATÁLOGO.<br><span>Estamos configurando la tienda. Volvé a intentar más tarde.</span>');return;}
 products=data||[]; render();
}
function render(){const q=$('#searchInput').value.toLowerCase(),cat=$('#categoryFilter').value,size=$('#sizeFilter').value;const list=products.filter(p=>(p.name||'').toLowerCase().includes(q)&&(!cat||p.category===cat)&&(!size||(p.sizes||[]).includes(size)));const grid=$('#productGrid');grid.innerHTML='';
 const cats=[...new Set(products.map(p=>p.category).filter(Boolean))];$('#categoryFilter').innerHTML='<option value="">Todas las categorías</option>'+cats.map(c=>`<option>${esc(c)}</option>`).join('');
 list.forEach(p=>{const card=document.createElement('article');card.className='product-card';const pic=document.createElement('div');pic.className='product-image';if(p.image_url){const img=document.createElement('img');img.src=p.image_url;img.alt=p.name;img.loading='lazy';img.style='width:100%;height:100%;object-fit:cover';pic.append(img)}else pic.textContent='HYPEE_';const title=document.createElement('h3');title.textContent=p.name;const price=document.createElement('p');price.textContent=money(p.price);const sizes=document.createElement('p');sizes.textContent=(p.sizes||[]).join(' · ');const btn=document.createElement('button');btn.textContent='AGREGAR A LA BOLSA';btn.onclick=()=>add(p);card.append(pic,title,price,sizes,btn);grid.append(card)});
 if(!list.length)showEmpty(products.length?'NO ENCONTRAMOS RESULTADOS.<br><span>Probá con otra búsqueda o filtro.</span>':'ESTAMOS PREPARANDO ALGO PARA VOS.<br><span>Muy pronto vas a encontrar nuestras prendas acá.</span>');else $('#emptyState').style.display='none';}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function add(p){let x=cart.find(i=>i.id===p.id);if(x)x.qty++;else cart.push({...p,qty:1});drawCart();openCart()}
function drawCart(){$('#cartCount').textContent=cart.reduce((a,p)=>a+p.qty,0);$('#cartTotal').textContent=money(cart.reduce((a,p)=>a+p.price*p.qty,0));$('#cartItems').innerHTML='';if(!cart.length){$('#cartItems').innerHTML='<p class="muted">Tu bolsa está vacía.</p>';return}cart.forEach(p=>{const row=document.createElement('div');row.className='cart-row';const t=document.createElement('span');t.textContent=`${p.name} × ${p.qty} — ${money(p.price*p.qty)}`;const b=document.createElement('button');b.textContent='QUITAR';b.onclick=()=>{cart=cart.filter(x=>x.id!==p.id);drawCart()};row.append(t,b);$('#cartItems').append(row)})}
function openCart(){document.body.classList.add('cart-open')}function closeCart(){document.body.classList.remove('cart-open')}
$('#openCart').onclick=openCart;$('#closeCart').onclick=closeCart;$('#drawerBackdrop').onclick=closeCart;$('#searchInput').oninput=render;$('#categoryFilter').onchange=render;$('#sizeFilter').onchange=render;$('#menuToggle').onclick=()=>$('#mainNav').classList.toggle('open');$('#mainNav').querySelectorAll('a').forEach(a=>a.onclick=()=>$('#mainNav').classList.remove('open'));
$('#checkoutButton').onclick=()=>{if(!cart.length)return alert('Tu bolsa está vacía.');const total=cart.reduce((a,p)=>a+p.price*p.qty,0),lines=cart.map(p=>`• ${p.name} x${p.qty} — ${money(p.price*p.qty)}`).join('\n'),method=$('#paymentMethod').value;const msg=`Hola HYPEE_! Quiero realizar este pedido:\n${lines}\n\nSubtotal: ${money(total)}\nMedio de pago: ${method}\n¿Me confirman disponibilidad y envío?`;window.open('https://wa.me/543413118775?text='+encodeURIComponent(msg),'_blank')};
loadProducts();
