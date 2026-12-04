'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* ---------- i18n: [uz, ru, en] ---------- */
const K={
home:['Bosh sahifa','Главная','Home'],chess:['Shaxmat','Шахматы','Chess'],checkers:['Shashka','Шашки','Checkers'],
rules:['O‘yin qoidalari','Правила игры','Rules'],results:['Natijalar','Результаты','Results'],settings:['Sozlamalar','Настройки','Settings'],
tag:['Ikki klassik o‘yin, bitta premium doska.','Две классические игры, одна премиальная доска.','Two classic games, one premium board.'],
cdc:['Qirollar o‘yini: rokirovka, en passant, mot.','Игра королей: рокировка, взятие на проходе, мат.','The royal game: castling, en passant, checkmate.'],
cdk:['Majburiy urish, ketma-ket sakrash, uchuvchi damka.','Обязательное взятие, серии прыжков, летающая дамка.','Forced captures, multi-jumps, flying kings.'],
play:['O‘ynash','Играть','Play'],pvc:['Kompyuterga qarshi','Против компьютера','Vs computer'],pvp:['Ikki o‘yinchi','Два игрока','Two players'],
mode:['Rejim','Режим','Mode'],level:['Daraja','Уровень','Level'],easy:['Oson','Лёгкий','Easy'],medium:['O‘rta','Средний','Medium'],hard:['Qiyin','Сложный','Hard'],
time:['Vaqt','Время','Time'],min:['daq','мин','min'],restart:['Qayta boshlash','Заново','Restart'],undo:['Yurishni qaytarish','Отменить ход','Undo'],
history:['Yurishlar tarixi','История ходов','Move history'],count:['Yurishlar soni','Ходов сделано','Moves made'],score:['Hisob (urilgan)','Счёт (взято)','Score (captured)'],
white:['Oq','Белые','White'],black:['Qora','Чёрные','Black'],turn:['Navbat','Ход','Turn'],check:['Shoh!','Шах!','Check!'],
checkmate:['Mot!','Мат!','Checkmate!'],stalemate:['Pat — durang','Пат — ничья','Stalemate — draw'],draw:['Durang','Ничья','Draw'],
win:['Siz yutdingiz!','Вы победили!','You win!'],lose:['Siz yutqazdingiz','Вы проиграли','You lost'],
whiteWin:['Oq yutdi!','Белые победили!','White wins!'],blackWin:['Qora yutdi!','Чёрные победили!','Black wins!'],
timeout:['Vaqt tugadi','Время вышло','Time is up'],nomoves:['Yurish qolmadi','Ходов не осталось','No moves left'],
again:['Qayta o‘ynash','Играть снова','Play again'],close:['Yopish','Закрыть','Close'],
variant:['Variant: rus shashkasi (urish majburiy, damka uchadi)','Вариант: русские шашки (бить обязательно, дамка летает)','Variant: Russian draughts (forced capture, flying kings)'],
mustcap:['Urish majburiy!','Нужно бить!','Capture is required!'],promo:['Piyoda aylanadi:','Превращение пешки:','Promote pawn to:'],
sound:['Ovoz','Звук','Sound'],theme:['Mavzu','Тема','Theme'],dark:['Tun','Ночь','Night'],light:['Kun','День','Day'],lang:['Til','Язык','Language'],
clear:['Natijalarni tozalash','Очистить результаты','Clear results'],wins:['G‘alaba','Победы','Wins'],losses:['Mag‘lubiyat','Поражения','Losses'],
draws:['Durang','Ничьи','Draws'],none:['Hali o‘yin yo‘q.','Игр пока нет.','No games yet.'],game:['O‘yin','Игра','Game'],res:['Natija','Итог','Result'],
rc:['Maqsad — raqib shohiga mot qo‘yish. Piyoda oldinga 1 katak (boshlang‘ich holatdan 2 katak) yuradi, diagonal bo‘ylab uradi, oxirgi qatorga yetsa farzin, rux, fil yoki otga aylanadi. Ot «G» shaklida sakraydi, fil diagonal, rux to‘g‘ri chiziq bo‘ylab, farzin ikkalasi kabi yuradi, shoh esa 1 katak. Rokirovka: shoh va rux hali yurmagan, oraliq bo‘sh, shoh hujum ostida emas va hujum qilingan katakdan o‘tmaydi. En passant: piyoda 2 katak yurib, raqib piyodasi yonidan o‘tsa, u piyodani 1 katak yurgandek urib olishi mumkin. Shohga hujum bo‘lsa — shoh (check); undan qutulib bo‘lmasa — mot; shoh hujum ostida emas-u, yurish yo‘q bo‘lsa — pat (durang).',
'Цель — поставить мат королю соперника. Пешка ходит на 1 клетку (с начальной позиции на 2), бьёт по диагонали, на последней линии превращается в ферзя, ладью, слона или коня. Конь ходит буквой «Г», слон по диагонали, ладья по прямой, ферзь как слон и ладья, король на 1 клетку. Рокировка: король и ладья ещё не ходили, между ними пусто, король не под шахом и не проходит через битое поле. Взятие на проходе: если пешка прошла 2 клетки мимо пешки соперника, та может взять её, как если бы она прошла 1 клетку. Королю угрожают — шах; защититься нельзя — мат; шаха нет, но ходов нет — пат (ничья).',
'The goal is to checkmate the opponent’s king. Pawns move 1 square (2 from the start), capture diagonally and promote to a queen, rook, bishop or knight on the last rank. Knights jump in an L shape, bishops move diagonally, rooks in straight lines, queens as both, kings 1 square. Castling: neither king nor rook has moved, the squares between are empty, and the king is not in check nor crossing an attacked square. En passant: after a pawn advances 2 squares beside an enemy pawn, that pawn may capture it as if it had moved 1 square. A king under attack is in check; if it cannot escape, it is checkmate; if there is no legal move and no check, it is stalemate (draw).'],
rk:['Rus shashkasi: oddiy dona diagonal bo‘ylab oldinga 1 katak yuradi, urishni oldinga ham, orqaga ham bajaradi. Urish majburiy va ketma-ket urish oxirigacha davom ettirilishi kerak. Oxirgi qatorga yetgan dona damkaga aylanadi (urish paytida ham davom etadi), damka diagonal bo‘ylab istalgancha katak yuradi va uzoqdan uradi. Bir yurishda bir dona ikki marta urilmaydi. Raqibning barcha donalari urilsa yoki yurish qolmasa — g‘alaba. Urishsiz va oddiy dona yurmasdan 30 yarim yurish o‘tsa — durang. Yurish uchun donani, so‘ng oxirgi (qo‘nish) katakni bosing.',
'Русские шашки: простая шашка ходит по диагонали вперёд на 1 клетку, бьёт и вперёд, и назад. Бить обязательно, серия взятий продолжается до конца. Дошедшая до последней линии шашка становится дамкой (даже в ходе взятия), дамка ходит по диагонали на любое число клеток и бьёт издалека. Одну шашку за ход нельзя бить дважды. Если у соперника не осталось шашек или ходов — победа. 30 полуходов без взятий и ходов простых шашек — ничья. Нажмите на шашку, затем на конечную клетку хода.',
'Russian draughts: a man moves 1 square diagonally forward and captures both forward and backward. Capturing is mandatory and a capture sequence must be completed. A man reaching the far row becomes a king (even mid-capture); kings move any distance diagonally and capture from afar. A piece cannot be jumped twice in one move. You win when the opponent has no pieces or no moves. 30 plies without captures or man moves is a draw. Click a piece, then click the final landing square.']
};
const S={lang:0,theme:'dark',sound:1,mode:'pvc',level:2,time:10};
try{Object.assign(S,JSON.parse(localStorage.getItem('cc_s')||'{}'))}catch(e){}
const T=k=>K[k]?K[k][S.lang]:k;
const save=()=>{try{localStorage.setItem('cc_s',JSON.stringify(S))}catch(e){}};
const getR=()=>{try{return JSON.parse(localStorage.getItem('cc_r')||'[]')}catch(e){return[]}};

