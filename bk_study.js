/* 分生導讀：名詞小卡、英文發音、每節國考題、本章測驗、🎧 聽讀（沿用生化導讀的程式） */

/* 生化導讀共用：名詞小卡、英文發音、每節國考題（作答＋紀錄）、本章測驗 */
var L='ABCD',M={};D.forEach(function(d){M[d.id]=d});
var KEY='mbk-'+CH_NO,S={},W={},H=[];
try{S=JSON.parse(localStorage.getItem(KEY)||'{}');W=JSON.parse(localStorage.getItem(KEY+'-last')||'{}');H=JSON.parse(localStorage.getItem(KEY+'-tests')||'[]')}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem(KEY+'-last',JSON.stringify(W));localStorage.setItem(KEY+'-tests',JSON.stringify(H))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- 英文發音（預錄音檔，第一次用時才下載） ---------- */
var RUN=/[A-Za-zα-ωΔ][A-Za-z0-9α-ωΔ'’\-,:\/\.₀-₉⁰-⁹⁺⁻]*(?:\s[A-Za-z0-9α-ωΔ][A-Za-z0-9α-ωΔ'’\-,:\/\.₀-₉⁰-⁹⁺⁻]*)*/g;
function trimRun(w){return w.replace(/^[\s,.:\/\-]+|[\s,.:\/\-]+$/g,'')}
function enw(s){s=String(s);var out='',last=0;s.replace(RUN,function(m,i){var w=trimRun(m),j=i+m.indexOf(w),k=IDX[w.toLowerCase()];
  if(!k||!w)return m;out+=esc(s.slice(last,j+w.length))+'<button class="sp" data-k="'+k+'" aria-label="發音">🔊<\/button>';last=j+w.length;return m});return out+esc(s.slice(last))}
var audState=0,audWait=[],curA=null;
function loadAud(cb){if(window.MB_AUD)return cb&&cb();if(cb)audWait.push(cb);if(audState)return;audState=1;var sc=document.createElement('script');sc.src='bk_aud.js';
  sc.onload=function(){var w=audWait;audWait=[];w.forEach(function(f){f()})};sc.onerror=function(){audState=0;var w=audWait;audWait=[];w.forEach(function(f){f(true)})};document.head.appendChild(sc)}
/* 🔊 手機（iPhone、LINE 內建瀏覽器）只允許「按下的當下」開始播放：共用一個 Audio，按下時先解鎖，錄音檔一進頁面就先在背景載入 */
var AEL=null,SIL='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABAAAAlgAenp6enp6enp6enp6enp6enp6enp6enp6pqampqampqampqampqampqampqampqamptPT09PT09PT09PT09PT09PT09PT09PT09P/////////////////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCcQAAAAAAAAJY+/rsqgAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
function getA(){if(!AEL){try{AEL=new Audio()}catch(e){}}return AEL}
function playKey(k,btn,done){var a=getA(),ready=!!window.MB_AUD;
  if(a&&!ready){try{a.src=SIL;var q=a.play();if(q&&q.catch)q.catch(function(){})}catch(e){}}
  if(!ready&&btn){btn.classList.add('play')}
  loadAud(function(){var A=window.MB_AUD,b=A&&A[k];
  if(!b){if(btn)btn.classList.remove('play');if(k&&k.slice(0,2)==='t:'&&window.speechSynthesis){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(k.slice(2));u.lang='en-US';u.rate=.9;if(btn)btn.classList.add('play');u.onend=u.onerror=function(){if(btn)btn.classList.remove('play');if(done)done()};speechSynthesis.speak(u);return}catch(_){}}if(done)done();return}
  document.querySelectorAll('.sp.play,.say.play').forEach(function(x){if(x!==btn)x.classList.remove('play')});
  if(!a){a=new Audio()}try{a.pause()}catch(e){}curA=a;if(btn)btn.classList.add('play');
  var fin=function(){a.onended=a.onerror=null;if(btn)btn.classList.remove('play');if(done){var d=done;done=null;d()}};
  a.onended=a.onerror=fin;a.src='data:audio/mpeg;base64,'+b;try{a.currentTime=0}catch(e){}var p=a.play();if(p&&p.catch)p.catch(fin)})}
/* 錄音檔先在背景載入，第一次按就有聲音 */
(function(){var go=function(){setTimeout(function(){loadAud()},400)};if(document.readyState==='complete')go();else window.addEventListener('load',go)})();
/* 內文的 <i class="en-term"> 和 名詞小卡英文：加上 🔊 */
function addSay(root){(root||document).querySelectorAll('i.en-term').forEach(function(el){if(el.dataset.done)return;el.dataset.done=1;el.innerHTML=enw(el.textContent)})}

/* ---------- 名詞小卡 ---------- */
var sheet=document.createElement('div');sheet.id='glsheet';sheet.innerHTML='<div class="glbox"><button class="glx" aria-label="關閉">✕<\/button><div class="glin"><\/div><\/div>';document.body.appendChild(sheet);
var GLAB=[['d','白話','n1'],['w','在哪裡','n2'],['f','做什麼','n3'],['e','例子','n4'],['n','名稱由來','n5'],['m','記法','n7']];
function openGl(id){var g=GL[id];if(!g)return;var h='<div class="glt">'+esc(g.t)+'<\/div>';
  GLAB.forEach(function(x){if(g[x[0]])h+='<div class="glrow"><span class="gllab '+x[2]+'">'+x[1]+'<\/span><div>'+enw(g[x[0]])+'<\/div><\/div>'});
  if(g.en){h+='<div class="glrow"><span class="gllab n8">國考英文<\/span><div class="saybar">'+g.en.split(';').map(function(p){var a=p.split('|'),k=IDX[a[0].toLowerCase()];
    return '<button class="say"'+(k?' data-k="'+k+'"':'')+'>'+esc(a[0])+(k?' 🔊':'')+' <small class="sayzh">'+esc(a[1]||'')+'<\/small><\/button>'}).join('')+'<\/div><\/div>'}
  sheet.querySelector('.glin').innerHTML=h;sheet.classList.add('show');sheet.dataset.id=id}
