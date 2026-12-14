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
const dialog=document.querySelector('#details');
document.querySelectorAll('[data-show="plats"]').forEach(btn=>btn.addEventListener('click',()=>{
 dialog.showModal();
 dialog.scrollTop=0;
}));
dialog.addEventListener('click',e=>{
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