/* ---------- sound ---------- */
let AC;
function snd(f,d=.09,ty='triangle'){if(!S.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.14,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}

/* ---------- shared helpers ---------- */
const N8=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const D8=[[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]];
const DG=D8.slice(0,4);
const ok=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const sq=i=>'abcdefgh'[i&7]+(8-(i>>3));
const PV={P:100,N:320,B:330,R:500,Q:900,K:0};
const GL={K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞',P:'♟'};

/* ---------- CHESS ENGINE ---------- */
const CH={
  d:[0,2,3],
  init(){const b=Array(64).fill(null),o='RNBQKBNR';for(let c=0;c<8;c++){b[c]='b'+o[c];b[8+c]='bP';b[48+c]='wP';b[56+c]='w'+o[c]}return{b,t:'w',cs:{wK:1,wQ:1,bK:1,bQ:1},ep:-1,hm:0}},
  att(b,s,by){const r=s>>3,c=s&7,P=(rr,cc)=>ok(rr,cc)?b[rr*8+cc]:undefined;
    const pr=by=='w'?r+1:r-1;for(const dc of[-1,1])if(P(pr,c+dc)==by+'P')return 1;
    for(const[dr,dc]of N8)if(P(r+dr,c+dc)==by+'N')return 1;
    for(const[dr,dc]of D8){const k=(dr&&dc)?'B':'R';for(let i=1;;i++){const p=P(r+dr*i,c+dc*i);if(p===undefined)break;if(p){if(p[0]==by&&(p[1]=='Q'||p[1]==k||(i==1&&p[1]=='K')))return 1;break}}}
    return 0},
  pseudo(st){const{b,t,cs,ep}=st,o=[],e=t=='w'?'b':'w',add=(f,to,x)=>o.push({f,t:to,...x});
    for(let f=0;f<64;f++){const p=b[f];if(!p||p[0]!=t)continue;const r=f>>3,c=f&7,k=p[1];
      if(k=='P'){const d=t=='w'?-1:1,s0=t=='w'?6:1,pr=t=='w'?0:7;
        const push=to=>{if(to>>3==pr)for(const q of'QRBN')add(f,to,{pr:q});else add(f,to)};
        if(!b[f+d*8]){push(f+d*8);if(r==s0&&!b[f+d*16])add(f,f+d*16,{dp:1})}
        for(const dc of[-1,1]){const cc=c+dc;if(cc<0||cc>7)continue;const to=f+d*8+dc;
          if(b[to]&&b[to][0]==e)push(to);else if(to==ep)add(f,to,{x:to-d*8})}}
      else if(k=='N'||k=='K'){
        for(const[dr,dc]of k=='N'?N8:D8){const rr=r+dr,cc=c+dc;if(!ok(rr,cc))continue;const q=b[rr*8+cc];if(!q||q[0]==e)add(f,rr*8+cc)}
        if(k=='K'&&f==(t=='w'?60:4)&&!CH.att(b,f,e)){
          if(cs[t+'K']&&!b[f+1]&&!b[f+2]&&b[f+3]==t+'R'&&!CH.att(b,f+1,e)&&!CH.att(b,f+2,e))add(f,f+2,{rk:[f+3,f+1]});
          if(cs[t+'Q']&&!b[f-1]&&!b[f-2]&&!b[f-3]&&b[f-4]==t+'R'&&!CH.att(b,f-1,e)&&!CH.att(b,f-2,e))add(f,f-2,{rk:[f-4,f-1]})}}
      else for(const[dr,dc]of D8){const dg=dr&&dc;if((k=='B'&&!dg)||(k=='R'&&dg))continue;
        for(let i=1;;i++){const rr=r+dr*i,cc=c+dc*i;if(!ok(rr,cc))break;const q=b[rr*8+cc];if(!q)add(f,rr*8+cc);else{if(q[0]==e)add(f,rr*8+cc);break}}}}
    return o},
  apply(st,m){const b=st.b.slice(),p=b[m.f],t=st.t,cs={...st.cs},cap=!!st.b[m.t]||m.x!=null;
    b[m.t]=m.pr?t+m.pr:p;b[m.f]=null;if(m.x!=null)b[m.x]=null;
    if(m.rk){b[m.rk[1]]=b[m.rk[0]];b[m.rk[0]]=null}
    if(p[1]=='K'){cs[t+'K']=0;cs[t+'Q']=0}
    for(const s of[m.f,m.t]){if(s==63)cs.wK=0;if(s==56)cs.wQ=0;if(s==7)cs.bK=0;if(s==0)cs.bQ=0}
    return{b,t:t=='w'?'b':'w',cs,ep:m.dp?(m.f+m.t)/2:-1,hm:(p[1]=='P'||cap)?0:st.hm+1}},
  moves(st){const t=st.t,e=t=='w'?'b':'w';return CH.pseudo(st).filter(m=>{const n=CH.apply(st,m);return!CH.att(n.b,n.b.indexOf(t+'K'),e)})},
  chk(st){return CH.att(st.b,st.b.indexOf(st.t+'K'),st.t=='w'?'b':'w')},
  over(st,ms){
    if(!ms.length)return CH.chk(st)?{w:st.t=='w'?'b':'w',why:'checkmate'}:{w:null,why:'stalemate'};
    if(st.hm>=100)return{w:null,why:'draw'};
    const pc=st.b.filter(x=>x&&x[1]!='K');
    if(!pc.length||(pc.length==1&&/[NB]/.test(pc[0][1])))return{w:null,why:'draw'};
    return null},
  ev(st){let s=0;for(let i=0;i<64;i++){const p=st.b[i];if(!p)continue;const r=i>>3,c=i&7,k=p[1],cen=4-(Math.abs(r-3.5)+Math.abs(c-3.5))/2;
    let v=PV[k]+(k=='P'||k=='N'||k=='B'?cen*6:0);if(k=='P')v+=(p[0]=='w'?6-r:r-1)*6;
    s+=p[0]=='w'?v:-v}return s},
  ord(st,m){return(m.x!=null?100:0)+(st.b[m.t]?PV[st.b[m.t][1]]+10:0)+(m.pr?800:0)},
  note(st,m){const p=st.b[m.f];if(m.rk)return m.t>m.f?'O-O':'O-O-O';
    return(p[1]=='P'?'':p[1])+sq(m.f)+(st.b[m.t]||m.x!=null?'x':'-')+sq(m.t)+(m.pr?'='+m.pr:'')},
  glyph(p){return`<span class="pc ${p[0]}">${GL[p[1]]}\uFE0E</span>`},
  col(p){return p[0]},n0:16
};

/* ---------- CHECKERS ENGINE (Russian draughts) ---------- */
const CK={
  d:[0,3,5],
  init(){const b=Array(64).fill(null);for(let i=0;i<64;i++){const r=i>>3,c=i&7;if((r+c)%2){if(r<3)b[i]='b';else if(r>4)b[i]='w'}}return{b,t:'w',hm:0}},
  jumps(b,f,king,t,cps){const o=[];
    for(const[dr,dc]of DG){let r=(f>>3)+dr,c=(f&7)+dc;
      if(king)while(ok(r,c)&&!b[r*8+c]){r+=dr;c+=dc}
      if(!ok(r,c))continue;const s=r*8+c,q=b[s];
      if(!q||q.toLowerCase()==t||cps.includes(s))continue;
      let r2=r+dr,c2=c+dc;
      while(ok(r2,c2)&&!b[r2*8+c2]){o.push([s,r2*8+c2]);if(!king)break;r2+=dr;c2+=dc}}
    return o},
  seqs(b0,f,t){const out=[],b=b0.slice(),king0=b[f]==b[f].toUpperCase(),pr=t=='w'?0:7;b[f]=null;
    const go=(pos,king,cps,path)=>{let any=0;
      for(const[s,l]of CK.jumps(b,pos,king,t,cps)){any=1;go(l,king||(l>>3)==pr,[...cps,s],[...path,l])}
      if(!any&&cps.length)out.push({f,path,caps:cps,t:path[path.length-1]})};
    go(f,king0,[],[]);return out},
  moves(st){const{b,t}=st;const caps=[];
    for(let f=0;f<64;f++)if(b[f]&&b[f].toLowerCase()==t)caps.push(...CK.seqs(b,f,t));
    if(caps.length)return caps;
    const o=[];
    for(let f=0;f<64;f++){const p=b[f];if(!p||p.toLowerCase()!=t)continue;const k=p==p.toUpperCase();
      for(const[dr,dc]of DG){if(!k&&dr!=(t=='w'?-1:1))continue;let r=(f>>3)+dr,c=(f&7)+dc;
        while(ok(r,c)&&!b[r*8+c]){o.push({f,t:r*8+c,path:[r*8+c],caps:[]});if(!k)break;r+=dr;c+=dc}}}
    return o},
  apply(st,m){const b=st.b.slice(),p=b[m.f],pr=st.t=='w'?0:7;b[m.f]=null;m.caps.forEach(s=>{b[s]=null});
    const king=p==p.toUpperCase()||m.path.some(s=>(s>>3)==pr);
    b[m.t]=king?st.t.toUpperCase():p;
    return{b,t:st.t=='w'?'b':'w',hm:(m.caps.length||p==p.toLowerCase())?0:st.hm+1}},
  chk(){return false},
  over(st,ms){if(!ms.length)return{w:st.t=='w'?'b':'w',why:'nomoves'};if(st.hm>=30)return{w:null,why:'draw'};return null},
  ev(st){let s=0;for(let i=0;i<64;i++){const p=st.b[i];if(!p)continue;const r=i>>3,c=i&7,k=p==p.toUpperCase(),w=p.toLowerCase()=='w';
    let v=k?320:100+(w?7-r:r)*6;v+=(3.5-Math.abs(c-3.5))*2;s+=w?v:-v}return s},
  ord(st,m){return m.caps.length},
  note(st,m){return sq(m.f)+(m.caps.length?'x'+m.path.map(sq).join('x'):'-'+sq(m.t))},
  glyph(p){return`<span class="ck ${p.toLowerCase()}">${p==p.toUpperCase()?'♛':''}</span>`},
  col(p){return p.toLowerCase()},n0:12
};

/* ---------- AI (negamax + alpha-beta) ---------- */
function search(G,st,d,a,b){
  if(!d)return G.ev(st)*(st.t=='w'?1:-1);
  const ms=G.moves(st),o=G.over(st,ms);
  if(o)return o.w?-1e5-d:0;
  ms.sort((x,y)=>G.ord(st,y)-G.ord(st,x));
  let best=-Infinity;
  for(const m of ms){const v=-search(G,G.apply(st,m),d-1,-b,-a);if(v>best)best=v;if(best>a)a=best;if(a>=b)break}
  return best}
function pick(G,st,lv){
  const ms=G.moves(st);
  if(lv==1){const c=ms.filter(m=>G.ord(st,m)>0),pool=(c.length&&Math.random()<.5)?c:ms;return pool[Math.floor(Math.random()*pool.length)]}
  const d=G.d[lv],noise=lv==2?25:3;let bm=ms[0],bv=-Infinity;
  for(const m of ms){const v=-search(G,G.apply(st,m),d-1,-Infinity,Infinity)+Math.random()*noise;if(v>bv){bv=v;bm=m}}
  return bm}

/* ---------- game controller ---------- */
let G=CH,gname='chess',st,hist=[],notes=[],legal=[],sel=null,last=null,over=false,busy=false,gid=0,clocks={w:600,b:600},cur='home';

function show(v){cur=v;$$('.view').forEach(e=>e.classList.toggle('on',e.id==v));
  $$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==v));window.scrollTo(0,0)}
