{
const svcIcon=p=>`<div class="mi"><svg viewBox="0 0 26 26" aria-hidden="true">${p}</svg></div>`;
const S='stroke="#0f766e" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const svcs=[
 ['Supply chain strategy and transformation','Work out where performance is lost, what matters most, and how to improve without an unrealistic programme.',['Supply chain review and diagnosis','Process and operating-model design','Roadmaps, KPIs and governance'],`<path d="M4 20 L10 13 L14 16 L22 6" ${S}/><path d="M17 6h5v5" ${S}/>`],
 ['S&OP and integrated business planning','Help commercial, operations and finance teams make one set of decisions from one agreed view of demand and supply.',['S&OP and IBP meeting design','Demand, supply and capacity planning','Scenarios and executive decisions'],`<circle cx="13" cy="13" r="8.5" ${S}/><path d="M13 4.5V13l6 4" ${S}/>`],
 ['Demand planning and inventory optimization','Improve availability without simply adding stock, at item and location level where the real trade-offs sit.',['Forecasting and segmentation','Safety stock and replenishment rules','Excess, obsolete and multi-location stock'],`<path d="M4 18 C8 18 9 9 13 9 S18 16 22 16" ${S}/><path d="M4 22h18" ${S}/>`,true],
 ['Procurement and supplier performance','Clearer buying decisions, visible supplier performance, and controls that don\'t slow the business down.',['Spend and category analysis','Supplier measures and reviews','Source-to-pay process and controls'],`<rect x="5" y="7" width="16" height="14" rx="2.5" ${S}/><path d="M9 7V5.5h8V7M9 13h8M9 17h5" ${S}/>`],
 ['Logistics, warehousing and asset flows','Follow the material from source to destination and fix the hand-offs, delays and blind spots on the way.',['Warehouse and network review','Freight and 3PL performance','Project, production and return flows'],`<path d="M3 17V9h11v8M14 12h5l3 3v2" ${S}/><circle cx="8" cy="19" r="2" ${S}/><circle cx="18" cy="19" r="2" ${S}/>`],
 ['ERP, analytics, AI and optimization','Get more from SAP, Dynamics 365 and your operational data. Technology should make the decision clearer.',['ERP process and solution review','BI, process mining and useful dashboards','Simulation, optimization and Stockastix software'],`<rect x="4" y="5" width="18" height="12" rx="2" ${S}/><path d="M9 21h8M13 17v4M8 13l3-3 2 2 4-4" ${S}/>`]
];
document.getElementById('svcs').innerHTML=svcs.map(([h,p,b,ic,stx])=>`<article class="svc">${svcIcon(ic)}<h3>${h}</h3><p>${p}</p><ul class="ticks sm">${b.map(x=>`<li><span>${x}</span></li>`).join('')}</ul>${stx?`<div class="stx"><span class="stxm"></span><span>Also available as software: <a href="https://stockastix.io/">Stockastix ↗</a></span></div>`:''}</article>`).join('');

const inds=[
 ['Oil and gas','Critical spares, MRO, project stock and procurement controls.',`<path d="M13 4c3 4.5 6 8 6 11.5a6 6 0 0 1-12 0C7 12 10 8.5 13 4z" ${S}/>`],
 ['Marine and shipping','Fleet support, freight, terminals, warehousing and visibility.',`<path d="M4 16h18l-3 5H7zM8 16V9h7l3 7M11 9V5" ${S}/>`],
 ['Manufacturing','Materials, production, capacity, subcontracting and inventory control.',`<circle cx="13" cy="13" r="3.5" ${S}/><path d="M13 3.5v3M13 19.5v3M3.5 13h3M19.5 13h3M6.3 6.3l2.1 2.1M17.6 17.6l2.1 2.1M6.3 19.7l2.1-2.1M17.6 8.4l2.1-2.1" ${S}/>`],
 ['Automotive','Vehicle supply, dealer stock, model lifecycle, margins and aftersales parts.',`<path d="M4 16l2-6h14l2 6v4H4z" ${S}/><circle cx="8.5" cy="16.5" r="1.5" fill="#0f766e"/><circle cx="17.5" cy="16.5" r="1.5" fill="#0f766e"/>`],
 ['Retail and distribution','Forecasting, assortment and replenishment across stores, warehouses and channels.',`<path d="M4 9h18l-2 12H6zM9 9V7a4 4 0 0 1 8 0v2" ${S}/>`],
 ['Engineering and projects','Project buying, WBS stock, contractor flows and project close-out.',`<path d="M5 21V8l8-4 8 4v13M5 13h16M10 21v-5h6v5" ${S}/>`],
 ['Professional services','Capacity, workflow, project economics and management reporting.',`<rect x="4" y="8" width="18" height="13" rx="2.5" ${S}/><path d="M10 8V6h6v2M4 13h18" ${S}/>`]
];
document.getElementById('inds').innerHTML=inds.map(([h,p,ic])=>`<article class="ind">${svcIcon(ic)}<h3>${h}</h3><p>${p}</p></article>`).join('')+`<article class="ind stx"><div class="mi" style="background:#fff"><span class="stxm"></span></div><h3>Parts and stock-heavy businesses</h3><p>Thousands of items to keep on the shelf? See <a href="https://stockastix.io/">Stockastix ↗</a></p></article>`;

document.querySelectorAll('.stxm').forEach(e=>e.innerHTML=OC.stxMark(26));
document.querySelectorAll('.stxl').forEach(e=>e.innerHTML=OC.stxLockup(false,170));

document.querySelectorAll('.lockup').forEach(e=>e.innerHTML=OC.lockup('A',false,+e.dataset.w));

const menu=document.getElementById('menu'),drawer=document.getElementById('drawer');
menu.addEventListener('click',()=>{const o=drawer.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
drawer.addEventListener('click',e=>{if(e.target.closest('a')){drawer.classList.remove('open');menu.setAttribute('aria-expanded',false)}});

const form=document.getElementById('form'),note=document.getElementById('formnote');
const TO=['info','optichainsconsulting.com'].join('@');
const FORMSPREE='https://formspree.io/f/xpqoqpbq';
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const f=form.elements,v=n=>(f[n].value||'').trim();
  if(!v('name')||!v('email')||!f['email'].checkValidity()){note.className='full';note.textContent='Please add your name and a valid work email.';(v('name')?f['email']:f['name']).focus();return}
  const lbl={consulting:'Consulting',stockastix:'Stockastix software',both:'Both'}[v('int')]||v('int');
  const data={_subject:'OptiChains website enquiry from '+(v('company')||v('name')),site:'optichainsconsulting.com',name:v('name'),email:v('email'),company:v('company')||'-',interested_in:lbl,message:v('msg')||'-',_gotcha:v('_gotcha')};
  const btn=form.querySelector('button[type=submit]');btn.disabled=true;note.className='full';note.textContent='Sending...';
  try{
    const r=await fetch(FORMSPREE,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
    if(!r.ok)throw new Error(r.status);
    form.reset();note.className='full ok';note.textContent='Thank you. We have your enquiry and will be in touch soon.';
  }catch(err){
    const body=['Name: '+data.name,'Work email: '+data.email,'Company: '+data.company,'Interested in: '+lbl,'','What is happening:',data.message].join('\n');
    note.className='full';note.textContent='We could not send the form just now, so your email app should open with the enquiry ready. If it does not, write to '+TO+'.';
    location.href='mailto:'+TO+'?subject='+encodeURIComponent(data._subject)+'&body='+encodeURIComponent(body);
  }finally{btn.disabled=false}
});
}
