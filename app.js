const app=document.getElementById('app'),KEY='mindmaster-v1';
const fresh=()=>({lang:'en',mute:false,stars:{},points:{},run:{}});
let S=fresh();try{S={...S,...JSON.parse(localStorage.getItem(KEY))}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const T=()=>LANGS[S.lang]||LANGS.en;
const unlocked=()=>Math.min(100,Object.keys(S.stars).length+1);
const total=()=>Object.values(S.points).reduce((a,b)=>a+b,0);
let ac,timer;
function sound(...notes){if(S.mute)return;try{ac=ac||new AudioContext();ac.resume();notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.1;o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.16)})}catch(e){}}
function el(tag,cls,text,fn,parent=app){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;if(fn)e.onclick=()=>{sound(440);fn(e)};parent.append(e);return e}
const go=h=>location.hash===h?render():location.hash=h;
const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
function head(title,back){const h=el('header');el('button','','‹',()=>go(back),h);el('b','',title,null,h);el('button','',S.mute?'🔇':'🔊',b=>{S.mute=!S.mute;save();b.textContent=S.mute?'🔇':'🔊'},h)}
const LOGO='<svg class="logo" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,3 91,26 91,74 50,97 9,74 9,26" fill="#160d3d" stroke="#9b5cff" stroke-width="3"/><path d="M26 70V32L50 56L74 32V70" fill="none" stroke="#5ee7ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g fill="#fff"><circle cx="26" cy="32" r="5"/><circle cx="50" cy="56" r="5"/><circle cx="74" cy="32" r="5"/></g></svg>';
function render(){
 clearTimeout(timer);const t=T(),h=location.hash.slice(1);
 document.documentElement.lang=S.lang;document.documentElement.dir=t.dir;
 app.innerHTML='';app.style.animation='none';app.offsetWidth;app.style.animation='';scrollTo(0,0);
 if(h.startsWith('play-')){const n=+h.slice(5);if(n>=1&&n<=unlocked())return play(n)}
 if(h==='map'){head(t.levels,'#home');const g=el('div','grid');for(let n=1;n<=100;n++){const b=el('button','',n>unlocked()?'🔒':n,()=>go('#play-'+n),g);b.disabled=n>unlocked();el('small','','★'.repeat(S.stars[n]||0),null,b)}return}
 if(h==='settings'){head(t.settings,'#home');el('div','card',t.lang);for(const id in LANGS)el('button','big'+(id===S.lang?' main':''),LANGS[id].name,()=>{S.lang=id;save();render()});
  el('button','big',t.sound+': '+(S.mute?t.off:t.on),()=>{S.mute=!S.mute;save();render()});
  let armed;el('button','big',t.reset,b=>{if(!armed){armed=true;b.textContent=t.sure;return}S={...fresh(),lang:S.lang,mute:S.mute};save();go('#home')});return}
 app.innerHTML=LOGO;el('h1','','MIND MASTER');el('p','','100 '+t.levels);
 el('div','card',`★ ${Object.values(S.stars).reduce((a,b)=>a+b,0)}/300    ${t.score}: ${total()}`);
 el('button','big main',`▶ ${t.play} (${unlocked()})`,()=>go('#play-'+unlocked()));
 el('button','big',t.levels,()=>go('#map'));el('button','big',t.settings,()=>go('#settings'));
}
function play(n){
 const t=T(),L=makeLevel(n);let{tries=3,hinted=false}=S.run[n]||{},over=false;
 const keep=()=>{S.run[n]={tries,hinted};save()};
 head(`${t.level} ${n}: ${t.types[L.type]}`,'#map');
 const status=el('p'),q=el('div','card'),area=el('div'),msg=el('p');msg.setAttribute('aria-live','polite');
 const update=()=>status.textContent=`${t.tries}: ${'❤️'.repeat(tries)}`;update();
 const hintBtn=el('button','big','💡 '+t.hint,()=>{hinted=true;keep();
  if(L.type===3){msg.textContent=t.obsHint;const r=Math.floor(L.target/L.size);[...area.firstChild.children].forEach((c,i)=>{if(Math.floor(i/L.size)===r)c.style.background='#5b36c9'})}
  else msg.textContent=[t.memHint,t.numHints[L.f],L.type===2&&t.riddles.split('\n')[L.r].split('|')[2],'',L.type===4&&t.logic.split('\n')[L.f].split('|')[1]][L.type]});
 function answer(ok){
  if(over)return;
  if(ok){over=true;delete S.run[n];const stars=Math.max(1,tries-(hinted?1:0));S.stars[n]=Math.max(stars,S.stars[n]||0);S.points[n]=Math.max(stars*100+n*10,S.points[n]||0);save();sound(523,659,784,1047);
   finish('★'.repeat(stars),n===100?t.done:t.win,n<100?t.next:t.levels,n<100?'#play-'+(n+1):'#map')}
  else{tries--;if(tries)keep();else{delete S.run[n];save()}update();sound(220,150);navigator.vibrate?.(120);q.classList.remove('bad');q.offsetWidth;q.classList.add('bad');msg.textContent=t.wrong;
   if(!tries){over=true;finish('💔',t.lose,t.retry,'#play-'+n)}else if(L.type===0)memory()}
 }
 function finish(icon,text,label,to){area.innerHTML='';hintBtn.remove();msg.textContent='';q.textContent=text;el('div','stars',icon,null,area);el('button','big main',label,()=>go(to),area)}
 function keypad(keys,len){let v=[];const out=el('div','typed','',null,area),pad=el('div','keys','',null,area),show=()=>out.textContent=v.join(' ');
  keys.forEach(k=>el('button','',k,()=>{if(v.length<len){v.push(k);show()}},pad));
  el('button','','⌫',()=>{v.pop();show()},pad);
  el('button','big main',t.check,()=>{if(!v.length||(L.type===0&&v.length<len))return;const a=v.join('');v=[];show();answer(a===L.answer)},area)}
 function memory(){clearTimeout(timer);area.innerHTML='';hintBtn.disabled=true;q.textContent=t.mem+' '+(L.reverse?t.rev:t.fwd);
  el('div','seq',L.seq.join(' '),null,area);
  timer=setTimeout(()=>{area.innerHTML='';hintBtn.disabled=false;q.textContent=L.reverse?t.rev:t.fwd;keypad(L.pool,L.seq.length)},1500+L.seq.length*600)}
 if(L.type===0)memory();
 if(L.type===1){q.textContent=t.num+'\n'+L.seq.join(', ')+', ?';keypad([..."1234567890"],8)}
 if(L.type===4){q.textContent=t.logic.split('\n')[L.f].split('|')[0];keypad([..."1234567890"],6)}
 if(L.type===2){const R=t.riddles.split('\n').map(r=>r.split('|'));q.textContent=R[L.r][0];const box=el('div','opts','',null,area);
  const others=mix(R.map(r=>r[1]).filter((a,i)=>i!==L.r)).slice(0,5);
  mix([R[L.r][1],...others]).forEach(o=>el('button','',o,b=>{b.disabled=true;answer(o===R[L.r][1])},box))}
 if(L.type===3){const[a,b]=L.pair;q.textContent=L.find?t.find.replace('{0}',b):t.odd;const g=el('div','board','',null,area);g.style.gridTemplateColumns=`repeat(${L.size},1fr)`;
  for(let i=0;i<L.size**2;i++)el('button','',i===L.target?b:a,()=>answer(i===L.target),g)}
}
addEventListener('hashchange',render);render();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('service-worker.js');