function openGame(g){gname=g;G=g=='chess'?CH:CK;show('game');$('#gt').textContent=T(g);newGame()}
function newGame(){
  gid++;st=G.init();hist=[];notes=[];sel=null;last=null;over=false;busy=false;
  clocks={w:S.time*60,b:S.time*60};legal=G.moves(st);closeModal();
  $('#variant').textContent=gname=='checkers'?T('variant'):'';
  $('#mode').value=S.mode;$('#lvl').value=S.level;$('#tm').value=S.time;
  $('#lvlrow').style.display=S.mode=='pvc'?'':'none';
  render(false);panel()}

function render(anim){
  const B=$('#board');B.className='board '+gname;
  const inChk=G.chk(st);let h='';
  for(let i=0;i<64;i++){const r=i>>3,c=i&7,p=st.b[i];let cl='sq '+((r+c)%2?'d':'l');
    if(last&&(i==last.f||i==last.t))cl+=' last';
    if(i==sel)cl+=' sel';
    const mv=sel!=null&&legal.find(x=>x.f==sel&&x.t==i);
    if(mv)cl+=(p||mv.x!=null||(mv.caps&&mv.caps.length))?' cap':' hint';
    if(inChk&&p&&p[1]=='K'&&p[0]==st.t)cl+=' chk';
    h+=`<div class="${cl}" data-i="${i}">${c==0?`<i class="rk">${8-r}</i>`:''}${r==7?`<i class="fl">${'abcdefgh'[c]}</i>`:''}${p?G.glyph(p):''}</div>`}
  B.innerHTML=h;
  if(anim&&last){const el=B.children[last.t].querySelector('.pc,.ck'),fr=B.children[last.f];
    if(el){const a=fr.getBoundingClientRect(),b=B.children[last.t].getBoundingClientRect();
      el.style.transition='none';el.style.transform=`translate(${a.left-b.left}px,${a.top-b.top}px)`;el.getBoundingClientRect();
      el.style.transition='transform .28s ease-out';el.style.transform='none'}}
  panel()}

