const WA='https://wa.me/905364856284',$=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const P={argi:{n:'Argimax-L',price:2400,count:30,per:1},ferti:{n:'Fertivox-H',price:4500,count:90,per:3},carni:{n:'Carnivox',price:1800,count:30,per:1},bio:{n:'Biosteron-D',price:3000,count:60,per:0},mik:{n:'Argimik',price:2400,count:30,per:0}},K=Object.keys(P),
PAGE={argi:'argimax.html',ferti:'fertivox.html',carni:'carnivox.html',bio:'biosteron.html',mik:'argimik.html'};
[['argi','ferti'],['argi','carni'],['argi','bio']].forEach(([a,b],i)=>P['duo'+i]={n:P[a].n+' + '+P[b].n,price:P[a].price+P[b].price,img:a});
const store={get(k){try{return JSON.parse(localStorage.getItem('ht-'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('ht-'+k,JSON.stringify(v))}catch(e){}}};
let cur=store.get('cur')||'PKR',cart=(store.get('cart')||[]).filter(l=>P[l.k]&&l.qty>0),hc=0;const state={};
const off=n=>n>=5?.15:n>=2?.1:0,money=v=>cur=='PKR'?'PKR '+Math.round(v).toLocaleString('en-US'):'US$'+(v/280).toFixed(2),price=(k,n)=>Math.round(P[k].price*n*(1-(P[k].img?.1:off(n))));
const both=()=>cart.some(l=>l.k=='mik')&&cart.some(l=>l.k=='argi'||P[l.k].img=='argi');
const DUP='<p class="alert">Argimik and Argimax-L contain the same two ingredients. Taking both doubles the dose.</p>';
function draw(){$$('.buy').forEach(b=>{const k=b.dataset.k,s=state[k]??={qty:1},t=price(k,s.qty),p=P[k];
$('[data-out=total]',b).textContent=money(t);$('[data-out=unit]',b).textContent=p.per?money(t/(p.count/p.per*s.qty))+' a day':money(t/s.qty)+' a bottle';$('[data-out=qty]',b).textContent=s.qty;$$('input',b).forEach(i=>i.checked=+i.value==s.qty)});
$$('[data-price]').forEach(e=>{const[k,n]=e.dataset.price.split(':'),full=P[k].price*n,t=price(k,+n);e.innerHTML=(t<full?'<s>'+money(full)+'</s> ':'')+'<b>'+money(t)+'</b>'});
$$('[data-cur]').forEach(b=>b.classList.toggle('on',b.dataset.cur==cur));$('#badge').textContent=cart.reduce((a,l)=>a+l.qty,0);
let sub=0,full=0;const rows=cart.map((l,i)=>{const t=price(l.k,l.qty);sub+=t;full+=P[l.k].price*l.qty;return `<div class="line"><img src="${IMG[P[l.k].img||l.k]}" alt=""><div><b>${P[l.k].n}</b><small>${l.qty} × ${P[l.k].img?'bundle':'bottle'}</small><button data-line="${i}" data-d="-1">−</button> ${l.qty} <button data-line="${i}" data-d="1">+</button></div><span>${money(t)}</span></div>`}).join('');
$('#lines').innerHTML=cart.length?rows+(both()?DUP:'')+`<div class="sum"><span>You save</span><span>${money(full-sub)}</span></div><div class="sum"><b>Total</b><b>${money(sub)}</b></div><a class="cta" href="checkout.html">Checkout</a>`:'<p>Your cart is empty.</p><a class="cta" href="index.html#select">Choose a product</a>';
store.set('cart',cart);store.set('cur',cur);document.dispatchEvent(new Event('cartchange'))}
function add(k,n){const l=cart.find(x=>x.k==k);l?l.qty+=n:cart.push({k,qty:n});draw();$$('dialog[open]').forEach(d=>d.close());$('#cart').showModal()}
function hero(i){hc=(i+5)%5;$$('#hring figure').forEach(f=>f.className='p'+((f.dataset.i-hc+5)%5));const k=K[hc],a=$('#hname');a.textContent=P[k].n+' →';a.href=PAGE[k]}
function openPost(slug){const p=POSTS.find(p=>p.slug==slug);if(!p)return;$$('dialog[open]').forEach(d=>d.close());
$('#postBody').innerHTML=`<h2>${p.title}</h2><small>${p.date}</small>${p.body.map(t=>`<p>${t}</p>`).join('')}${p.sources.map(s=>`<p><a class="ghost" target="_blank" rel="noopener" href="${s[1]}">Source: ${s[0]}</a></p>`).join('')}`;$('#post').showModal();$('#post').scrollTop=0}
const postBtn=p=>`<button class="post" data-post="${p.slug}"><b>${p.title}</b><br>${p.summary}</button>`;
$$('[data-img]').forEach(i=>i.src=IMG[i.dataset.img]);$$('[data-logo]').forEach(i=>i.src=LOGO);
$('#mposts').innerHTML=POSTS.map(p=>`<button data-post="${p.slug}">${p.title}</button>`).join('');
$$('[data-posts]').forEach(e=>{const k=e.dataset.posts;e.innerHTML=POSTS.filter(p=>k=='all'||p.product==k||(k=='mik'&&p.product=='argi')).map(postBtn).join('')||'No articles yet.'});
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}));
document.addEventListener('click',e=>{const t=e.target.closest('button,a,figure');if(!t)return;const d=t.dataset;
if(d.post){e.preventDefault();openPost(d.post);return}
if(t.tagName=='A'&&t.closest('dialog'))t.closest('dialog').close();
if(d.cur){cur=d.cur;draw()}if(d.q){const s=state[t.closest('.buy').dataset.k];s.qty=Math.max(1,Math.min(9,s.qty+ +d.q));draw()}
if(d.add)add(d.add,state[d.add]?.qty||1);if(d.bundle){const[k,n]=d.bundle.split(':');add(k,+n)}
if(d.tab!==undefined){const g=t.parentNode,open=t.getAttribute('aria-expanded')!='true';$$('button',g).forEach(b=>b.setAttribute('aria-expanded',b==t&&open));$$('.panel',g).forEach((p,i)=>p.hidden=!(open&&i==d.tab))}
if(d.hero)hero(hc+ +d.hero);if(t.tagName=='FIGURE'){+d.i==hc?location.href=PAGE[K[hc]]:hero(+d.i)}
if(d.line){const l=cart[d.line];l.qty+=+d.d;if(l.qty<1)cart.splice(d.line,1);draw()}
if(t.id=='cartBtn')$('#cart').showModal();if(t.id=='menuBtn')$('#menu').showModal();
if('coa'in d){$('#coa').showModal()}if(t.closest('#toast'))$('#toast').remove()});
document.addEventListener('change',e=>{const b=e.target.closest('.buy');if(b){state[b.dataset.k].qty=+e.target.value;draw()}});
if($('#lot'))$('#lot').onsubmit=e=>{e.preventDefault();const v=$('#lotIn').value.trim().toUpperCase(),k=K.find(k=>v=='SAMPLE-'+k.toUpperCase()+'-2601');$('#lotOut').textContent=k?P[k].n+': sample record found. Certificate of analysis not yet attached.':'No record found. Check the number on your bottle.'};
if($('#hring')){const el=$('#hring');let x=null,sw=0;el.onpointerdown=e=>x=e.clientX;el.onpointerup=e=>{if(x!==null&&Math.abs(e.clientX-x)>35){hero(hc+(e.clientX<x?1:-1));sw=Date.now()}x=null};el.addEventListener('click',e=>{if(Date.now()-sw<300)e.stopPropagation()},true);hero(0)}
draw();setTimeout(()=>$('#toast')?.remove(),3500);
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}));$$('.lane,.tile,.findbox,.bgrid article,.copy').forEach(e=>{e.classList.add('rv');io.observe(e)});
