const nav=document.querySelector('nav');
const toggle=document.querySelector('.toggle');
function menu(open){
 nav.classList.toggle('open',open);
 toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?'Stäng navigering':'Öppna navigering');
}
toggle.addEventListener('click',()=>menu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}});
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))menu(false)});
const info={
 plats:['Hitta oss','Snart öppnar vi luckan! Här hittar du plats, datum och öppettider så fort vi har spikat vårt första stopp.','Håll utkik efter den gröna vagnen!'],
 durum:['Çiğ köfte dürüm','Kryddig çiğ köfte rullad i tunt bröd med sallad, tomat, rödlök och örter. Lite pressad citron på slutet ger rullen en frisk smak.'],
 tallrik:['Çiğ köfte tallrik','Små bitar av kryddad bulgur på en bädd av sallad. Lägg en bit i ett salladsblad, toppa med persilja och pressa över citron.'],
 ayran:['Ayran','En kall, lätt salt dryck på yoghurt och vatten. Den milda smaken passar fint till kryddorna i vår çiğ köfte.']
};
const dialog=document.querySelector('dialog');
document.querySelectorAll('[data-show]').forEach(btn=>btn.addEventListener('click',()=>{
 const [title,copy,extra]=info[btn.dataset.show];
 const pic=btn.querySelector('.food')||document.querySelector('.story img');
 document.querySelector('#detail-image').replaceChildren(pic.cloneNode(true));
 document.querySelector('#heading').textContent=title;
 document.querySelector('#copy').textContent=copy;
 document.querySelector('#extra').textContent=extra||'Fråga oss i vagnen om ingredienser och allergener innan du beställer.';
 dialog.showModal();
 dialog.scrollTop=0;
}));
dialog.addEventListener('click',e=>{
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