function fmt(s){s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function panel(){
  if(!st)return;
  const cw=st.b.filter(p=>p&&G.col(p)=='w').length,cb=st.b.filter(p=>p&&G.col(p)=='b').length;
  $('#score').textContent=`${G.n0-cb} : ${G.n0-cw}`;$('#cnt').textContent=notes.length;
  $('#cw').textContent=fmt(clocks.w);$('#cb').textContent=fmt(clocks.b);
  $('#ck-w').classList.toggle('act',!over&&st.t=='w');$('#ck-b').classList.toggle('act',!over&&st.t=='b');
  let s=`${T('turn')}: ${T(st.t=='w'?'white':'black')}`;
  if(!over){if(G.chk(st))s+=' — '+T('check');if(legal.length&&legal[0].caps&&legal[0].caps.length)s+=' — '+T('mustcap');
    if(busy)s+=' …'}
  $('#status').textContent=over?$('#status').textContent:s;
  const h=$('#hist');h.innerHTML=notes.map((n,i)=>`<span>${i%2?'':(i/2+1)+'.'} ${n}</span>`).join('');h.scrollTop=h.scrollHeight}

$('#board').addEventListener('click',e=>{const q=e.target.closest('.sq');if(q)tap(+q.dataset.i)});
function tap(i){
  if(over||busy||!st||(S.mode=='pvc'&&st.t!='w'))return;
  if(sel!=null){const ms=legal.filter(m=>m.f==sel&&m.t==i);
    if(ms.length){if(ms.length>1&&ms[0].pr)return askPromo(ms);return play(ms[0])}}
  sel=(i!=sel&&st.b[i]&&legal.some(m=>m.f==i))?i:null;render(false)}

function askPromo(ms){
  const c=st.t;modal(`<h2>${T('promo')}</h2><div class="pr">${['Q','R','B','N'].map(q=>`<button data-q="${q}"><span class="pc ${c}" style="font-size:2.4rem">${GL[q]}\uFE0E</span></button>`).join('')}</div>`);
  $$('#mb [data-q]').forEach(b=>b.onclick=()=>{closeModal();play(ms.find(m=>m.pr==b.dataset.q))})}

function play(m){
  const my=gid;
  let note=G.note(st,m);const was=!!st.b[m.t]||m.x!=null||(m.caps&&m.caps.length);
  hist.push({st,n:notes.length,last,cl:{...clocks}});
  st=G.apply(st,m);last={f:m.f,t:m.t};sel=null;
  legal=G.moves(st);const o=G.over(st,legal);
  if(o&&o.why=='checkmate')note+='#';else if(G.chk(st))note+='+';
  notes.push(note);snd(was?220:420,was?.14:.08);
  render(true);
  if(o)return finish(o.w,o.why);
  if(S.mode=='pvc'&&st.t=='b'){busy=true;panel();
    setTimeout(()=>{if(my!=gid||over)return;const mm=pick(G,st,S.level);busy=false;play(mm)},380)}}

function undo(){
  if(!hist.length||busy)return;
  do{const e=hist.pop();st=e.st;notes.length=e.n;last=e.last;clocks=e.cl}while(S.mode=='pvc'&&st.t!='w'&&hist.length);
  over=false;sel=null;legal=G.moves(st);closeModal();render(false)}

function finish(w,why){
  over=true;busy=false;
  const key=w==null?'draw':S.mode=='pvc'?(w=='w'?'win':'lose'):(w=='w'?'whiteWin':'blackWin');
  const R=getR();R.push({g:gname,m:S.mode,l:S.level,r:key,n:notes.length,d:Date.now()});
  try{localStorage.setItem('cc_r',JSON.stringify(R.slice(-200)))}catch(e){}
  const em={win:'🏆',whiteWin:'🏆',blackWin:'🏆',lose:'💔',draw:'🤝'}[key];
  $('#status').textContent=T(key)+' — '+T(why);panel();
  if(key=='win'||key=='whiteWin'||key=='blackWin'){snd(523,.15);setTimeout(()=>snd(659,.15),150);setTimeout(()=>snd(784,.3),300)}else snd(180,.5,'sawtooth');
  setTimeout(()=>{if(over)modal(`<span class="em">${em}</span><h2>${T(key)}</h2><p class="mut">${T(why)}</p><div class="btns"><button class="pri" id="pa">${T('again')}</button><button id="cl">${T('close')}</button></div>`,
    ()=>{$('#pa').onclick=newGame;$('#cl').onclick=closeModal})},450)}

function modal(h,cb){$('#mb').innerHTML=h;$('#modal').classList.add('on');if(cb)cb()}
function closeModal(){$('#modal').classList.remove('on')}
$('#modal').addEventListener('click',e=>{if(e.target.id=='modal'&&over)closeModal()});

setInterval(()=>{
  if(cur!='game'||over||!st||$('#modal').classList.contains('on'))return;
  clocks[st.t]--;
  if(clocks[st.t]<=0){clocks[st.t]=0;finish(st.t=='w'?'b':'w','timeout')}
  $('#cw').textContent=fmt(clocks.w);$('#cb').textContent=fmt(clocks.b)},1000);

/* ---------- pages ---------- */
function renderRes(){
  const R=getR();let h=`<h2>${T('results')}</h2>`;
  if(!R.length)h+=`<p class="mut">${T('none')}</p>`;
  else{
    const pv=R.filter(r=>r.m=='pvc'),w=pv.filter(r=>r.r=='win').length,l=pv.filter(r=>r.r=='lose').length,d=R.filter(r=>r.r=='draw').length;
    h+=`<div class="sum"><div><b>${w}</b>${T('wins')}</div><div><b>${l}</b>${T('losses')}</div><div><b>${d}</b>${T('draws')}</div></div>
    <table><tr><th>${T('game')}</th><th>${T('mode')}</th><th>${T('res')}</th><th>${T('count')}</th></tr>${R.slice(-15).reverse().map(r=>`<tr><td>${T(r.g)}</td><td>${T(r.m)}${r.m=='pvc'?' · '+T(['','easy','medium','hard'][r.l]):''}</td><td>${T(r.r)}</td><td>${r.n}</td></tr>`).join('')}</table>
    <p><button id="clr">${T('clear')}</button></p>`}
  $('#rs-list').innerHTML=h;const c=$('#clr');if(c)c.onclick=()=>{try{localStorage.removeItem('cc_r')}catch(e){}renderRes()}}
function renderSet(){
  const sg=(a,f)=>`<div class="seg">${a.map(f).join('')}</div>`;
  $('#set').innerHTML=`<div class="row"><label>${T('lang')}</label>${sg(['O‘zbekcha','Русский','English'],(n,i)=>`<button data-lang="${i}" class="${S.lang==i?'on':''}">${n}</button>`)}</div>
  <div class="row"><label>${T('theme')}</label>${sg(['light','dark'],t=>`<button data-th="${t}" class="${S.theme==t?'on':''}">${t=='light'?'☀':'☾'} ${T(t)}</button>`)}</div>
  <div class="row"><label>${T('sound')}</label>${sg([1,0],v=>`<button data-snd="${v}" class="${S.sound==v?'on':''}">${v?'🔊':'🔇'}</button>`)}</div>
  <div class="row"><label>${T('time')}</label>${sg([3,5,10,15,30],v=>`<button data-tm="${v}" class="${S.time==v?'on':''}">${v} ${T('min')}</button>`)}</div>`}
$('#set').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.lang!=null)S.lang=+d.lang;if(d.th)S.theme=d.th;if(d.snd!=null)S.sound=+d.snd;if(d.tm)S.time=+d.tm;save();applyAll();if(d.tm&&st)newGame()});