function closeGl(){sheet.classList.remove('show')}

/* ---------- 每節國考題 ---------- */
function expHtml(d,p){var ok=d.a.indexOf(p)>=0;
  return '<div class="exp"><div class="v '+(ok?'ok':'no')+'">'+(ok?'答對了':'答錯了，正確答案是 '+d.a.split('').join('、'))+'<\/div><p>'+enw(d.e)+'<\/p><ul>'+d.x.map(function(s){return '<li>'+enw(s)+'<\/li>'}).join('')+'<\/ul>'
   +(d.g&&d.g.length?'<div class="glz"><b>英文中譯<\/b>：'+d.g.map(function(g){return enw(g[0])+' ＝ '+esc(g[1])}).join('；')+'<\/div>':'')
   +(d.w?'<div class="warn">註：'+enw(d.w)+'<\/div>':'')+'<\/div>'}
function qHtml(d,p){var h='<div class="lb">'+esc(d.l)+'<\/div><div class="tp">考點：'+esc(d.t)+'<\/div><div class="st">'+enw(d.q)+'<\/div>'+(d.fig?'<div class="fig">附圖說明（原卷是圖，改寫成文字）：'+enw(d.fig)+'<\/div>':'');
  d.o.forEach(function(o,i){var c='';if(p!==undefined){if(d.a.indexOf(L[i])>=0)c=' ok';else if(L[i]===p)c=' no'}h+='<div class="o'+c+'" role="button" tabindex="0" data-i="'+i+'"><b>'+L[i]+'<\/b>'+enw(o)+'<\/div>'});
  if(p!==undefined)h+=expHtml(d,p);return h}
function draw(el){var d=M[el.dataset.id],p=S[d.id];el.innerHTML=qHtml(d,p);el.classList.toggle('done',p!==undefined);el.classList.toggle('wrong',W[d.id]===false)}
function secCount(){document.querySelectorAll('.qs').forEach(function(box){var qs=box.querySelectorAll('.q'),n=0,c=0;qs.forEach(function(q){var p=S[q.dataset.id];if(p!==undefined){n++;if(M[q.dataset.id].a.indexOf(p)>=0)c++}});
  var t=box.parentElement.querySelector('.qhead .cnt');if(t)t.textContent=n?'已做 '+n+'／'+qs.length+'，答對 '+c:'共 '+qs.length+' 題'})}
function answer(el,i){var id=el.dataset.id;if(S[id]!==undefined)return;var d=M[id];S[id]=L[i];W[id]=d.a.indexOf(L[i])>=0;save();draw(el);secCount();if(window.mbLis)mbLis.answered(el)}
document.querySelectorAll('main .q[data-id]').forEach(draw);secCount();addSay();

document.addEventListener('click',function(e){
  var sp=e.target.closest('.sp,.say[data-k]');if(sp){e.preventDefault();e.stopPropagation();playKey(sp.dataset.k,sp);return}
  var g=e.target.closest('[data-gl]');if(g&&!e.target.closest('#tm')){e.preventDefault();openGl(g.dataset.gl);return}
  if(e.target.closest('.glx')||e.target===sheet){closeGl();return}
  var o=e.target.closest('main .q .o');if(o){answer(o.closest('.q'),+o.dataset.i);return}
  var r=e.target.closest('.redo');if(r){r.closest('.quiz').querySelectorAll('.q').forEach(function(el){delete S[el.dataset.id];draw(el)});save();secCount();return}
  var tb=e.target.closest('[data-test]');if(tb){Test.open(tb.dataset.test);return}
},true);

