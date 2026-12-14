{
const $=id=>document.getElementById(id);
const IM=['01A','01B','02A','02B','03A','03B','04A','04B','05A','05B','06A','06B','07A','07B','07C','07D','08A','08B'];
const img={};
for(const k of IM){const e=document.createElement('img');e.src='./img/'+k+'.webp';e.alt='';e.decoding='async';$('stage').insertBefore(e,$('bub'));img[k]=e}

/* 各区間: d=秒, im=絵, f=左右反転, c=数え, lab=見出し */
function b1(){const s=[{d:.6,im:'01A',c:0}];for(let i=0;i<30;i++)s.push({d:.5,im:'01B'},{d:.5,im:'01A',c:i+1});return s}
function b2(){const s=[{d:.8,im:'02A',c:0,lab:'前回し'}];
 for(let i=0;i<15;i++)s.push({d:.5,im:'02A'},{d:.5,im:'02B',c:i+1});
 s.push({d:.6,im:'02A',f:1,c:0,lab:'後ろ回し'});
 for(let i=0;i<15;i++)s.push({d:.5,im:'02A',f:1},{d:.5,im:'02B',f:1,c:i+1});
 s.push({d:.7,im:'01A',lab:''});return s}
function b3(){const s=[{d:.7,im:'03A',c:0}];for(let i=0;i<30;i++)s.push({d:.5,im:'03B'},{d:.5,im:'03A',c:i+1});s.push({d:.6,im:'01A'});return s}
function b4(){const s=[{d:.5,im:'04A',c:0}];for(let i=0;i<20;i++)s.push({d:1.3,im:'04B'},{d:.9,im:'04A',c:i+1});return s}
function b5(){const s=[{d:.5,im:'01A',c:0}];for(let i=0;i<8;i++)s.push({d:3,im:'05A',lab:'右足'},{d:3,im:'05B',lab:'左足',c:i+1});return s}
function b6(){const s=[];
 for(const f of [0,1]){s.push({d:.8,im:'06A',f,c:0,lab:f?'反対の足を前':'片足を前'});
  for(let i=0;i<5;i++)s.push({d:1.5,im:'06A',f},{d:3.5,im:'06B',f},{d:1.9,im:'06A',f,c:i+1});}
 s.push({d:.7,im:'01A',lab:''});return s}
function b7(){const s=[];
 for(const [k,a,b,f] of [['前後','07A','07B',0],['前後','07A','07B',1],['左右','07C','07D',0],['左右','07C','07D',1]]){
  s.push({d:.8,im:a,f,c:0,lab:k+'・'+(f?'反対の足':'片足')});
  for(let i=0;i<30;i++)s.push({d:.5,im:b,f},{d:.5,im:a,f,c:i+1});
 }
 s.push({d:.8,im:'01A',lab:''});return s}
function b8(){const s=[{d:1.5,im:'08A',c:0,lab:'左右で'}];for(let i=0;i<10;i++)s.push({d:3.8,im:'08B'},{d:3.8,im:'08A',c:i+1});s.push({d:1,im:'01A',lab:''});return s}

const EX=[
 {n:'ジャンピングジャック',a:'30秒',u:'秒',g:30,say:'まずはジャンプ！腕と足を、パッと開こう！',tips:['足を閉じて立ち、ジャンプしながら腕を頭の上へ、足を横へ開く','息が少しはずむくらいのペースで'],b:b1},
 {n:'腕回し',a:'前回し・後ろ回し 各15回',u:'回',g:15,say:'次は腕回し。小さな円から、だんだん大きくね。',tips:['腕を肩の高さで横にまっすぐ伸ばす','小さな円から始めて、だんだん大きくする'],b:b2},
 {n:'腕のクロスハグ',a:'30秒',u:'秒',g:30,say:'自分をぎゅっとハグ！上の腕を入れかえてね。',tips:['腕を横に広げてT字に','前で交差して自分を抱きしめる。上になる腕を毎回入れかえる'],b:b3},
 {n:'スクワット',a:'20回',u:'回',g:20,say:'背中はまっすぐ。ひざは、つま先と同じ向きだよ。',tips:['足は肩幅、胸を張って背中はまっすぐ','ひざはつま先と同じ向き。下で一瞬止まってから立つ'],b:b4},
 {n:'太もも前のストレッチ',a:'左右8〜10回',u:'回',g:8,say:'かかとをお尻に近づけて、太ももの前をのばそう。',tips:['片足で立って、反対の足首を後ろでつかむ','かかとをお尻に引き寄せ、太ももの前が伸びるのを感じる'],b:b5},
 {n:'ランジ＋腕を空へ',a:'左右5回',u:'回',g:5,say:'大きく一歩！手を空にのばして、目で追いかけて。',tips:['片足を大きく前へ出して深く沈み、両手を床につく','体を開いて片腕を空へ。目で手を追って3〜5秒'],b:b6},
 {n:'レッグスイング',a:'前後・左右 各30秒',u:'秒',g:30,say:'ポールにつかまって、まわりに気をつけてね。',tips:['柱やポールにつかまり、まわりの人と間をあける','ひざを伸ばしたまま、無理のない大きさで振る'],b:b7},
 {n:'90/90 股関節ストレッチ',a:'左右10回',u:'回',g:10,say:'最後は股関節。ゆっくり、息を止めないでね。',tips:['座って両ひざを片側に倒し、どちらも90度に','胸を前のすねに向けて3〜5秒。かかとを軸に反対側へ'],b:b8}
];
for(const e of EX){e.s=e.b();e.T=e.s.reduce((a,x)=>a+x.d,0)}
const total=EX.reduce((a,e)=>a+e.T,0);
$('sum').textContent='8種を順番に、回数と秒数を数えながら動きます。全部でおよそ'+Math.round(total/60)+'分。音を出すと、BGMとアレモの声が流れます。';
EX.forEach((e,i)=>{const li=document.createElement('li'),bt=document.createElement('button');bt.dataset.i=i;
 for(const [tag,txt,cls] of [['b',String(i+1)],['span',e.n],['span',e.a,'a']]){const x=document.createElement(tag);x.textContent=txt;if(cls)x.className=cls;bt.appendChild(x)}
 li.appendChild(bt);$('list').appendChild(li)});

let ex=0,si=0,st=0,count=0,lab='',playing=true,done=false,bubT=0,shown=null,shownF=-1,introDone=false;

/* 音: BGMとアレモの声（最初は音なし。ボタンを押すと鳴る） */
const V={v00:'アレモだよ！滑る前に、いっしょに体を起こそう。いくよー！',p1:'いいね！',p2:'その調子！',p3:'体、あったまってきたね！',p4:'あとちょっと！',side:'反対もいくよ！',end:'準備OK！今日もいっぱい滑ろうね。次に滑る前も、いっしょにやろう！'};
const PRAISE=['p1','p2','p3','p1','p2','p3','p4'];
const BGM_VOL=.42,BGM_DUCK=.14;
const A={ctx:null,on:false,buf:{},load:{},bus:null,vbus:null,bg:null,bgI:-1,q:[],vs:null,talking:false,gen:0};
function aload(n){if(A.buf[n])return Promise.resolve(A.buf[n]);if(A.load[n])return A.load[n];
 return A.load[n]=fetch('./audio/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})
  .then(ab=>new Promise((res,rej)=>A.ctx.decodeAudioData(ab,res,rej)))
  .then(b=>{A.buf[n]=b;delete A.load[n];return b},()=>{delete A.load[n];return null})}
function initAudio(){if(A.ctx)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 A.ctx=new C();
 A.bus=A.ctx.createGain();A.bus.gain.value=BGM_VOL;A.bus.connect(A.ctx.destination);
 A.vbus=A.ctx.createGain();A.vbus.connect(A.ctx.destination);
 const s=A.ctx.createBufferSource();s.buffer=A.ctx.createBuffer(1,1,22050);s.connect(A.ctx.destination);s.start(0)}
function ramp(g,v,d){const t=A.ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(v,t+d)}
function bgmStop(fade){if(!A.bg)return;const b=A.bg;A.bg=null;ramp(b.g.gain,0,fade);try{b.src.stop(A.ctx.currentTime+fade+.05)}catch(e){}}
function bgmPlay(i){if(!A.on||done)return;if(A.bgI===i&&A.bg)return;A.bgI=i;bgmStop(.5);
 const n='bgm'+(i+1),nx='bgm'+((i+1)%8+1);
 for(const k in A.buf)if(k.startsWith('bgm')&&k!==n&&k!==nx)delete A.buf[k];
 aload(n).then(b=>{if(!b||!A.on||done||A.bgI!==i||A.bg)return;
  const src=A.ctx.createBufferSource(),g=A.ctx.createGain();src.buffer=b;src.loop=true;src.connect(g);g.connect(A.bus);
  g.gain.setValueAtTime(0,A.ctx.currentTime);ramp(g.gain,1,.4);src.start();A.bg={src,g};aload(nx)})}
function duck(on){if(A.ctx)ramp(A.bus.gain,on?BGM_DUCK:BGM_VOL,on?.25:.6)}
function talk(n,t){if(!A.on||!n){say(t);return}A.q.push({n,t});if(!A.talking)nextTalk()}
function nextTalk(){const it=A.q.shift();
 if(!it){A.talking=false;duck(false);if(done)bgmStop(3);return}
 A.talking=true;const gen=A.gen;
 aload(it.n).then(b=>{if(gen!==A.gen||!A.on)return;
  if(!b){say(it.t);nextTalk();return}
  const src=A.ctx.createBufferSource();src.buffer=b;src.connect(A.vbus);duck(true);say(it.t,b.duration+.8);A.vs=src;
  src.onended=()=>{if(A.vs!==src)return;A.vs=null;nextTalk()};src.start()})}
function hush(){A.gen++;A.q=[];if(A.vs){const s=A.vs;A.vs=null;try{s.stop()}catch(e){}}A.talking=false;duck(false)}
function sndUI(){const b=$('snd');b.textContent=A.on?'🔊 音を止める':'🔇 音を出す';b.setAttribute('aria-pressed',A.on?'true':'false')}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce)playing=false;

function pic(k,f){if(shown===k&&shownF===f)return;
 if(shown&&shown!==k)img[shown].classList.remove('on');
 img[k].classList.toggle('flip',!!f);img[k].classList.add('on');shown=k;shownF=f}
function say(t,d){const b=$('bub');b.textContent=t;b.classList.add('on');bubT=Math.max(2.8,d||0)}
function ui(){
 const e=EX[ex];
 $('num').textContent=count;$('tot').textContent='/ '+e.g+e.u;$('lab').textContent=lab;
 let el2=0;for(let i=0;i<si;i++)el2+=e.s[i].d;el2+=Math.min(st,e.s[si]?e.s[si].d:0);
 $('prog').style.width=(done?100:el2/e.T*100)+'%';
}
function show(){
 const e=EX[ex];
 $('no').textContent=(ex+1)+' / 8';$('name').textContent=e.n;$('amt').textContent=e.a;
 $('tips').replaceChildren(...e.tips.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
 for(const b of document.querySelectorAll('#list button'))b.classList.toggle('cur',+b.dataset.i===ex);
}
function startSeg(){const s=EX[ex].s[si];if(s.lab!==undefined){if(s.lab!==lab&&/反対/.test(s.lab))talk('side',V.side);lab=s.lab}pic(s.im,s.f||0)}
function go(i,auto){const from=ex,wasDone=done;ex=(i+8)%8;si=0;st=0;count=0;lab='';done=false;show();
 if(A.on){if(!auto)hush();else talk(PRAISE[from],V[PRAISE[from]]);if(wasDone&&ex===0)talk('v00',V.v00);talk('v0'+(ex+1),EX[ex].say);bgmPlay(ex)}
 else say(EX[ex].say);
 startSeg();ui();if(!playing){playing=true;$('play').textContent='一時停止';if(A.ctx)A.ctx.resume()}}
function finish(){done=true;playing=false;$('play').textContent='もう一度';pic('01B',0);lab='8種おわり';ui();if(A.on){A.bgI=-1;talk('end',V.end)}else say(V.end)}

let last=performance.now();
function tick(now){
 let dt=Math.min(.1,(now-last)/1000);last=now;
 if(bubT>0){bubT-=dt;if(bubT<=0)$('bub').classList.remove('on')}
 const e=EX[ex];
 if(playing&&!done){
  st+=dt;
  while(st>=e.s[si].d){
   const s=e.s[si];st-=s.d;if(s.c!=null)count=s.c;si++;
   if(si>=e.s.length){if(ex<7){go(ex+1,true);return requestAnimationFrame(tick)}else{si=e.s.length-1;st=e.s[si].d;finish();break}}
   startSeg();
  }
 }
 ui();
 requestAnimationFrame(tick);
}
$('play').onclick=()=>{if(done){go(0);return}playing=!playing;$('play').textContent=playing?'一時停止':'再生';if(A.ctx){if(playing)A.ctx.resume();else A.ctx.suspend()}};
$('snd').onclick=()=>{initAudio();if(!A.ctx)return;A.on=!A.on;sndUI();
 if(A.on){A.ctx.resume();if(!playing&&!done)A.ctx.suspend();
  if(!done){if(ex===0&&!introDone){introDone=true;talk('v00',V.v00)}talk('v0'+(ex+1),EX[ex].say);bgmPlay(ex)}}
 else{hush();bgmStop(.3);A.bgI=-1}};
document.addEventListener('visibilitychange',()=>{if(!A.ctx||!A.on)return;if(document.hidden)A.ctx.suspend();else if(playing||done)A.ctx.resume()});
$('prev').onclick=()=>go(ex-1);
$('next').onclick=()=>go(ex+1);
$('list').onclick=ev=>{const b=ev.target.closest('button');if(b)go(+b.dataset.i)};
document.addEventListener('keydown',ev=>{if(ev.target.tagName=='BUTTON'&&ev.key==' ')return;if(ev.key==' '){ev.preventDefault();$('play').click()}else if(ev.key=='ArrowRight')go(ex+1);else if(ev.key=='ArrowLeft')go(ex-1)});
show();startSeg();say(EX[0].say);sndUI();if(!playing)$('play').textContent='再生';
requestAnimationFrame(tick);
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
