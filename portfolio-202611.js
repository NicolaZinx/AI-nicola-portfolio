(()=>{'use strict';
const filters=[...document.querySelectorAll('[data-filter]')],cards=[...document.querySelectorAll('.work-card')],status=document.querySelector('.filter-status');
filters.forEach(button=>button.addEventListener('click',()=>{const value=button.dataset.filter;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));let visible=0;cards.forEach(card=>{card.hidden=value!=='all'&&card.dataset.category!==value;if(!card.hidden)visible++});status.textContent=`${button.textContent} · ${visible} 项作品与实践`;}));
const dialog=document.querySelector('#photo-dialog'),photo=dialog.querySelector('img'),caption=dialog.querySelector('p');let previous=null;
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{previous=button;photo.src=button.dataset.image;photo.alt=button.dataset.caption;caption.textContent=button.dataset.caption;dialog.showModal();}));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>previous?.focus());dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
})();
