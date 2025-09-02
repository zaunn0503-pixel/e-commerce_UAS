// Data produk
const PRODUCTS = [
  {id:1,title:'Bola Liga Pro',desc:'Bola ukuran 5, tetap melambung stabil',price:420000,img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHy5wL5fOJ4obn8s70kJDVoa2TA3Ly6dz8vw&s'},
  {id:2,title:'Sepatu FG Classic',desc:'Cleat untuk lapangan kering, sol kuat',price:690000,img:'https://images.tokopedia.net/img/cache/700/VqbcmM/2022/3/27/c24cbaa8-dbdb-4ede-aec5-00b5c681918d.jpg'},
  {id:3,title:'Jersey Tim',desc:'Bahan breathable, tersedia S-XL',price:175000,img:'https://image.idntimes.com/post/20240327/djsportapparel-346033939-805297261007913-2745834320166305700-n-bdcd481ebc055f5e836fd022fa050057.jpg'},
  {id:4,title:'Kiper Gloves Pro',desc:'Grip tinggi, bantalan anti-slip',price:255000,img:'https://down-id.img.susercontent.com/file/id-11134207-7rbk1-m8wy5id2fimp2b_tn.webp'},
  {id:5,title:'Cone Latihan',desc:'Latihan dribbling & agility',price:75000,img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSulPYb-S8j1VEKLcCM8KYeNELsIs68OoQ-Ig&s'},
  {id:6,title:'Gawang Portable',desc:'Mudah pasang, untuk latihan mini',price:330000,img:'https://id-live-01.slatic.net/p/605c5243ee813a8cab1e0d0e2aa05cce.jpg'},
  {id:7,title:'Shinguard Elite',desc:'Pelindung tulang kering, nyaman',price:85000,img:'data:image/jpeg;base64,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'},
  {id:8,title:'Tas Bola 40L',desc:'Muat bola, sepatu, dan perlengkapan',price:220000,img:'https://ae01.alicdn.com/kf/Sdcdd4a88777348eb90129a5fed2d0f02j.jpg_640x640q90.jpg'},
  {id:9,title:'Peluit Wasit',desc:'Bahan metal, suara keras',price:35000,img:'https://img.lazcdn.com/g/p/5b42ee214bc8a9479ac65f60f5d08063.jpg_720x720q80.jpg'},
  {id:10,title:'Kaus Kaki Sport',desc:'Lembut, grip anti-slip di tumit',price:45000,img:'https://images.tokopedia.net/img/cache/700/VqbcmM/2023/5/22/d2fcbd61-ec5b-4d9e-98fb-9fa6824adaf5.jpg'}
];

const productsGrid = document.getElementById('productsGrid');
PRODUCTS.forEach(p=>{
  const card = document.createElement('div');card.className='product';
  card.innerHTML = `
    <img src="${p.img}" alt="${p.title}">
    <div class="p-title">${p.title}</div>
    <div class="p-desc">${p.desc}</div>
    <div class="p-meta">
      <div class="price">Rp${formatNumber(p.price)}</div>
      <div style="display:flex;align-items:center;gap:8px">
        <div class="qty-controls"><button onclick="decrementProduct(${p.id}, this)">-</button><span id="pqty-${p.id}" style="min-width:18px;text-align:center;display:inline-block">1</span><button onclick="incrementProduct(${p.id}, this)">+</button></div>
        <button class="add-btn" onclick="addToCart(${p.id})">Tambah</button>
      </div>
    </div>
  `;
  productsGrid.appendChild(card);
});

function formatNumber(n){return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')}

let CART = JSON.parse(localStorage.getItem('cart_v1')||'{}');
function saveCart(){localStorage.setItem('cart_v1',JSON.stringify(CART));renderCart();}
function getProduct(id){return PRODUCTS.find(p=>p.id===id)}
function incrementProduct(id, btn){const el=document.getElementById('pqty-'+id);let v=parseInt(el.textContent);v++;el.textContent=v}
function decrementProduct(id, btn){const el=document.getElementById('pqty-'+id);let v=parseInt(el.textContent);if(v>1) v--;el.textContent=v}
function addToCart(id){const qtyEl=document.getElementById('pqty-'+id);const qty=parseInt(qtyEl.textContent||1);if(CART[id]) CART[id].qty+=qty; else CART[id]={...getProduct(id),qty}; saveCart(); showToast('Ditambahkan ke keranjang');}
function renderCart(){
  const cartItems = document.getElementById('cartItems');cartItems.innerHTML='';let total=0;let count=0;
  Object.values(CART).forEach(item=>{
    total += item.price * item.qty; count += item.qty;
    const div=document.createElement('div');div.className='cart-item';
    div.innerHTML = `
      <img src="${item.img}">
      <div style="flex:1">
        <div style="font-weight:700">${item.title}</div>
        <div class="muted">Rp${formatNumber(item.price)}</div>
        <div style="margin-top:6px;display:flex;gap:8px;align-items:center">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          <div style="min-width:26px;text-align:center">${item.qty}</div>
          <button onclick="changeQty(${item.id}, +1)">+</button>
        </div>
      </div>
      <div style="text-align:right">Rp${formatNumber(item.price*item.qty)}<br><button class="remove-link" onclick="removeItem(${item.id})">Hapus</button></div>
    `;
    cartItems.appendChild(div);
  });
  document.getElementById('subtotal').textContent = `Rp${formatNumber(total)}`;
  document.getElementById('summarySubtotal').textContent = `Rp${formatNumber(total)}`;
  document.getElementById('cartCount').textContent = count;
  localStorage.setItem('cart_count_v1',count);
  const summaryList = document.getElementById('summaryList'); if(summaryList){summaryList.innerHTML='';Object.values(CART).forEach(i=>{const el=document.createElement('div');el.style.display='flex';el.style.justifyContent='space-between';el.style.marginBottom='8px';el.innerHTML=`<div>${i.title} x ${i.qty}</div><div>Rp${formatNumber(i.price*i.qty)}</div>`;summaryList.appendChild(el)})}
}
function changeQty(id, delta){if(!CART[id]) return; CART[id].qty += delta; if(CART[id].qty<1) delete CART[id]; saveCart();}
function removeItem(id){delete CART[id]; saveCart();}
function toggleCart(){document.getElementById('cartPanel').classList.toggle('open')}
function openCart(){document.getElementById('cartPanel').classList.add('open')}
function closeCart(){document.getElementById('cartPanel').classList.remove('open')}
function openCheckout(){document.getElementById('checkoutModal').style.display='flex';document.getElementById('summaryList').scrollTop=0}
function closeCheckout(){document.getElementById('checkoutModal').style.display='none'}
function submitOrder(e){e.preventDefault();const f=new FormData(e.target);const name=f.get('name');const email=f.get('email');const phone=f.get('phone');const address=f.get('address');if(Object.keys(CART).length===0){alert('Keranjang kosong.');return}
  const order = {customer:{name,email,phone,address},items:Object.values(CART),subtotal:document.getElementById('summarySubtotal').textContent,createdAt:new Date().toISOString()};
  console.log('ORDER:',order);
  CART = {}; saveCart(); closeCheckout(); alert('Pesanan diterima! Terima kasih, ' + name + '.\nRincian pesanan dikirim ke email Anda.');
}
function showToast(msg){const t=document.createElement('div');t.textContent=msg;t.style.position='fixed';t.style.left='50%';t.style.transform='translateX(-50%)';t.style.bottom='100px';t.style.background='#111';t.style.color='white';t.style.padding='10px 14px';t.style.borderRadius='10px';t.style.zIndex=9999;document.body.appendChild(t);setTimeout(()=>{t.style.transition='opacity .3s';t.style.opacity=0;setTimeout(()=>t.remove(),300)},1300)}

// Init
renderCart();

// Expose for inline handlers
window.incrementProduct = incrementProduct;window.decrementProduct=decrementProduct;window.addToCart=addToCart;window.toggleCart=toggleCart;window.openCart=openCart;window.closeCart=closeCart;window.changeQty=changeQty;window.removeItem=removeItem;window.openCheckout=openCheckout;window.closeCheckout=closeCheckout;window.submitOrder=submitOrder;window.openCatalog=function(){location.href='#catalog'};

