const filters=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('[data-kind]')];
filters.forEach(button=>button.addEventListener('click',()=>{
 const kind=button.dataset.filter;
 filters.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
 cards.forEach(el=>el.hidden=kind!=='all'&&el.dataset.kind!==kind);
 document.querySelector('#filter-state').textContent='عدد النماذج: '+cards.filter(el=>!el.hidden).length;
}));
const form=document.querySelector('#rfq');
const result=document.querySelector('#result');
let example='';
document.querySelectorAll('[data-pick]').forEach(button=>button.addEventListener('click',()=>{
 example=button.dataset.design;
 form.elements.product.value=button.dataset.pick;
 result.hidden=true;
 document.querySelector('#quote').scrollIntoView();
 form.elements.name.focus({preventScroll:true});
}));
form.elements.product.addEventListener('change',()=>{example='';});
form.addEventListener('input',()=>{result.hidden=true;});
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.reportValidity())return;
 const d=new FormData(form);
 const labels={name:'الاسم / المكتب',project:'نوع المشروع',product:'نوع الأعمال',quantity:'الكمية',city:'المحافظة',deadline:'التسليم المطلوب',details:'المقاسات والتفاصيل'};
 const lines=['مرحبًا PRO‑ART، أود طلب عرض سعر لمشروع.'];
 Object.entries(labels).forEach(([k,label])=>{const v=String(d.get(k)||'').trim();if(v)lines.push(label+': '+v);});
 if(example)lines.push('نموذج مرجعي: '+example);
 const msg=lines.join('\n');
 document.querySelector('#message').value=msg;
 document.querySelector('#whatsapp').href='https://wa.me/201276593304?text='+encodeURIComponent(msg);
 result.hidden=false;
 document.querySelector('#message').focus();
});
document.querySelector('[data-sample]').addEventListener('click',()=>{
 example='';
 form.elements.product.value='كانفس مطبوع';
 form.elements.quantity.value='120';
 if(!form.elements.details.value.trim())form.elements.details.value='٨٠ لوحة ٤٠ × ٦٠ سم بدون فريم خارجي، و٤٠ لوحة ٦٠ × ٩٠ سم بفريم خارجي.';
 result.hidden=true;
 document.querySelector('#quote').scrollIntoView();
 form.elements.name.focus({preventScroll:true});
});
const dialog=document.querySelector('#detail-view');
const detailTitle=document.querySelector('#detail-title');
const detailFull=document.querySelector('#detail-full');
document.querySelectorAll('.detail-photo').forEach(link=>link.addEventListener('click',event=>{
 if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||typeof dialog.showModal!=='function')return;
 event.preventDefault();
 detailTitle.textContent=link.closest('figure').querySelector('figcaption').textContent;
 detailFull.alt=link.querySelector('img').alt;
 detailFull.src=link.href;
 dialog.showModal();
}));