function applyAll(){
  document.body.dataset.theme=S.theme;document.documentElement.lang=['uz','ru','en'][S.lang];
  $$('[data-t]').forEach(e=>{e.textContent=T(e.dataset.t)});
  $$('#tm option').forEach(o=>{o.textContent=o.value+' '+T('min')});
  $('#lg').value=S.lang;$('#bt').textContent=S.theme=='dark'?'☾':'☀';$('#bs').textContent=S.sound?'🔊':'🔇';
  $('#rl').innerHTML=`<h2>${T('chess')}</h2><p>${T('rc')}</p><h2>${T('checkers')}</h2><p>${T('rk')}</p>`;
  $('#gt').textContent=T(gname);$('#variant').textContent=gname=='checkers'?T('variant'):'';
  $('#mode').value=S.mode;$('#lvl').value=S.level;$('#tm').value=S.time;$('#lvlrow').style.display=S.mode=='pvc'?'':'none';
  renderSet();renderRes();if(st){panel();if(over)$('#status').textContent=$('#status').textContent}}

/* ---------- wiring ---------- */
$$('#nav button').forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(v=='chess'||v=='checkers')openGame(v);else{show(v);if(v=='results')renderRes()}});
$$('.card').forEach(c=>c.onclick=()=>openGame(c.dataset.g));
$('.logo').onclick=()=>show('home');$('.logo').style.cursor='pointer';
$('#lg').onchange=e=>{S.lang=+e.target.value;save();applyAll()};
$('#bt').onclick=()=>{S.theme=S.theme=='dark'?'light':'dark';save();applyAll()};
$('#bs').onclick=()=>{S.sound=S.sound?0:1;save();applyAll();snd(500)};
$('#mode').onchange=e=>{S.mode=e.target.value;save();newGame()};
$('#lvl').onchange=e=>{S.level=+e.target.value;save();newGame()};
$('#tm').onchange=e=>{S.time=+e.target.value;save();renderSet();newGame()};
$('#rs').onclick=newGame;$('#un').onclick=undo;
applyAll();show('home');
