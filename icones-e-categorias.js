/* Ações do cabeçalho nas páginas Inicial e Coleções. */
(()=>{
 'use strict';
 const isCollections=document.body.dataset.page==='colecoes';
 const isFavorites=document.body.dataset.page==='favoritos';
 const searchButton=document.getElementById('headerSearch');
 const favoritesButton=document.getElementById('headerFavorites');
 const searchField=document.getElementById('search');
 searchButton?.addEventListener('click',()=>{
   if(!isCollections&&!isFavorites){window.location.href='colecoes.html#buscar';return;}
   document.getElementById('colecao')?.scrollIntoView({behavior:'smooth',block:'start'});
   window.setTimeout(()=>searchField?.focus({preventScroll:true}),250);
 });
 favoritesButton?.addEventListener('click',()=>{
   if(!isFavorites){window.location.href='favoritos.html';return;}
   document.getElementById('colecao')?.scrollIntoView({behavior:'smooth',block:'start'});
 });
 const menuButton=document.getElementById('menuBtn');
 const menu=document.getElementById('mainNav');
 document.addEventListener('click',(ev)=>{
   if(!menuButton?.contains(ev.target)&&!menu?.contains(ev.target)&&menu?.classList.contains('open')){
     menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');
   }
 });
 document.addEventListener('keydown',(ev)=>{
   if(ev.key==='Escape'&&menu?.classList.contains('open')){
     menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.focus();
   }
 });
})();
