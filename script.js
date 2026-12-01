'use strict';
// INSIRA AQUI o WhatsApp comercial da loja: DDI + DDD + número, sem sinais. Ex.: 5511999999999
const WHATSAPP_LOJA = '5511927825716'; // WhatsApp oficial: +55 (11) 92782-5716
const $ = (id) => document.getElementById(id);
const money = (value) => Number(value).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const img = (file) => `assets/${file}`;
const IS_COLLECTIONS_PAGE = document.body.dataset.page === 'colecoes';
const IS_FAVORITES_PAGE = document.body.dataset.page === 'favoritos';
const IS_CATALOG_PAGE = IS_COLLECTIONS_PAGE || IS_FAVORITES_PAGE;
const CATEGORIES = ['Biquínis','Trijuntos','Saídas de praia','Plus Size'];
const CATEGORY_SLUGS = {'Biquínis':'biquinis','Trijuntos':'trijuntos','Saídas de praia':'saidas-de-praia','Plus Size':'plus-size','Favoritos':'favoritos'};
const SLUG_CATEGORIES = Object.fromEntries(Object.entries(CATEGORY_SLUGS).map(([key,value])=>[value,key]));
const FEATURED_IDS = new Set(['trijunto-poa','trijunto-fita','jamaica','meia-taca-hot-pant-bicolor','plus-size','jade','estampado-novo']);
let favorites=[];try{favorites=JSON.parse(localStorage.getItem('lcbeachwear-favorites-v1')||'[]');if(!Array.isArray(favorites))favorites=[];}catch(e){favorites=[];}
const isFavorite=(id)=>favorites.includes(id);
function updateFavoriteCount(){const el=$('favoritesCount');if(el)el.textContent=favorites.length;}
function toggleFavorite(id){
 favorites=isFavorite(id)?favorites.filter(x=>x!==id):[...favorites,id];
 try{localStorage.setItem('lcbeachwear-favorites-v1',JSON.stringify(favorites))}catch(e){};
 updateFavoriteCount();
 document.querySelectorAll('[data-favorite]').forEach(b=>{const active=isFavorite(b.dataset.favorite);b.classList.toggle('is-favorite',active);b.textContent=active?'♥':'♡';b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',`${active?'Remover dos favoritos':'Adicionar aos favoritos'}: ${getProduct(b.dataset.favorite)?.name||''}`)});
 if(IS_FAVORITES_PAGE)renderCards();
 if(IS_COLLECTIONS_PAGE)renderFilters();
 toast(isFavorite(id)?'Adicionado aos favoritos':'Removido dos favoritos');
}
let category = IS_FAVORITES_PAGE ? 'Favoritos' : 'Biquínis';
let search = '';
let openedProduct = null;
let detailColor = 0;
let detailPhoto = 0;
let detailSize = '';
let detailQty = 1;
let toastTimer;
const cardPhoto = {};
let bag = [];
try { bag = JSON.parse(localStorage.getItem('lcbeachwear-cart-v3') || '[]'); if(!Array.isArray(bag))bag=[]; }catch(e){bag=[];}
function persist() { try { localStorage.setItem('lcbeachwear-cart-v3', JSON.stringify(bag)); } catch(e){} }
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3200)}
function updateOverlay(){const active=$('productModal').classList.contains('open')||$('cartDrawer').classList.contains('open');$('overlay').hidden=!active;document.body.classList.toggle('dialog-open',active)}
$('menuBtn').addEventListener('click',()=>{const open=$('mainNav').classList.toggle('open');$('menuBtn').setAttribute('aria-expanded',String(open))});document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>{$('mainNav').classList.remove('open');$('menuBtn').setAttribute('aria-expanded','false')}));
function categoryMatches(p,c){return c==='Todos'||(c==='Sob encomenda'?!!p.order:c==='Lançamentos'?FEATURED_IDS.has(p.id):c==='Favoritos'?isFavorite(p.id):p.category===c);}
function filtered(){return PRODUCTS.filter(p=>categoryMatches(p,category)&&p.name.toLocaleLowerCase('pt-BR').includes(search));}
function renderFilters(){
 const filterContainer=$('filters');if(!filterContainer)return;
 const makeCount=c=>PRODUCTS.filter(p=>categoryMatches(p,c)).length;
 filterContainer.innerHTML=CATEGORIES.map(c=>`<button type="button" data-filter="${c}" class="${category===c?'active':''}" aria-pressed="${category===c}">${c} <span>(${makeCount(c)})</span></button>`).join('');
}
function cardHTML(p){
 const photo=Math.min(cardPhoto[p.id]||0,p.images.length-1);
 return `<article class="product-card" data-card="${p.id}"><div class="photo-box"><button type="button" class="favorite-card ${isFavorite(p.id)?'is-favorite':''}" data-favorite="${p.id}" aria-label="${isFavorite(p.id)?'Remover dos favoritos':'Adicionar aos favoritos'}: ${p.name}" aria-pressed="${isFavorite(p.id)}">${isFavorite(p.id)?'♥':'♡'}</button><img src="${img(p.images[photo])}" alt="${p.name} — imagem ${photo+1} de ${p.images.length}" loading="lazy"><span class="product-tag">${p.order?'SOB ENCOMENDA':p.category==='Plus Size'?'PLUS SIZE':p.category}</span>${p.images.length>1?`<button type="button" class="photo-ctrl prev" data-photo-step="-1" data-card-id="${p.id}" aria-label="Foto anterior de ${p.name}">‹</button><button type="button" class="photo-ctrl next" data-photo-step="1" data-card-id="${p.id}" aria-label="Próxima foto de ${p.name}">›</button><span class="photo-count">${photo+1}/${p.images.length}</span>`:''}</div><div class="card-info"><span class="card-cat">LC BeachWear</span><h3>${p.name}</h3><div class="price">${money(p.price)}</div><div class="sizes-info">${p.sizes.length?'Tamanhos: '+p.sizes.join(' · '):'Tamanho sob consulta'}</div><button type="button" class="show-product" data-open-product="${p.id}">VER CORES E TAMANHOS ↗</button></div></article>`;
}
function renderHomeRails(){
 document.querySelectorAll('[data-home-rail]').forEach(rail=>{
  const group=rail.dataset.homeRail;
  const products=PRODUCTS.filter(p=>categoryMatches(p,group));
  const left=rail.scrollLeft;
  rail.innerHTML=products.map(cardHTML).join('');
  rail.scrollLeft=left;
  const count=document.querySelector(`[data-rail-count="${group}"]`);
  if(count)count.textContent=`(${products.length})`;
 });
}
function renderCards(){
 if(!IS_CATALOG_PAGE){renderHomeRails();return;}
 const items=filtered();$('resultsCount').textContent=`${items.length} ${items.length===1?'modelo encontrado':'modelos encontrados'}`;
 $('productRail').innerHTML=items.length?items.map(cardHTML).join(''):(category==='Favoritos'&&!search?'<div class="empty-products">Ainda não tem favoritos por aqui. Toque no coração das peças que você amou!</div>':'<div class="empty-products">Nenhum modelo corresponde à sua busca. Experimente outra palavra.</div>');
 $('productRail').scrollLeft=0;
}
// As fotos, corações e detalhes funcionam em qualquer carrossel, inclusive na página inicial.
document.addEventListener('click',(ev)=>{
 const rail=ev.target.closest('.rail');if(!rail)return;
 const fav=ev.target.closest('[data-favorite]');if(fav){toggleFavorite(fav.dataset.favorite);return;}
 const step=ev.target.closest('[data-photo-step]');
 if(step){
  const p=getProduct(step.dataset.cardId);if(!p)return;
  cardPhoto[p.id]=((cardPhoto[p.id]||0)+Number(step.dataset.photoStep)+p.images.length)%p.images.length;
  const card=step.closest('.product-card');const image=card.querySelector('.photo-box img');
  image.src=img(p.images[cardPhoto[p.id]]);image.alt=`${p.name} — imagem ${cardPhoto[p.id]+1} de ${p.images.length}`;
  const counter=card.querySelector('.photo-count');if(counter)counter.textContent=`${cardPhoto[p.id]+1}/${p.images.length}`;
  return;
 }
 const open=ev.target.closest('[data-open-product]');if(open){openProduct(open.dataset.openProduct);return;}
 const photo=ev.target.closest('.photo-box');if(photo){const card=photo.closest('[data-card]');openProduct(card.dataset.card);}
});
$('filters')?.addEventListener('click',(ev)=>{const b=ev.target.closest('[data-filter]');if(b)selectCategory(b.dataset.filter)});
$('search')?.addEventListener('input',(ev)=>{search=ev.target.value.toLocaleLowerCase('pt-BR').trim();renderCards()});
function selectCategory(next){
 if(next==='Favoritos'){window.location.href='favoritos.html';return;}
 if(!IS_COLLECTIONS_PAGE){window.location.href=`colecoes.html#${CATEGORY_SLUGS[next]||'biquinis'}`;return;}
 category=next;search='';$('search').value='';renderFilters();renderCards();
 const slug=CATEGORY_SLUGS[next]||'biquinis';
 if(window.location.hash!==`#${slug}`)history.replaceState(null,'',`#${slug}`);
 $('colecao').scrollIntoView({behavior:'smooth',block:'start'});
}
document.querySelectorAll('[data-select-category]').forEach(b=>b.addEventListener('click',()=>selectCategory(b.dataset.selectCategory)));
function scrollRail(rail,direction){
 if(!rail)return;const card=rail.querySelector('.product-card');
 rail.scrollBy({left:direction*(card?card.getBoundingClientRect().width+18:360),behavior:'smooth'});
}
// Os totais das abas vêm do catálogo. Assim, novos modelos atualizam a contagem automaticamente.
function refreshHomeCounts(){
 document.querySelectorAll('[data-home-tab]').forEach(button=>{
  const count=PRODUCTS.filter(product=>categoryMatches(product,button.dataset.homeTab)).length;
  const target=button.querySelector('span');
  if(target)target.textContent=`(${count})`;
 });
}
refreshHomeCounts();
// Página inicial: somente uma das 3 seleções é exibida por vez.
function selectHomeTab(group){
 document.querySelectorAll('[data-home-tab]').forEach(button=>{
  const active=button.dataset.homeTab===group;
  button.classList.toggle('active',active);
  button.setAttribute('aria-selected',String(active));
  button.setAttribute('tabindex',active?'0':'-1');
 });
 document.querySelectorAll('.home-rail-section').forEach(section=>{
  const rail=section.querySelector('[data-home-rail]');
  section.hidden=!(rail&&rail.dataset.homeRail===group);
 });
}
document.querySelectorAll('[data-home-tab]').forEach(button=>button.addEventListener('click',()=>selectHomeTab(button.dataset.homeTab)));
// Atalho visual Lançamentos na seção 'Escolha o seu estilo'.
document.querySelectorAll('[data-home-jump]').forEach(button=>button.addEventListener('click',()=>{selectHomeTab(button.dataset.homeJump);document.getElementById('colecao')?.scrollIntoView({behavior:'smooth',block:'start'});}));
document.querySelector('.home-filter-tabs')?.addEventListener('keydown',(event)=>{
 if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
 const buttons=[...document.querySelectorAll('[data-home-tab]')];
 const current=buttons.findIndex(b=>b.getAttribute('aria-selected')==='true');
 const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(current+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
 event.preventDefault();selectHomeTab(buttons[next].dataset.homeTab);buttons[next].focus();
});
$('railPrev')?.addEventListener('click',()=>scrollRail($('productRail'),-1));
$('railNext')?.addEventListener('click',()=>scrollRail($('productRail'),1));
document.querySelectorAll('[data-rail-control]').forEach(btn=>{
 btn.addEventListener('click',()=>{const rail=Array.from(document.querySelectorAll('[data-home-rail]')).find(el=>el.dataset.homeRail===btn.dataset.railControl);scrollRail(rail,Number(btn.dataset.direction))});
});
function firstColorPhoto(p,index){if(Array.isArray(p.colorPhotoIndices))return p.colorPhotoIndices[index]??0;return p.colors.length===p.images.length?index:Math.min(index,p.images.length-1);}
function openProduct(id){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;openedProduct=p;detailColor=0;detailPhoto=0;detailSize=p.sizes[0]||'Consultar tamanho';detailQty=1;renderModal();$('productModal').classList.add('open');$('productModal').setAttribute('aria-hidden','false');$('productModal').scrollTop=0;updateOverlay();}
function renderModal(){const p=openedProduct;if(!p)return;
  $('modalContent').innerHTML=`<div class="detail-left"><div class="detail-photo"><img src="${img(p.images[detailPhoto])}" alt="${p.name} — foto ${detailPhoto+1}"></div><div class="detail-gallery">${p.images.map((f,i)=>`<button type="button" data-detail-photo="${i}" class="${i===detailPhoto?'active':''}" aria-label="Mostrar foto ${i+1}"><img src="${img(f)}" alt="Miniatura ${i+1}"></button>`).join('')}</div></div><div class="detail-right"><span class="eyebrow">${p.order?'PRODUTO SOB ENCOMENDA':p.category.toUpperCase()}</span><h2>${p.name}</h2><div class="detail-price">${money(p.price)}</div><p class="detail-desc">${p.desc}</p><div class="option-label">Cor / estampa: <span id="colorLabel">${p.colors[detailColor]}</span></div><div class="option-buttons" id="colorButtons">${p.colors.map((c,i)=>`<button type="button" data-select-color="${i}" class="${i===detailColor?'selected':''}" aria-pressed="${i===detailColor}">${c}</button>`).join('')}</div><div class="option-label">${p.sizes.length?'Selecione o tamanho':'Tamanhos disponíveis'}</div><div class="option-buttons" id="sizeButtons">${p.sizes.length?p.sizes.map(s=>`<button type="button" data-select-size="${s}" class="${s===detailSize?'selected':''}" aria-pressed="${s===detailSize}">${s}</button>`).join(''):'<span>Consulte os tamanhos com a equipe</span>'}</div><div class="details-qty"><span>Quantidade</span><button type="button" class="qty-button" id="detailMinus" aria-label="Diminuir quantidade">−</button><strong id="detailQty">${detailQty}</strong><button type="button" class="qty-button" id="detailPlus" aria-label="Aumentar quantidade">+</button></div><button type="button" class="pill-button dark-button detail-add" id="addToBag">ADICIONAR À SACOLA ↗</button><p class="detail-note">${p.order?'Este modelo é vendido sob encomenda. Prazo e disponibilidade serão combinados com a loja.':'Consulte com a gente a disponibilidade da cor e do tamanho que você amou.'}</p></div>`;
  $('modalContent').querySelectorAll('[data-detail-photo]').forEach(b=>b.addEventListener('click',()=>{detailPhoto=Number(b.dataset.detailPhoto);renderModal()}));
  $('modalContent').querySelectorAll('[data-select-color]').forEach(b=>b.addEventListener('click',()=>{detailColor=Number(b.dataset.selectColor);detailPhoto=firstColorPhoto(p,detailColor);renderModal()}));
  $('modalContent').querySelectorAll('[data-select-size]').forEach(b=>b.addEventListener('click',()=>{detailSize=b.dataset.selectSize;renderModal()}));
  $('detailMinus').addEventListener('click',()=>{detailQty=Math.max(1,detailQty-1);$('detailQty').textContent=detailQty});
  $('detailPlus').addEventListener('click',()=>{detailQty=Math.min(99,detailQty+1);$('detailQty').textContent=detailQty});
  $('addToBag').addEventListener('click',addSelected);
}
function closeProduct(){openedProduct=null;$('productModal').classList.remove('open');$('productModal').setAttribute('aria-hidden','true');updateOverlay()}
function addSelected(){const p=openedProduct;if(!p)return;const color=p.colors[detailColor],size=detailSize;const key=p.id+'|'+color+'|'+size;const existing=bag.find(i=>i.key===key);if(existing)existing.qty+=detailQty;else bag.push({key,id:p.id,color,size,qty:detailQty});persist();renderBag();closeProduct();openCart();toast(`${p.name} adicionado à sacola`)}
$('closeProduct').addEventListener('click',closeProduct);
function openCart(){closeProduct();$('cartDrawer').classList.add('open');$('cartDrawer').setAttribute('aria-hidden','false');updateOverlay()}
function closeCart(){$('cartDrawer').classList.remove('open');$('cartDrawer').setAttribute('aria-hidden','true');updateOverlay()}
$('openCart').addEventListener('click',openCart);$('closeCart').addEventListener('click',closeCart);
$('overlay').addEventListener('click',()=>{closeProduct();closeCart()});document.addEventListener('keydown',(ev)=>{if(ev.key==='Escape'){closeProduct();closeCart()}});
function getProduct(id){return PRODUCTS.find(p=>p.id===id)}
function renderBag(){bag=bag.filter(x=>getProduct(x.id)&&Number(x.qty)>0);const count=bag.reduce((s,x)=>s+x.qty,0);$('cartCount').textContent=count;const total=bag.reduce((s,x)=>s+getProduct(x.id).price*x.qty,0);$('cartTotal').textContent=money(total);
  $('cartItems').innerHTML=bag.length?bag.map((x,i)=>{const p=getProduct(x.id);return `<div class="cart-item"><img src="${img(p.images[firstColorPhoto(p,Math.max(0,p.colors.indexOf(x.color)))])}" alt="${p.name}"><div><h3>${p.name}</h3><p>Cor: ${x.color}</p><p>Tamanho: ${x.size}</p><strong>${money(p.price*x.qty)}</strong><div class="item-controls"><button type="button" data-cart-minus="${i}" aria-label="Reduzir quantidade">−</button><span>${x.qty}</span><button type="button" data-cart-plus="${i}" aria-label="Aumentar quantidade">+</button><button class="remove" type="button" data-cart-remove="${i}">Remover</button></div></div></div>`}).join(''):'<div class="cart-empty"><p>Seu próximo look favorito está te esperando!</p><p>Dê uma olhadinha na coleção e escolha o seu.</p></div>';
}
$('cartItems').addEventListener('click',(ev)=>{const target=ev.target.closest('[data-cart-minus],[data-cart-plus],[data-cart-remove]');if(!target)return;let index=Number(target.dataset.cartMinus??target.dataset.cartPlus??target.dataset.cartRemove);if(target.hasAttribute('data-cart-remove'))bag.splice(index,1);else if(target.hasAttribute('data-cart-plus'))bag[index].qty++;else{bag[index].qty--;if(bag[index].qty<=0)bag.splice(index,1)}persist();renderBag()});
// Consulta gratuita por CEP. A API ViaCEP preenche logradouro, bairro, cidade e UF.
// O cliente confirma os dados e acrescenta número e complemento. Nenhum dado é salvo localmente.
const deliveryInputs = ['customerName','deliveryCep','deliveryStreet','deliveryNumber','deliveryComplement','deliveryDistrict','deliveryCity','deliveryState'];
const cepDigits = value => String(value||'').replace(/\D/g,'');
let cepRequestId = 0;
let lastCepLookedUp = '';
function setCepStatus(message,state='info') { $('cepStatus').textContent=message; $('cepStatus').dataset.state=state; }
function activeDelivery(){return document.querySelector('input[name="deliveryType"]:checked')?.value === 'entrega';}
function toggleAddressFields(){
 const delivery=activeDelivery(); $('addressFields').hidden=!delivery;
 deliveryInputs.forEach(id=>{const input=$(id);if(input)input.required=delivery&&!['deliveryComplement'].includes(id)});
 $('checkoutError').textContent='';
}
document.querySelectorAll('input[name="deliveryType"]').forEach(input=>input.addEventListener('change',toggleAddressFields));
$('deliveryCep').addEventListener('input',(ev)=>{
 const d=cepDigits(ev.target.value).slice(0,8);ev.target.value=d.length>5?d.slice(0,5)+'-'+d.slice(5):d;
 lastCepLookedUp='';
 setCepStatus(d.length===8?'Clique em Buscar CEP para preencher o endereço.':'Digite seu CEP para preencher o endereço.');
});
$('deliveryCep').addEventListener('blur',()=>{if(cepDigits($('deliveryCep').value).length===8&&lastCepLookedUp!==cepDigits($('deliveryCep').value))lookupAddress();});
$('lookupCep').addEventListener('click',lookupAddress);
async function lookupAddress(){
 const cep=cepDigits($('deliveryCep').value);
 if(cep.length!==8){setCepStatus('Informe um CEP válido com 8 números.','error');$('deliveryCep').focus();return false;}
 const request=++cepRequestId;
 $('lookupCep').disabled=true;
 setCepStatus('Consultando CEP…');
 try{
  const response=await fetch(`https://viacep.com.br/ws/${cep}/json/`,{headers:{'Accept':'application/json'}});
  if(!response.ok)throw Error('Serviço indisponível');
  const address=await response.json();
  if(request!==cepRequestId||cepDigits($('deliveryCep').value)!==cep)return false;
  if(address.erro){lastCepLookedUp='';setCepStatus('CEP não encontrado. Confira ou preencha o endereço manualmente.','error');return false;}
  $('deliveryStreet').value=address.logradouro||'';
  $('deliveryDistrict').value=address.bairro||'';
  $('deliveryCity').value=address.localidade||'';
  $('deliveryState').value=address.uf||'';
  lastCepLookedUp=cep;
  setCepStatus('Endereço encontrado. Confira os dados e informe o número.','success');
  if(!$('deliveryStreet').value){$('deliveryStreet').focus();}
  else if(!$('deliveryNumber').value){$('deliveryNumber').focus();}
  return true;
 }catch(error){
  if(request===cepRequestId)setCepStatus('Não foi possível consultar agora. Preencha os dados manualmente.','error');
  return false;
 }finally{if(request===cepRequestId)$('lookupCep').disabled=false;}
}
function checkoutError(message,field){
 $('checkoutError').textContent=message;
 if(field){field.setAttribute('aria-invalid','true');field.focus();}
 return false;
}
function deliveryDetails(){
 if(!activeDelivery())return {label:'A combinar com a loja',address:''};
 const data={
  name:$('customerName').value.trim(), cep:cepDigits($('deliveryCep').value),
  street:$('deliveryStreet').value.trim(),number:$('deliveryNumber').value.trim(),
  complement:$('deliveryComplement').value.trim(),district:$('deliveryDistrict').value.trim(),
  city:$('deliveryCity').value.trim(),uf:$('deliveryState').value.trim().toUpperCase()
 };
 const checks=[['customerName',data.name,'Informe o nome de quem receberá o pedido.'],['deliveryCep',data.cep.length===8,'Informe um CEP com 8 números.'],['deliveryStreet',data.street,'Informe a rua ou avenida.'],['deliveryNumber',data.number,'Informe o número do endereço (ou S/N).'],['deliveryDistrict',data.district,'Informe o bairro.'],['deliveryCity',data.city,'Informe a cidade.'],['deliveryState',/^[A-Z]{2}$/.test(data.uf),'Informe a UF com duas letras.']];
 for(const [id,ok,error] of checks){if(!ok){checkoutError(error,$(id));return null;}}
 return {label:'Entrega no endereço',address:`Nome: ${data.name}\nCEP: ${data.cep.slice(0,5)}-${data.cep.slice(5)}\nEndereço: ${data.street}, ${data.number}${data.complement?', '+data.complement:''}\nBairro: ${data.district}\nCidade/UF: ${data.city} - ${data.uf}`};
}
deliveryInputs.forEach(id=>$(id).addEventListener('input',ev=>{ev.target.removeAttribute('aria-invalid');$('checkoutError').textContent='';}));
function orderMessage(address){
 const lines=bag.map(x=>{
  const p=getProduct(x.id);
  return `• ${p.name} | ${x.color} | ${x.size} | ${x.qty} un. | ${money(p.price*x.qty)}${p.order?' (sob encomenda)':''}`;
 });
 const total=bag.reduce((s,x)=>s+getProduct(x.id).price*x.qty,0);
 const payment=document.querySelector('input[name="paymentMethod"]:checked')?.value||'A combinar';
 return `*LC BEACHWEAR | NOVO PEDIDO* 🛍️\n\nOlá! Gostaria de finalizar meu pedido.\n\n*Resumo do pedido:*\n${lines.join('\n')}\n\n*Total dos produtos: ${money(total)}*\n\n*Entrega:* ${address.label}${address.address?'\n'+address.address:''}\n\n*Pagamento preferido:* ${payment}\n\nGostaria de confirmar disponibilidade, frete e pagamento. Obrigada!`;
}
$('checkout').addEventListener('click',()=>{
 if(!bag.length){toast('Selecione um produto antes de finalizar.');return;}
 if(!/^\d{12,13}$/.test(WHATSAPP_LOJA)){toast('WhatsApp da loja não configurado.');return;}
 const address=deliveryDetails();if(!address)return;
 const message=orderMessage(address);
 window.open(`https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
});
toggleAddressFields();
if(IS_COLLECTIONS_PAGE){
 const slug=window.location.hash.replace(/^#/, '');
 if(slug==='favoritos')window.location.replace('favoritos.html');
 if(SLUG_CATEGORIES[slug])category=SLUG_CATEGORIES[slug];
}
renderFilters();renderCards();renderBag();updateFavoriteCount();
if(!IS_COLLECTIONS_PAGE)selectHomeTab('Todos');
if(IS_COLLECTIONS_PAGE&&window.location.hash==='#buscar')setTimeout(()=>$('search')?.focus(),150);
window.addEventListener('hashchange',()=>{if(!IS_COLLECTIONS_PAGE)return;const next=SLUG_CATEGORIES[location.hash.slice(1)];if(next&&next!==category){category=next;search='';$('search').value='';renderFilters();renderCards();}});
