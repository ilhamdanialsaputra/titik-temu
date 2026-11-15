import {CONFIG as C} from './config.js';import {DATA as D} from '../data/data.js';
import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import {getAuth,signInAnonymously,onAuthStateChanged,GoogleAuthProvider,signInWithPopup} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import {getDatabase,ref,onValue,set,update,push,remove} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js';
const $=s=>document.querySelector(s),root=document.documentElement,dev=new URLSearchParams(location.search).has('dev');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null};
const app=initializeApp(C.firebase),auth=getAuth(app),db=getDatabase(app),R=p=>ref(db,'room/'+C.roomId+(p?'/'+p:''));
let S={mode:'slide',slideIndex:0,roundIndex:0,phase:'baca',pathMarker:'sejarah'},off=0,user=null,V={},L={},RES={},P={},H={};
const now=()=>Date.now()+off,route=()=>location.hash.replace(/^#\/?/,'')||'play',isGM=()=>user&&!user.isAnonymous&&C.gmEmails.includes(user.email);
const team=()=>(P[user&&user.uid]||{}).team||ls('team'),DUR={baca:20,debat:90,vote:30,hasil:40},PH=['baca','debat','vote','hasil'];
const bd=e=>dev&&e.status==='belum'?'<span class="bd rd">Belum diverifikasi</span>':'';
const left=()=>S.phaseEndsAt?Math.max(0,Math.ceil((S.phaseEndsAt-now())/1000)):(S.pausedLeft||0);
const rd=()=>D.rounds[S.roundIndex],tn=t=>t==='kiri'?'Barisan Kiri':'Barisan Kanan';
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const shuf=(a,seed)=>a.map((x,i)=>[hash(seed+i+x.id)%997,x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const cnt=(ri,t)=>{const v=Object.values(V[ri]||{}).filter(x=>x.team===t);return v.length};
const tot=t=>Object.values(P).filter(p=>p.team===t).length;
function result(ri){const r=D.rounds[ri],c={};Object.values(V[ri]||{}).filter(x=>x.team===r.aktif).forEach(x=>c[x.opt]=(c[x.opt]||0)+1);
 const m=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(k=>c[k]===m);const id=top.length===1&&m>0?top[0]:r.opsi.find(o=>o.label==='menunda').id;return r.opsi.find(o=>o.id===id)}
const path=()=>Object.values(RES).every(x=>x.label==='kanon')?'sejarah':'menyimpang';
function ending(){const a=Object.values(RES);if(a.length&&a.every(x=>x.label==='kanon'))return D.akhir.kanon;const f=l=>a.filter(x=>x.label===l).length;return f('memaksa')>f('menunda')?D.akhir.buntu:D.akhir.menunggu}
const sit=r=>S.pathMarker==='menyimpang'&&r.varian?r.varian:r.situasi;
const portrait=s=>`<span class="ph"><img src="assets/tokoh/${s.slug}.webp" width="800" height="1000" loading="lazy" alt="" onerror="this.remove()">${esc(s.nama[0])}</span>`;
const suara=r=>`<h3>Suara di sidang</h3>`+r.suara.map(k=>{const s=D.suara[k];return `<div class="card">${portrait(s)}<strong>${esc(s.nama)}</strong> <span class="mute">${esc(s.peran)}</span>${bd(s)}<p>${esc(s.teks)}</p><small class="mute">${esc(s.sumber)}. Ilustrasi AI, bukan foto asli.</small></div>`}).join('');
const lobi=ri=>Object.values(L[ri]||{}).sort((a,b)=>b.t-a.t).slice(0,5).map(x=>`<div class="card"><small class="mute">${tn(x.team)}</small><p>${esc(x.text)}</p></div>`).join('')||'<p class="mute">Belum ada kartu lobi.</p>';
const timer=()=>`<span class="timer" data-t>${left()}</span>`;
const top=t=>`<div class="top"><strong>Sidang Penentu</strong>${t||''}</div>`;
const bedah=()=>D.rounds.map((r,i)=>`<div class="card"><h3>${esc(r.agenda)}</h3><p>${esc(r.tercatat.teks)} <span class="bd ok">Fakta</span>${bd(r.tercatat)}</p><small class="mute">${esc(r.tercatat.sumber)}</small>${RES[i]?`<p>${esc(RES[i].akibat)} <span class="bd sim">Hanya di simulasi</span></p>`:''}</div>`).join('')+`<p class="mark">${esc(D.bedahTanya.teks)}${bd(D.bedahTanya)}</p>`;
const akhir=()=>{const e=ending();return `<h1>${esc(e.judul)}</h1><p>${esc(e.teks)}${e.simulasi?' <span class="bd sim">Hanya terjadi dalam simulasi</span>':''}${bd(e)}</p>`};
const pct=()=>{const v=Object.values(H),n=v.length||1;return D.engsel.opsi.map(o=>`<p>${o.id}. ${esc(o.teks)}<br><strong>${Math.round(100*v.filter(x=>x===o.id).length/n)}%</strong></p>`).join('')};
function board(){const r=rd();let m='';
 if(S.mode==='slide'){const s=D.slides[S.slideIndex]||D.slides[0];m=`<h1>${esc(s.judul)}${bd(s)}</h1><p>${esc(s.isi)}</p>${S.slideIndex===0?`<img alt="QR ke halaman pemain" width="200" height="200" src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(location.href.split('#')[0]+'#/play')}" onerror="this.remove()">`:''}`}
 else if(S.mode==='sidang'){const o=S.phase==='hasil'?result(S.roundIndex):null;m=`<h2>${esc(r.agenda)}</h2><p class="mute">${tn(r.aktif)} aktif</p><p>${esc(sit(r))}</p>`+(o?`<h3>Akibat</h3><p>${esc(o.akibat)}</p>`:(S.phase==='baca'?'':r.opsi.map(x=>`<p class="card">${esc(x.teks)}</p>`).join('')))+suara(r)}
 else if(S.mode==='bedah')m=`<h1>Bedah</h1>`+bedah();else if(S.mode==='akhir')m=akhir();else m=`<h2>${esc(D.engsel.tanya)}</h2>${pct()}`;
 return `<div class="wrap">${top(S.mode==='sidang'?timer():'')}<div class="grid"><div class="stage">${m}</div><aside class="side desk"><h3>Vote</h3>${['kiri','kanan'].map(t=>`<p>${tn(t)}: ${cnt(S.roundIndex,t)} dari ${tot(t)}</p>`).join('')}<h3>Jejak ronde</h3>${D.rounds.map((x,i)=>`<p>${i+1}. ${RES[i]?(RES[i].label==='kanon'?'Jalur sejarah':'Menyimpang'):'belum'}</p>`).join('')}<p class="mark">${S.pathMarker==='sejarah'?'Jalur sejarah':'Menyimpang'}</p><h3>Lobi</h3>${lobi(S.roundIndex)}</aside></div></div><div class="tools"><button id="pj">Proyektor</button><button id="th">Tema</button></div>`}
function play(){const t=team(),r=rd();let m='';
 if(!t)m=`<h1>Pilih barisan</h1><div class="big"><button class="pri" data-team="kiri">Barisan Kiri</button><button class="pri" data-team="kanan">Barisan Kanan</button></div>`;
 else if(S.mode==='slide')m=`<p>Materi ada di layar utama. Kamu di ${tn(t)}.</p><button data-team="${t==='kiri'?'kanan':'kiri'}">Pindah ke ${tn(t==='kiri'?'kanan':'kiri')}</button>`;
 else if(S.mode==='sidang'){const act=r.aktif===t,my=(V[S.roundIndex]||{})[user.uid];m=`<div class="top"><span>${tn(t)}</span>${timer()}</div><h2>${esc(r.agenda)}</h2><p>${esc(sit(r))}</p>`;
  if(S.phase==='hasil'){const o=result(S.roundIndex);m+=`<p class="mark">${esc(o.akibat)}</p>`}
  else if(act&&S.phase!=='baca')m+=shuf(r.opsi,user.uid).map(o=>`<button class="opt" data-vote="${o.id}" aria-pressed="${my&&my.opt===o.id}" ${S.phase!=='vote'?'disabled':''}>${esc(o.teks)}</button>`).join('');
  else if(!act&&S.phase==='debat')m+=`<h3>Barisan kamu melobi</h3><select id="lo" aria-label="Opsi yang didukung">${r.opsi.map((o,i)=>`<option value="${o.id}">Opsi ${i+1}</option>`).join('')}</select><textarea id="lt" maxlength="140" rows="3"></textarea><button class="pri" id="ls">Kirim lobi</button>`;
  m+=`<details class="sheet"><summary>Suara di sidang</summary>${suara(r)}</details>`}
 else if(S.mode==='akhir')m=akhir();else if(S.mode==='bedah')m='<p>Bedah di layar utama.</p>';
 else m=`<h2>${esc(D.engsel.tanya)}</h2>`+D.engsel.opsi.map(o=>`<button class="opt" data-h="${o.id}" aria-pressed="${H[user.uid]===o.id}">${esc(o.teks)}</button>`).join('')+`<h3>Refleksi</h3><p>${esc(D.refleksi.teks)}</p><textarea id="rf" rows="3"></textarea><button id="rs">Kirim</button>`;
 return `<div class="wrap">${t?'':top()}${m}</div>`}
function gm(){if(!isGM())return `<div class="wrap">${top()}<button class="pri" id="gl">Masuk dengan Google</button><p class="mute">Hanya email GM yang terdaftar di config.js.</p></div>`;
 const r=rd();return `<div class="wrap">${top(timer())}<p>Mode ${S.mode}, ronde ${S.roundIndex+1}, fase ${S.phase}, jalur ${S.pathMarker}</p><p>${['kiri','kanan'].map(t=>`${tn(t)}: ${cnt(S.roundIndex,t)} dari ${tot(t)} sudah vote`).join('. ')}</p>
 <div class="big"><button class="pri" data-g="mulai">Mulai sidang</button><button data-g="next">Lanjut fase</button><button data-g="jeda">${S.phaseEndsAt?'Jeda':'Lanjutkan'}</button><button data-g="+30">Tambah 30 dtk</button><button data-g="prev">Slide mundur</button><button data-g="nextslide">Slide maju</button><button data-g="slide">Mode slide</button><button data-g="bedah">Lompat ke bedah</button><button data-g="tutup">Lompat ke tutup</button><button data-g="reset">Reset room</button></div>
 <h3>Label opsi</h3>${r.opsi.map(o=>`<p><strong>${o.label}</strong>: ${esc(o.teks)}</p>`).join('')}<h3>Kartu lobi</h3>${lobi(S.roundIndex)}<p><a href="#/gm/audit">Audit konten</a></p></div>`}
function audit(){const rows=[];const w=(p,e)=>{if(e&&e.status==='belum')rows.push(`<p>${esc(p)}: ${esc(e.sumber)}</p>`)};D.slides.forEach((s,i)=>w('slide '+(i+1),s));Object.entries(D.suara).forEach(([k,s])=>w('suara.'+k,s));D.rounds.forEach((r,i)=>{w('ronde '+(i+1),r);w('ronde '+(i+1)+' tercatat',r.tercatat)});Object.entries(D.akhir).forEach(([k,e])=>w('akhir.'+k,e));w('engsel',D.engsel);w('bedahTanya',D.bedahTanya);w('refleksi',D.refleksi);
 return `<div class="wrap">${top()}<h1>Audit</h1>${rows.join('')||'<p>Semua entri terverifikasi.</p>'}<a href="#/gm">Kembali</a></div>`}
function view(){const r=route();return r.startsWith('board')?board():r==='gm/audit'?audit():r.startsWith('gm')?gm():user?play():'<div class="wrap">Menyambungkan</div>'}
function render(){const go=()=>{$('#app').innerHTML=view()};if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(go);else go()}
const W=(path,fn)=>onValue(R(path),s=>{fn(s.val());render()});
const live=()=>{W('state',v=>{S=Object.assign({mode:'slide',slideIndex:0,roundIndex:0,phase:'baca',pathMarker:'sejarah'},v||{})});W('votes',v=>V=v||{});W('lobi',v=>L=v||{});W('results',v=>RES=v||{});W('players',v=>P=v||{});W('hinge',v=>H=v||{})};
onValue(ref(db,'.info/serverTimeOffset'),s=>off=s.val()||0);
let started=false;onAuthStateChanged(auth,u=>{user=u;if(!u&&!route().startsWith('gm'))signInAnonymously(auth);if(u&&!started){started=true;live()}render()});
setInterval(()=>{document.querySelectorAll('[data-t]').forEach(e=>e.textContent=left())},250);addEventListener('hashchange',render);
root.dataset.theme=ls('theme')||'light';root.dataset.mode=ls('mode')||'desktop';
const setS=o=>update(R('state'),o),ph=n=>({phase:n,phaseEndsAt:now()+DUR[n]*1000,pausedLeft:null});
async function next(){if(S.mode!=='sidang')return;const i=PH.indexOf(S.phase);
 if(i<3){if(PH[i+1]==='hasil')await set(R('results/'+S.roundIndex),result(S.roundIndex));return setS(ph(PH[i+1]))}
 if(S.roundIndex<D.rounds.length-1)return setS(Object.assign({roundIndex:S.roundIndex+1,pathMarker:path()},ph('baca')));setS({mode:'akhir',phaseEndsAt:null})}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id==='pj'){root.dataset.mode=root.dataset.mode==='proyektor'?'desktop':'proyektor';ls('mode',root.dataset.mode);if(root.dataset.mode==='proyektor')document.documentElement.requestFullscreen?.()}
 if(b.id==='th'){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';ls('theme',root.dataset.theme)}
 if(d.team){ls('team',d.team);await set(R('players/'+user.uid),{team:d.team})}
 if(d.vote)await set(R('votes/'+S.roundIndex+'/'+user.uid),{team:team(),opt:d.vote});
 if(d.h)await set(R('hinge/'+user.uid),d.h);
 if(b.id==='ls'){const t=$('#lt').value.trim().slice(0,140);if(t)await push(R('lobi/'+S.roundIndex),{team:team(),opt:$('#lo').value,text:t,t:now()});$('#lt').value=''}
 if(b.id==='rs'&&$('#rf').value.trim()){await set(R('refleksi/'+user.uid),$('#rf').value.slice(0,200));b.textContent='Terkirim'}
 if(b.id==='gl')signInWithPopup(auth,new GoogleAuthProvider());
 if(d.g&&isGM()){const g=d.g;
  if(g==='mulai')await set(R('results'),null),setS(Object.assign({mode:'sidang',roundIndex:0,pathMarker:'sejarah'},ph('baca')));
  if(g==='next')next();if(g==='slide')setS({mode:'slide',phaseEndsAt:null});if(g==='bedah')setS({mode:'bedah',phaseEndsAt:null});if(g==='tutup')setS({mode:'tutup',phaseEndsAt:null});
  if(g==='nextslide')setS({mode:'slide',slideIndex:Math.min(D.slides.length-1,S.slideIndex+1)});if(g==='prev')setS({slideIndex:Math.max(0,S.slideIndex-1)});
  if(g==='+30'&&S.phaseEndsAt)setS({phaseEndsAt:S.phaseEndsAt+30000});
  if(g==='jeda')S.phaseEndsAt?setS({pausedLeft:left(),phaseEndsAt:null}):setS({phaseEndsAt:now()+(S.pausedLeft||0)*1000,pausedLeft:null});
  if(g==='reset'&&confirm('Reset room? Semua vote, lobi, dan hasil dihapus.')){await Promise.all(['votes','lobi','results','hinge','refleksi'].map(k=>remove(R(k))));setS({mode:'slide',slideIndex:0,roundIndex:0,phase:'baca',pathMarker:'sejarah',phaseEndsAt:null})}}});
addEventListener('keydown',e=>{if(!route().startsWith('board')||!isGM())return;if(e.key==='ArrowRight')setS({slideIndex:Math.min(D.slides.length-1,S.slideIndex+1)});if(e.key==='ArrowLeft')setS({slideIndex:Math.max(0,S.slideIndex-1)})});
