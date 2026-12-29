(()=>{
 const $=id=>document.getElementById(id),form=$('estimate-form'),status=$('copy-status'),send=$('send-brief'),msg=$('estimate-message');
 const rub=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(n);
 let catalog={card:['Сайт-визитка',4899],landing:['Индивидуальный лендинг',12000],multi:['Многостраничный сайт',15000],support:['Поддержка и доработки',null]};
 function calc(){
  const data=new FormData(form),key=data.get('kind'),[label,base]=catalog[key],extras=data.getAll('extra');
  $('estimate-total').textContent=base?'от '+rub(base)+' ₽':'По согласованию';
  $('estimate-advance').textContent='Предоплата 35–40%'+(base?' · '+rub(base*35/100)+'–'+rub(base*40/100)+' ₽ при базовой цене':' от согласованной цены');
  $('estimate-note').textContent=key==='landing'?'Включены домен, хостинг и согласованные дополнительные требования.':key==='support'?'Сначала обсудим объём работ.':'Домен, хостинг и дополнительные работы оплачиваются отдельно.';
  const text=[label,extras.length?'Дополнительно — '+extras.join(', '):'',$('estimate-notes').value.trim()].filter(Boolean).join('\n');
  msg.value=text;
  return {service:key,text}
 }
 form.addEventListener('input',()=>{calc();status.textContent=''});
 form.onsubmit=e=>e.preventDefault();
 $('copy-brief').onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);status.textContent='Описание скопировано'}catch{msg.select();status.textContent='Скопируйте выделенный текст'}};
 send.onclick=async()=>{
  const body=calc();
  try{body.source=sessionStorage.getItem('timur_src')||''}catch{}
  send.disabled=true;status.textContent='Готовлю черновик…';
  try{
   const r=await fetch('https://timur-portfolio.duckdns.org/bridge/brief',{credentials:'omit',method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(12000)});
   if(!r.ok)throw Error();
   const {code}=await r.json();
   if(!/^[A-Za-z0-9_-]{32}$/.test(code))throw Error();
   const link=document.createElement('a');
   link.textContent='Открыть черновик в боте ↗';link.href='https://t.me/Timyr_Portfolio_bot?start=web17_'+code;
   link.rel='noreferrer';status.replaceChildren(link);location.assign(link.href);
  }catch{status.textContent='Не удалось создать черновик. Повторите попытку или скопируйте описание и напишите Тимуру.'}
  finally{send.disabled=false}
 };
 calc();
 fetch('https://timur-portfolio.duckdns.org/bridge/catalog',{credentials:'omit'}).then(r=>r.json()).then(data=>{for(const s of data.services)if(Object.hasOwn(catalog,s.key))catalog[s.key]=[s.title,s.base_price];calc()}).catch(()=>{});
})();