/* ---------- 📝 本章測驗 ---------- */
var Test=(function(){var box=document.createElement('div');box.id='tm';box.innerHTML='<div class="in"><\/div>';document.body.appendChild(box);var inn=box.firstChild,cfg={r:'all',n:10},list=[],k=0,ans={};
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
  function pool(){var r=cfg.r;return D.filter(function(d){if(r==='all')return true;if(r==='wrong')return W[d.id]===false;if(r==='todo')return S[d.id]===undefined;return d.s===r})}
  function rname(r){if(r==='all')return '本章全部';if(r==='wrong')return '答錯過的';if(r==='todo')return '還沒做過的';return r+' '+(SECN[r]||'')}
  function top(t){return '<div class="top"><b>'+t+'<\/b><button data-x="close">✕ 關閉<\/button><\/div>'}
  function setup(){var h=top('📝 '+CH_TITLE+' 測驗')+'<p class="lead2">一題一題作答，答錯會馬上看到說明；做完會記錄分數。<\/p><h4>範圍<\/h4><div class="pick" data-g="r">';
    [['all','本章全部'],['wrong','只考答錯過的'],['todo','還沒做過的']].forEach(function(x){h+='<button data-v="'+x[0]+'"'+(cfg.r===x[0]?' class="on"':'')+'>'+x[1]+'<\/button>'});
    h+='<\/div><div class="pick" data-g="r">';Object.keys(SECN).forEach(function(s){h+='<button data-v="'+s+'"'+(cfg.r===s?' class="on"':'')+'>'+s+' '+SECN[s]+'<\/button>'});
    h+='<\/div><h4>題數<\/h4><div class="pick" data-g="n">';[10,20,0].forEach(function(n){h+='<button data-v="'+n+'"'+(cfg.n===n?' class="on"':'')+'>'+(n?n+' 題':'全部')+'<\/button>'});
    var P=pool().length;h+='<\/div><p class="lead2">這個範圍有 <b>'+P+'<\/b> 題，順序會打亂。<\/p><button class="go" data-x="start"'+(P?'':' disabled')+'>開始測驗<\/button>';
    if(H.length){h+='<h4>成績紀錄<\/h4><table class="hist">';H.slice(-20).reverse().forEach(function(x){h+='<tr><td>'+x.d+'<\/td><td>'+esc(x.r)+'<\/td><td><b>'+x.c+'／'+x.n+'<\/b>（'+Math.round(x.c/x.n*100)+' 分）<\/td><\/tr>'});h+='<\/table><p><button class="redo2" data-x="clrh">清除成績紀錄<\/button><\/p>'}
    inn.innerHTML=h}
  function show(){var d=list[k],p=ans[d.id];var h=top('第 '+(k+1)+'／'+list.length+' 題')+'<div class="tprog"><i style="width:'+(k/list.length*100)+'%"><\/i><\/div><div class="q" data-id="'+d.id+'">'+qHtml(d,p)+'<\/div>';
    if(p!==undefined)h+='<button class="go" data-x="next">'+(k+1<list.length?'下一題 →':'看成績')+'<\/button>';inn.innerHTML=h;box.scrollTop=0}
  function finish(){var c=0,wr=[];list.forEach(function(d){if(d.a.indexOf(ans[d.id])>=0)c++;else wr.push(d)});var t=new Date(),ds=(t.getMonth()+1)+'/'+t.getDate()+' '+('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2);
    H.push({d:ds,r:rname(cfg.r),n:list.length,c:c});if(H.length>100)H=H.slice(-100);save();
    var h=top('測驗結果')+'<div class="score">'+c+'／'+list.length+'<\/div><p style="text-align:center">'+Math.round(c/list.length*100)+' 分　'+esc(rname(cfg.r))+'<\/p>';
    if(wr.length)h+='<h4>答錯的題目（點一下看說明）<\/h4><ol class="wl">'+wr.map(function(d){return '<li><a href="#" data-w="'+d.id+'">'+esc(d.l)+'：'+esc(d.t)+'<\/a><\/li>'}).join('')+'<\/ol><button class="go" data-x="retry">只重考這 '+wr.length+' 題<\/button>';
    else h+='<p style="text-align:center">全部答對！<\/p>';h+='<button class="go gray" data-x="setup">回到測驗設定<\/button>';inn.innerHTML=h;box.scrollTop=0;list._wr=wr}
  box.addEventListener('click',function(e){var b=e.target.closest('button,a,.o');if(!b||b.classList.contains('sp'))return;
    var g=b.parentElement&&b.parentElement.dataset.g;if(g){cfg[g]=g==='n'?+b.dataset.v:b.dataset.v;setup();return}
    var x=b.dataset.x;
    if(x==='close'){box.classList.remove('show');document.body.style.overflow='';document.querySelectorAll('main .q[data-id]').forEach(draw);secCount();return}
    if(x==='start'){list=shuffle(pool().slice());if(cfg.n)list=list.slice(0,cfg.n);k=0;ans={};show();return}
    if(x==='next'){k++;if(k<list.length)show();else finish();return}
    if(x==='retry'){list=shuffle(list._wr.slice());k=0;ans={};show();return}
    if(x==='setup'){setup();return}
    if(x==='clrh'){if(confirm('清除這一章的測驗成績紀錄？')){H=[];save();setup()}return}
    if(b.dataset.w){e.preventDefault();var d=M[b.dataset.w],div=b.parentElement.querySelector('.q');if(div){div.remove();return}div=document.createElement('div');div.className='q';div.innerHTML=qHtml(d,ans[d.id]);b.parentElement.appendChild(div);return}
    if(b.classList.contains('o')){var d2=list[k];if(ans[d2.id]!==undefined)return;var p=L[+b.dataset.i];ans[d2.id]=p;W[d2.id]=d2.a.indexOf(p)>=0;if(S[d2.id]===undefined)S[d2.id]=p;save();show()}});
  return {open:function(r){cfg.r=r||'all';box.classList.add('show');document.body.style.overflow='hidden';setup()}}})();

/* 🎧 聽讀：參考《人體生理學導讀》的聽讀模式。整頁連續念；按 🎤 可以打斷說指令；國考題照原文念（英文用英文發音）。 */
(function(){
  var ss=window.speechSynthesis,SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  var segs=[],cur=-1,state='off',rate=1,voice=null,voiceName='',cont=true,qmode='auto',micOn=true,rec=null,recTries=0,queue=[],afterSpeak=null,gapT=null,asked=false,wake=null,bar=null,waitQ=null;
  try{rate=+localStorage.getItem('mbLisRate')||1;cont=localStorage.getItem('mbLisCont')!=='0';qmode=localStorage.getItem('mbLisQ')||'auto';voiceName=localStorage.getItem('mbLisVoice')||'';micOn=localStorage.getItem('mbLisMic')!=='0'}catch(_){}
  function st(k,v){try{localStorage.setItem(k,v)}catch(_){}}

  /* ---------- 文字轉成念的句子 ---------- */
  var MAP=[[/NADH\s*[＋+]\s*H\+/g,'NADH 加氫離子'],[/NADP\+/g,'NADP'],[/NAD\+/g,'NAD'],[/Na\+/g,'鈉離子'],[/K\+/g,'鉀離子'],[/H\+/g,'氫離子'],[/NAD⁺/g,'NAD'],[/NADP⁺/g,'NADP'],[/Na⁺\/K⁺/g,'鈉鉀'],[/Na⁺/g,'鈉離子'],[/K⁺/g,'鉀離子'],[/Ca²⁺/g,'鈣離子'],[/Mg²⁺/g,'鎂離子'],[/Fe²⁺/g,'亞鐵離子'],[/Zn²⁺/g,'鋅離子'],[/Mn²⁺/g,'錳離子'],[/Cu²⁺/g,'銅離子'],[/Fe³⁺/g,'三價鐵離子'],[/Cl⁻/g,'氯離子'],[/H⁺/g,'氫離子'],[/HCO₃⁻/g,'碳酸氫根'],
    [/CO₂/g,'二氧化碳'],[/H₂O₂/g,'過氧化氫'],[/H₂O/g,'水'],[/PO₂/g,'氧分壓'],[/O₂/g,'氧氣'],[/NH₃/g,'氨'],[/COO⁻/g,'羧酸根'],[/–COOH|-COOH/g,'羧基'],[/–OH|-OH/g,'羥基'],[/–SH|-SH/g,'硫醇基'],
    [/M⁻¹s⁻¹/g,'每莫耳每秒'],[/s⁻¹|sec⁻¹/g,'每秒'],[/mol\/L/g,'莫耳每公升'],[/kJ\/mol/g,'千焦耳每莫耳'],[/mmHg/g,'毫米汞柱'],[/\bmL\b/g,'毫升'],[/°C/g,'度'],
    [/⇌/g,'可逆變成'],[/→/g,'，變成'],[/←/g,'，來自'],[/↑/g,'增加'],[/↓/g,'減少'],[/≈|≒/g,'約'],[/＞|>/g,'大於'],[/＜|\x3c/g,'小於'],[/(\d)\s*[–\-～~]\s*(\d)/g,'$1到$2'],[/×/g,'乘以'],[/÷/g,'除以'],[/＋/g,'加'],[/＝|=/g,'等於'],[/／/g,'或'],[/\bvs\.?\b/gi,'相對於'],
    [/α/g,'阿法'],[/β/g,'貝塔'],[/γ/g,'伽瑪'],[/δ/g,'德爾塔'],[/ω/g,'歐米伽'],[/Δ/g,'德爾塔'],[/′/g,'撇'],
    [/[₀-₉]/g,function(c){return '0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(c)]}],[/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,function(c){return '0123456789'['⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)]}],[/[⁺⁻]/g,''],
    [/[✓]/g,'對，'],[/[✕]/g,'錯，'],[/💡|📌|⚠|🔊|•|·/g,''],[/[|｜]/g,'，']];
  // 講義（非考題）：括號裡全是英文就略過，其他括號改成逗號
  function sayNote(t){for(var g=0;g<3;g++)t=t.replace(/[（(]([^（）()]*)[）)]/g,function(m,x){x=x.trim();if(!/[一-鿿]/.test(x))return '';if(/^第\s*\d+[\s\d、，,–\-～至和與及]*[章節張頁]|^[圖表]\s*\d|^(見|參見|參考|詳見|復習)|^\d+(\.\d+)+(\s|$)|^\d+(\.\d+)+節/.test(x))return ''/*xref*/;return '，'+x+'，'});
    return fix(t)}
  // 考題：照原文念，括號改成停頓
  function sayExam(t){t=t.replace(/([\u4e00-\u9fff])\s*[（(]\s*[A-Za-z][A-Za-z0-9\s\-,.'’]*[）)]/g,'$1').replace(/[（(]/g,'，').replace(/[）)]/g,'，');return fix(t)}
  function fix(t){t=t.replace(/([圖表])\s*(\d+)\s*[-–]\s*(\d+)/g,'$1 $2 之 $3').replace(/第\s*(\d+)\s*[-–]\s*(\d+)\s*節/g,'第 $1 之 $2 節').replace(/[–\-]?NH₃⁺/g,'銨基').replace(/[–\-]NH₂/g,'胺基').replace(/\s*([→⇌←])\s*/g,'$1').replace(/[（）()]/g,'，').replace(/[—―]+/g,'，');MAP.forEach(function(p){t=t.replace(p[0],p[1])});
    t=t.replace(/[，、]\s*。/g,'。').replace(/([？！。；])\s*[。，]/g,'$1');return t.replace(/，\s*([。；：！？、」])/g,'$1').replace(/(，\s*){2,}/g,'，').replace(/^[，、\s]+/,'').replace(/\s+/g,' ').trim()}
  function tidy(t){return t.replace(/[，、]\s*。/g,'。').replace(/([？！。；])\s*[。，]+/g,'$1').replace(/。{2,}/g,'。')}
  function plain(el){var c=el.cloneNode(true);c.querySelectorAll('.dup,.sp,.sp2,.web,.en-term,.en,.h3en,.src,button,svg').forEach(function(x){x.remove()});c.querySelectorAll('br').forEach(function(x){x.replaceWith(plain.br||' ')});return c.textContent}

  /* ---------- 把整頁切成一段一段（參考人體生理學導讀） ---------- */
  var NUM='一二三四五六七八九十';
  var SEL='.ansb,h2,.lead>div,.lead,.oneline,.think,.bridge,h3,p,li,.eg,.nut,.warn,.exam,.mn,.calc,tr,figcaption,.path .step,.path .arr,.q[data-id]';
  function rowText(tr){var cs=[].filter.call(tr.cells,function(c){return !c.classList.contains('dup')});if(!cs.length||[].every.call(cs,function(c){return c.tagName==='TH'}))return '';var tb=tr.closest('table'),hd=tb.rows[0],lab=[].map.call(hd.cells,function(c){return sayNote(plain(c).replace(/[（(][^）)]*[）)]/g,''))});
    var first=tr===tb.rows[1];var NOLAB=/^(補充|備註|說明|其他|註|附註|重點|特點|考點|提醒|記法|例子|舉例|臨床意義|意義|備考)$/,vs=[].map.call(cs,function(c){return sayNote(plain(c)).replace(/[。，；\s]+$/,'')}),name=vs[0],out='',l1=true;vs.slice(1).forEach(function(v,j){if(!v||/^[-—–－✕×]$/.test(v))return;var L=(lab[j+1]||'').replace(/[，。\s]+$/,'');if(!L||vs.length<=2){out+=(out?'；':(name?name+'，':''))+v;return}if(NOLAB.test(L)){out+=(out?'。':(name?name+'，':''))+v;return}var lb=/^(作用|功能)$/.test(L)?'主要'+L:L;if(l1&&!out){out=(name?name+'的':'')+lb+'是'+v;l1=false}else out+=(out?'，':'')+lb+'是'+v});return ((first?'我們用表格整理一下。':'')+(out||name)+'。').replace(/。，/g,'，').replace(/。{2,}/g,'。')}
  function lisKey(el){var x=plain(el).replace(/\s/g,'');return el.tagName+'|'+x.slice(0,28)+'|'+x.length}window.__lisCollect2=function(){var L=window.LIS_SC;window.LIS_SC=null;var r=collect().map(function(s){return {sig:lisKey(s.el),tag:s.el.tagName,cls:String(s.el.className),sec:(s.el.closest('section')||{}).id||'',text:s.text,kind:s.kind}});window.LIS_SC=L;return r};
  function collect(){var out=[],main=document.querySelector('main'),h3n=0,pn=0;
    var all=[].slice.call(main.querySelectorAll(SEL)).filter(function(el){return !el.closest('nav.toc,.qhead,.sum ~ ul,#tm')&&!(el.closest('.q')&&!el.classList.contains('q'))&&!(el.tagName==='P'&&el.closest('li,td,.eg,.nut,.warn,.lead,.sum'))&&!(el.tagName==='LI'&&el.closest('.q'))});
    all=all.filter(function(el){return !(el.matches('.lead')&&el.querySelector('div'))});var set=new Set(all);
    all=all.filter(function(el){var inner=el.querySelectorAll(SEL);for(var i=0;i<inner.length;i++)if(set.has(inner[i])&&inner[i]!==el&&!el.classList.contains('q'))return false;return true});
    all.forEach(function(el,idx){var t='',kind='n',tag=el.tagName;
      if(tag==='H2'){var no=el.querySelector('.no');var c=el.cloneNode(true);var n0=c.querySelector('.no');if(n0)n0.remove();var ti=sayNote(plain(c));
        if(/本章地圖/.test(ti))t='我們先看這一章的地圖。';else if(/重點整理/.test(ti))t='最後，我們把這一章的重點整理一下。';else t=no?'好，我們進入第 '+no.textContent.trim()+' 節，'+ti+'。':'我們來看，'+ti+'。'}
      else if(el.matches('.lead>div')){var c2=el.cloneNode(true);c2.querySelectorAll('.lt').forEach(function(x){var q=x.textContent.trim();x.textContent=/^這節要說明什麼/.test(q)?'這一節要講什麼呢？':/^為什麼/.test(q)?q.replace(/？?$/,'？'):q+'，'});t=sayNote(c2.textContent)}
      else if(el.matches('.lead'))t=sayNote(plain(el).replace(/^破題\s*/,''));
      else if(el.matches('.oneline'))t='簡單講一句話，'+sayNote(plain(el));
      else if(el.matches('.think'))t='先想一個問題喔，'+sayNote(plain(el));
      else if(tag==='H3'){var ti3=sayNote(plain(el)).replace(/\s+[A-Za-z][\x00-\x7F’'–—]*$/,'');t=['接下來看「'+ti3+'」。','再來講「'+ti3+'」。','下一個重點，「'+ti3+'」。','我們來看「'+ti3+'」。'][h3n++%4]}
      else if(el.matches('p.core'))t='先講重點，'+sayNote(plain(el));
      else if(tag==='P'){t=sayNote(plain(el));if(/^V₀|^1\/V₀|^E ＋/.test(plain(el).trim()))t='公式是，'+t}
      else if(tag==='LI'){var list=el.parentElement,items=[].filter.call(list.children,function(x){return x.tagName==='LI'}),k=items.indexOf(el),n=items.length;
        t=(n<2?'':k===0?(n>=3?'分幾點來說。首先，':''):k===n-1?'最後，':['再來，','另外，','還有，'][k%3])+sayNote(plain(el))}
      else if(el.matches('.eg,.nut,.warn')){var bt=el.querySelector('b.t'),lb=bt?bt.textContent.trim():'',c3=el.cloneNode(true);var b3=c3.querySelector('b.t');if(b3)b3.remove();
        t=(/易混淆/.test(lb)?'這裡很容易搞混喔，':/營養連結/.test(lb)?'跟營養學連起來看，':/算算看/.test(lb)?'我們來算算看，':/考試/.test(lb)?'考試怎麼考呢？':lb?lb+(/[？?]$/.test(lb)?'':'，'):'')+sayNote(plain(c3).replace(/^[：:]\s*/,''))}
      else if(tag==='TR')t=rowText(el);
      else if(tag==='FIGCAPTION')t='我們看一下圖，'+sayNote(plain(el));
      else if(el.matches('.path .step')){plain.br='。';t=sayNote(plain(el).replace(/^(\d\.\d)/,'第 $1 節，'));plain.br=''}
      else if(el.matches('.path .arr'))t='接著，'+sayNote(plain(el).replace(/^[\s↓]+/,''));
      else if(el.classList.contains('q'))kind='q';
      if(kind!=='q'&&window.LIS_SC){var _k=lisKey(el);if(LIS_SC[_k]!=null)t=LIS_SC[_k]}if(kind==='q'||t.replace(/[，。\s]/g,'').length>1)out.push({el:el,kind:kind,text:t,sig:el.dataset.id||(tag+'|'+plain(el).replace(/\s/g,'').slice(0,24))})});
    return out}
  function qIntro(d){var m=d.l.match(/^(\d+)-(\d)\s*(營養學)?\s*第\s*(\d+)\s*題/);return '我們來做國考題。'+(m?m[1]+' 年第'+NUM[+m[2]-1]+'次'+(m[3]?'營養學':'')+'，第 '+m[4]+' 題。':'')}
  function qText(d){var t=sayExam(d.q)+'。';if(d.fig)t+='附圖說明，'+sayNote(d.fig)+'。';d.o.forEach(function(o,i){t+='選項 '+'ABCD'[i]+'，'+sayExam(o)+'。'});return tidy(t)}
  function expText(d,p){var ok=p===undefined?null:d.a.indexOf(p)>=0;var t=(ok===null?'':(ok?'答對了！':'答錯了喔。'))+'正確答案是 '+d.a.split('').join('、')+'。'+sayNote(d.e)+'。';
    var neg=/錯誤|不正確|有誤|不是|不屬於|除外|不會|無法|不能|何者非|不符/.test(d.q||'');d.x.forEach(function(x){var m=x.match(/^([ABCD])\s*([✓✕])\s*(.*)$/);if(m)t+='選項 '+m[1]+(neg?(m[2]==='✓'?'，是答案，':'，不是答案，'):(m[2]==='✓'?'，對，':'，錯，'))+sayNote(m[3])+'。'});
    if(d.w)t+='特別注意，'+sayNote(d.w)+'。';return tidy(t)}

  /* ---------- 說話（中文用中文聲音，英文優先用錄好的發音） ---------- */
  function zhVoices(){var v=(ss&&ss.getVoices())||[];var tw=v.filter(function(x){return /zh[-_]TW|cmn[-_]Hant|zh[-_]Hant/i.test(x.lang)}),ot=v.filter(function(x){return /^(zh|cmn)/i.test(x.lang)&&tw.indexOf(x)<0});
    var g=function(x){return /Natural|Neural|Online|Premium|Enhanced/i.test(x.name)?0:/Google/i.test(x.name)?1:2};return tw.sort(function(a,b){return g(a)-g(b)}).concat(ot.sort(function(a,b){return g(a)-g(b)}))}
  function pickVoice(){var z=zhVoices();voice=(voiceName&&z.filter(function(x){return x.name===voiceName})[0])||z[0]||null}
  var enV=null;function pickEn(){var v=(ss&&ss.getVoices())||[];enV=v.filter(function(x){return /^en[-_]US/i.test(x.lang)&&/Google|Samantha|Aria|Jenny/i.test(x.name)})[0]||v.filter(function(x){return /^en[-_]US/i.test(x.lang)})[0]||v.filter(function(x){return /^en/i.test(x.lang)})[0]||null}
  if(ss){pickVoice();if(ss.addEventListener)ss.addEventListener('voiceschanged',pickVoice);else ss.onvoiceschanged=pickVoice}
  var RUN=/[A-Za-zα-ωΔ][A-Za-z0-9α-ωΔ'’\-,:\/\.₀-₉⁰-⁹⁺⁻]*(?:\s[A-Za-z0-9α-ωΔ][A-Za-z0-9α-ωΔ'’\-,:\/\.₀-₉⁰-⁹⁺⁻]*)*/g;
  function spell(w){return w.split(/\s+/).map(function(x){var up=(x.match(/[A-Z]/g)||[]).length;return (up>=2||(/\d/.test(x)&&up>=1))&&x.length<=8?x.replace(/-/g,'').split('').join(' '):x}).join(' ')}
  function pieces(t){var out=[];if(window.ZH_FIX)window.ZH_FIX.forEach(function(p){t=t.replace(p[0],p[1])});
t.split(/(?<=[。！？；])/).forEach(function(p){p=p.trim();if(!p)return;while(p.length>120){var k=p.lastIndexOf('，',120);if(k<30)k=120;out.push(p.slice(0,k+1));p=p.slice(k+1)}if(p)out.push(p)});
var mg=[];out.forEach(function(p){if(mg.length&&mg[mg.length-1].length+p.length<=90)mg[mg.length-1]+=p;else mg.push(p)});
var res=[];mg.forEach(function(c){c=c.replace(RUN,function(m){var w=m.replace(/^[\s,.:\/\-]+|[\s,.:\/\-]+$/g,'');if(/[a-z]{3,}/.test(w))return m;return m});
var last=0;c.replace(RUN,function(m,i){var w=m.replace(/^[\s,.:\/\-]+|[\s,.:\/\-]+$/g,'');if(!/[a-z]{3,}/.test(w))return m;var j=i+m.indexOf(w);
if(j>last)res.push({t:c.slice(last,j)});res.push({t:w,en:true,k:IDX[w.toLowerCase()]});last=j+w.length;return m});if(last<c.length)res.push({t:c.slice(last)})});
return res.filter(function(x){return x.en||/[一-鿿0-9A-Za-z]/.test(x.t)})}
  function speak(text,done){stopRec();ss.cancel();try{curA&&curA.pause()}catch(_){}queue=pieces(text);afterSpeak=done;next()}
  function busy(){return state==='speaking'||state==='card'}
  function next(){if(!busy())return;if(!queue.length){var d=afterSpeak;afterSpeak=null;d&&d();return}
    var it=queue.shift();
    if(it.en&&it.k&&window.MB_AUD&&MB_AUD[it.k]){playKey(it.k,null,function(){setTimeout(function(){if(busy())next()},15)});return}
    if(it.en&&window.enClip&&!it.noMp3&&!window.__noMp3){var src=enClip(it.t);if(src){var A=window.__lisA||(window.__lisA=new Audio());A.onended=function(){setTimeout(function(){if(busy())next()},15)};A.onerror=function(){queue.unshift({t:it.t,en:true,noMp3:1});setTimeout(function(){if(busy())next()},0)};A.src=src;var pp=A.play();if(pp&&pp.catch)pp.catch(function(){window.__noMp3=1;A.onerror=null;queue.unshift({t:it.t,en:true,noMp3:1});setTimeout(function(){if(busy())next()},0)});return}}
    var u=new SpeechSynthesisUtterance(it.en?it.t:it.t.replace(/、/g,'，'));
    if(it.en){if(!enV)pickEn();if(enV){u.voice=enV;u.lang=enV.lang}u.rate=Math.max(.6,rate*.92)}else{if(voice){u.voice=voice;u.lang=voice.lang}else u.lang='zh-TW';u.rate=rate}
    u.onend=function(){setTimeout(function(){if(busy())next()},queue.length&&(it.en||queue[0].en)?10:60)};
    u.onerror=function(e){if(e.error!=='interrupted'&&e.error!=='canceled'){ui('語音播放失敗（'+e.error+'），請改用 Chrome 開啟。');setTimeout(function(){if(busy())next()},300)}};
    window._bioU=u;ss.speak(u)}

  /* ---------- 流程 ---------- */
  function mark(){document.querySelectorAll('.lisnow').forEach(function(x){x.classList.remove('lisnow')});var s=segs[cur];if(!s)return;
    var det=s.el.closest('details');if(det)det.open=true;
    s.el.classList.add('lisnow');var r=s.el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-180)s.el.scrollIntoView({block:'center',behavior:'smooth'})}
  function savePos(){var s=segs[cur];if(s)st('mbLisPos'+CH_NO,s.sig)}
  function clearGap(){if(gapT){clearTimeout(gapT);gapT=null}}
  function after(){if(cont){var nx=segs[cur+1];gapT=setTimeout(function(){gapT=null;if(state==='speaking')play(cur+1)},nx&&/^H[23]$/.test(nx.el.tagName)?1000:450)}else{state='wait';ui();listen()}}
  function play(i){clearGap();asked=false;waitQ=null;if(i<0)i=0;
    if(i>=segs.length){try{localStorage.removeItem('mbLisPos'+CH_NO)}catch(_){}state='card';ui();speak('這一章念完囉，辛苦了！',function(){stop()});return}
    cur=i;mark();state='speaking';ui();savePos();var s=segs[cur];
    if(s.kind!=='q')return speak(s.text,after);
    var d=M[s.el.dataset.id],p=S[d.id];
    speak(qIntro(d)+qText(d),function(){
      if(p!==undefined)return speak('你之前選的是 '+p+'。'+expText(d,p),after);
      if(qmode==='wait'){state='wait';waitQ=s.el;ui('請點選答案，或按 🎤 說「選 A」。');speak0('想好了就選答案。');listen();return}
      state='card';ui('想一想答案…');gapT=setTimeout(function(){gapT=null;state='speaking';ui();speak(expText(d),after)},3500)})}
  function speak0(t){var keep=state;state='card';speak(t,function(){state=keep;ui()})}
  function answeredBy(el){if(state==='off')return;var s=segs[cur];if(!s||s.el!==el)return;var d=M[el.dataset.id];clearGap();waitQ=null;stopRec();state='speaking';ui();speak(expText(d,S[d.id]),after)}
  function interrupt(){clearGap();ss.cancel();try{curA&&curA.pause()}catch(_){}queue=[];afterSpeak=null;state='wait';asked=true;ui();if(SR&&micOn)listen();else ui('沒有麥克風可用，按 ▶ 繼續。')}
  function resume(){if(waitQ)return play(cur);play(asked?cur:cur+1)}
  function nextSection(){for(var i=cur+1;i<segs.length;i++)if(/^H[23]$/.test(segs[i].el.tagName))return play(i);play(segs.length)}
  function nextQ(){for(var i=cur+1;i<segs.length;i++)if(segs[i].kind==='q')return play(i)}
  function setRate(r){rate=Math.round(r*100)/100;st('mbLisRate',rate)}
  function command(raw){var t=raw.replace(/\s/g,'').toUpperCase();ui('聽到：「'+raw+'」');
    var m=t.match(/(?:選|答案是?|我選)?([ABCD])$/)||t.match(/^(?:選|答案是?|我選)([ABCD]|[一二三四])/);
    if(m&&waitQ){var i='ABCD'.indexOf(m[1]);if(i<0)i='一二三四'.indexOf(m[1]);var el=waitQ;waitQ=null;answer(el,i);return}
    var mm=raw.replace(/\s/g,'').match(/(?:什麼是|甚麼是|小卡|解釋)(.+)/)||raw.replace(/\s/g,'').match(/(.+?)(?:是什麼|是甚麼|的意思)/);
    if(mm){var id=findCard(mm[1]);if(id)return readCard(id);ui('找不到「'+mm[1]+'」的小卡。');return speak0('找不到這張小卡。')}
    if(/停止|停|結束|關掉|不聽/.test(t))return stop();
    if(/從頭|重頭|第一段/.test(t))return play(0);
    if(/上一段|前一段|上一個|回去/.test(t))return play(cur-1);
    if(/重複|再一次|再念|重念|沒聽清楚|再說一次/.test(t))return play(cur);
    if(/下一題|跳到題目|做題/.test(t))return nextQ();
    if(/下一節|下一個標題|跳過/.test(t))return nextSection();
    if(/快一點|快點|加快/.test(t)){setRate(Math.min(1.6,rate+.15));return play(cur)}
    if(/慢一點|慢點|放慢/.test(t)){setRate(Math.max(.6,rate-.15));return play(cur)}
    if(/公布答案|看答案|答案/.test(t)&&waitQ){var s=segs[cur];waitQ=null;state='speaking';return speak(expText(M[s.el.dataset.id]),after)}
    if(/繼續|下一段|下一個|好|可以|OK|往下|沒事/.test(t))return resume();
    ui('沒聽懂「'+raw+'」。可以說：繼續、重複、上一段、下一節、下一題、選 A、什麼是○○、停');speak0('沒聽懂，請再說一次。');setTimeout(listen,1800)}

  function findCard(q){var best=null,bl=0;for(var id in GL){var n=GL[id].t.split(/\s/)[0].replace(/[（(].*$/,'');if(n.length>=2&&(q.indexOf(n)>=0||n.indexOf(q)>=0)&&n.length>bl){bl=n.length;best=id}}return best}
  function readCard(id){var g=GL[id];if(window.openGl)openGl(id);var t='小卡，'+sayNote(g.t.split(/\s/)[0])+'。'+sayNote(g.d)+'。'+(g.f?'它的作用是，'+sayNote(g.f)+'。':'')+(g.m?'記法，'+sayNote(g.m)+'。':'');
    clearGap();state='card';ui('正在念小卡');speak(t,function(){try{closeGl()}catch(_){}if(cont&&segs.length){speak('好，我們接著剛剛的地方。',function(){state='speaking';play(cur)})}else{state='wait';ui();listen()}})}
  /* ---------- 語音指令 ---------- */
  function stopRec(){if(rec){rec.onend=null;try{rec.abort()}catch(_){}rec=null}}
  function listen(){if(!SR||!micOn||state!=='wait')return ui();recTries=0;startRec()}
  function startRec(){stopRec();if(state!=='wait')return;try{rec=new SR();rec.lang='zh-TW';rec.interimResults=false;rec.maxAlternatives=3;rec.continuous=false}catch(_){return}
    var got=false;rec.onresult=function(e){got=true;var r=e.results[0],alts=[];for(var i=0;i<r.length;i++)alts.push(r[i].transcript);command(alts.filter(function(a){return /繼續|下一|重複|上一|停|選|答案|[ABCDabcd]|快|慢|從頭|什麼|小卡/.test(a)})[0]||alts[0])};
    rec.onerror=function(e){if(e.error==='not-allowed'||e.error==='service-not-allowed'){micOn=false;ui('麥克風沒有開放，請用下面的按鈕操作。')}};
    rec.onend=function(){rec=null;if(!got&&state==='wait'&&micOn){var lim=(cont&&asked&&!waitQ)?3:25;if(++recTries<lim)setTimeout(startRec,250);else if(cont&&asked&&!waitQ){ui('沒聽到指令，接著念。');resume()}else ui('等太久了，麥克風先關掉。按 ▶ 繼續。')}else ui()};
    try{rec.start();ui()}catch(_){}}

  /* ---------- 播放列 ---------- */
  function ensureBar(){if(bar)return;bar=document.createElement('div');bar.id='lisbar';
    bar.innerHTML='<div class="lisst"><\/div><div class="lisbtns"><button data-a="prev">⏮<span>上一段<\/span><\/button><button data-a="go" class="lisgo">⏸<span>暫停<\/span><\/button><button data-a="sec">⏭<span>下一節<\/span><\/button><button data-a="mic" class="lismic">🎤<span>發問<\/span><\/button><button data-a="set">⚙<span>設定<\/span><\/button><button data-a="stop">✕<span>結束<\/span><\/button><\/div>'
      +'<div class="lisset" hidden><button data-a="cont" class="liscont"><\/button><button data-a="qm" class="lisq"><\/button><button data-a="rate" class="lisrate"><\/button><button data-a="voice" class="lisvoice"><\/button><\/div>';
    document.body.appendChild(bar);document.body.classList.add('listening');
    bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.dataset.a;
      if(a==='go'){if(busy()){clearGap();ss.cancel();try{curA&&curA.pause()}catch(_){}queue=[];afterSpeak=null;state='wait';asked=true;stopRec();ui('已暫停。按 ▶ 從這段接著念。')}else resume()}
      else if(a==='prev')play(cur-1);else if(a==='sec')nextSection();else if(a==='stop')stop();
      else if(a==='mic'){if(busy()||(state==='wait'&&!rec))interrupt();else{stopRec();ui()}}
      else if(a==='set'){var p=bar.querySelector('.lisset');p.hidden=!p.hidden;ui()}
      else if(a==='cont'){cont=!cont;st('mbLisCont',cont?'1':'0');ui()}
      else if(a==='qm'){qmode=qmode==='auto'?'wait':'auto';st('mbLisQ',qmode);ui()}
      else if(a==='rate'){setRate(rate>=1.3?0.8:Math.round((rate+0.1)*10)/10);ui()}
      else if(a==='voice'){var z=zhVoices();if(z.length<2){alert('這支手機只有一個中文聲音。可到手機「設定 → 文字轉語音」安裝其他中文（台灣）聲音。');return}
        var i=0;z.forEach(function(x,j){if(voice&&x.name===voice.name)i=j});voice=z[(i+1)%z.length];voiceName=voice.name;st('mbLisVoice',voiceName);ui();speak0('你好，這是現在的聲音。')}})}
  function ui(msg){if(!bar)return;var s=bar.querySelector('.lisst'),pos=segs.length?(cur+1)+'／'+segs.length:'';
    bar.querySelector('.lisgo').innerHTML=busy()?'⏸<span>暫停<\/span>':'▶<span>繼續<\/span>';
    var mic=bar.querySelector('.lismic');mic.classList.toggle('on',!!rec);mic.style.display=SR?'':'none';
    bar.querySelector('.liscont').textContent=cont?'▶▶ 連續念':'⏯ 逐段停';
    bar.querySelector('.lisq').textContent=qmode==='auto'?'題目：自動公布答案':'題目：等我作答';
    bar.querySelector('.lisrate').textContent='速度 '+rate.toFixed(1)+'x';
    bar.querySelector('.lisvoice').textContent='聲音：'+(voice?voice.name.replace(/Google|Microsoft|\(.*?\)|-.*$/g,'').trim().slice(0,10)||voice.name:'預設');
    s.innerHTML=msg||(state==='speaking'?'🔊 '+pos+'　念讀中… 想說指令按 🎤':state==='card'?'🔊 '+pos:state==='wait'?(waitQ?'✋ 請點選答案，或按 🎤 說「選 A」「公布答案」':rec?'🎤 請說：繼續、重複、上一段、下一節、選 A…':'⏸ '+pos+'　已暫停'):'')}
  function lockOn(){try{if(navigator.wakeLock&&!wake)navigator.wakeLock.request('screen').then(function(w){wake=w}).catch(function(){})}catch(_){}}
  function stop(){lockOn=lockOn;try{wake&&wake.release()}catch(_){}wake=null;clearGap();state='off';stopRec();ss&&ss.cancel();try{curA&&curA.pause()}catch(_){}queue=[];waitQ=null;
    document.querySelectorAll('.lisnow').forEach(function(x){x.classList.remove('lisnow')});if(bar){bar.remove();bar=null}document.body.classList.remove('listening')}
  function start(){if(!ss||!window.SpeechSynthesisUtterance){alert('這個瀏覽器不支援朗讀。請點右上角「⋯」選「用預設瀏覽器開啟」，改用 Chrome 開啟。');return}
    if(state!=='off'){stop();return}
    pickVoice();pickEn();loadAud();segs=collect();
    var i=-1;segs.some(function(s,j){if(s.el.getBoundingClientRect().top>=60&&s.el.offsetParent){i=j;return true}});if(i<0)i=0;
    ensureBar();lockOn();var sv=null;try{sv=localStorage.getItem('mbLisPos'+CH_NO)}catch(_){}
    var j=-1;if(sv)segs.some(function(s,k){if(s.sig===sv){j=k;return true}});
    if(j>0&&window.scrollY<400){cur=j;state='card';ui('接著上次聽到的地方念。想從頭開始，按 🎤 說「從頭開始」。');speak('接著上次聽到的地方繼續。',function(){play(j)});return}
    play(i)}
  document.getElementById('lisBtn').addEventListener('click',start);
  window.mbLis={start:start,stop:stop,on:function(){return state!=='off'},answered:answeredBy,speakExp:function(d,p){},_segs:function(){return segs},_cmd:command,_text:function(){return collect().map(function(s){return s.kind==='q'?qIntro(M[s.el.dataset.id])+qText(M[s.el.dataset.id])+' ‖ '+expText(M[s.el.dataset.id]):s.text})}};
})();
