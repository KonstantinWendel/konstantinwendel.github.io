/* shared helpers for tool pages */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dfmt=k=>{const[y,m,d]=k.split('-');return d+'.'+m+'.'};
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1900)}
async function copyText(s){try{await navigator.clipboard.writeText(s);toast('Kopiert')}catch(e){const a=document.createElement('textarea');a.value=s;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('Kopiert')}catch(_){toast('Kopieren nicht möglich')}a.remove()}}
/* tabs: buttons with data-t inside .tabs; calls views[t]() */
function makeTabs(views,first){const bs=$$('.tabs [data-t]');const show=t=>{bs.forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));views[t]();try{history.replaceState(null,'','#'+t)}catch(e){}};bs.forEach(b=>b.onclick=()=>show(b.dataset.t));const h=location.hash.slice(1);show(views[h]?h:first);return show}
