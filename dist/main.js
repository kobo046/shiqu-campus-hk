const $=id=>document.getElementById(id),names=['德州撲克','中國象棋','英文','日文','程式設計','AI'],icons=['♠','將','Aa','あ','&lt;/&gt;','AI'],colors=['#b44834','#97551a','#34569a','#ba4975','#16746c','#6544a3'],pos=[[19,40],[50,36],[82,41],[25,81],[75,81],[50,58]],btn=(t,a,c='')=>`<button class="${c}" onclick="${a}">${t}</button>`,num=i=>String(i+1).padStart(2,'0'),join=a=>a.join(''),mix=a=>{for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let s=-1,k=0,tab=0,done={},keep=true,order=[],job
try{done=JSON.parse(localStorage.campus1||'{}')}catch{keep=false}
const count=i=>L[i].filter((x,j)=>done[i+'-'+j]).length,total=()=>L.reduce((n,x,i)=>n+count(i),0)
function score(){$('score').innerHTML='★ '+total()*10+' XP ・ 成績'}
function pass(){done[s+'-'+k]=1;try{localStorage.campus1=JSON.stringify(done)}catch{keep=false}score()}
function go(i,t=0,j=-1){stopReading();s=i;tab=t;k=j<0&&L[i]?Math.max(0,L[i].findIndex((_,n)=>!done[i+'-'+n])):j;if(s===5){if(j<0)k=-1;tab=Math.floor(k/4)}order=mix([0,1,2]);render();scrollTo(0,0)}
function menu(){return join(names.map((n,i)=>btn(icons[i]+'　'+n+'<span>'+count(i)+' / '+L[i].length+' 堂</span>','go('+i+')')))}
function render(){
score()
if(s<0)return campusHome()
if(s===5&&k<0)return labHub()
if(s===5&&k>=12)return labStep()
if(s===6){$('app').innerHTML=`<h1>我的學習紀錄</h1><div class=box><h2>★ ${total()*10} XP　·　${total()} / ${L.flat().length} 堂</h2><progress value="${total()}" max="${L.flat().length}"></progress><p>${keep?'完成紀錄儲存喺呢個瀏覽器。':'瀏覽器未能儲存，紀錄只限今次使用。'}每課只計分一次。</p><div class=list>${menu()}</div></div>`;return}
let tabs=[['課堂','逐步示範','實戰牌桌','牌型速查'],['課堂','開局示範','對弈'],['情境課堂','默寫練習',null,'聽寫'],['情境課堂','默寫練習','假名表','聽寫'],['JavaScript 實驗室'],aiTools.map(t=>t[0])][s]
$('app').innerHTML=`<div class=row style="justify-content:space-between">${s===5?btn("所有課程","go(5)"):""}<h1 style="margin:0">${names[s]}學堂</h1><small>已完成 ${count(s)} / ${L[s].length} 堂</small></div><nav>${join(tabs.map((t,i)=>t&&btn(t,'go('+s+','+i+','+(s===5?i*4:k)+')',i===tab?'on':'')))}</nav><div id=view></div>`
if(s===5||!tab)return study()
if(!s)return poker()
if(s===1)return chess()
if(tab===2){$('view').innerHTML='<div class=box><h2>基本假名 · 平假名 / 片假名</h2><p>撳假名聽發音。</p><small id="speechState" role="status"></small>'+join('あいうえお かきくけこ さしすせそ たちつてと なにぬねの はひふへほ まみむめも や　ゆ　よ らりるれろ わ　　　を ん　　​​　　'.replace(/\u200b/g,'').split(' ').map((r,i)=>'<div style="display:grid;grid-template-columns:repeat(5,1fr);text-align:center;border-bottom:1px solid #eee;padding:7px 0">'+join([...r].map((x,j)=>'<div>'+(x==='　'?'':'<button class=kana lang=ja onclick="readAloud(0.8,this.dataset.kana)" data-kana="'+x+'">'+x+String.fromCharCode(x.charCodeAt()+96)+'<br><small>'+['a i u e o','ka ki ku ke ko','sa shi su se so','ta chi tsu te to','na ni nu ne no','ha hi fu he ho','ma mi mu me mo','ya - yu - yo','ra ri ru re ro','wa - - - wo','n'][i].split(' ')[j]+'</small></button>')+'</div>'))+'</div>'))+'</div>';return}
study()}
function resume(){let i=L.findIndex((a,i)=>count(i)<a.length);go(i<0?6:i,0,i===5?L[5].findIndex((_,n)=>!done["5-"+n]):-1)}
function study(){let [name,body,q,a]=L[s][k],code=s===4
$('view').innerHTML=`<div class=grid><section class=box><small>LESSON　${num(k)}　/　${L[s].length}</small><h2>${name}</h2>${player()}${tab&&s!==5?'':`<p>${body}</p>`}${s===5?aiPanel():""}${tab===3?listeningTask():code?`<textarea id=editor spellcheck=false autocapitalize=off autocorrect=off></textarea><p>目標輸出　<strong>${a}</strong></p><div class=row>${btn('▶ 執行','run()','primary')}${btn('重設例子','study()')}</div><pre id=output>輸出區</pre>`:`<div class=hint>${q}</div>${tab&&s!==5?`<input type=text id=word placeholder="輸入答案" onkeydown="if(event.key==='Enter')check()"><div class=row>${btn('核對','check()','primary')}${btn('睇解說','go(s,0,k)')}</div>`:'<div class=list>'+join(order.map(i=>btn(L[s][k][3+i],'check('+i+')')))+'</div>'}` }<div id=feedback></div></section><aside class="box list" style="align-content:start"><b>課程目錄</b>${join((s===5?L[s].slice(0,12):L[s]).map((l,i)=>btn((done[s+'-'+i]?'✓ ':num(i)+'　')+(s===5?aiTools[Math.floor(i/4)][0]+' · ':'')+l[0],'go(s,tab,'+i+')',k===i?'on':'')))}</aside></div>`
if(s===5){$('prompt0').value=aiPractice[k][2];$('prompt1').value=aiPractice[k][3]}
if(code)$('editor').value=q}
function check(i){const norm=x=>x.toLowerCase().replace(/[\s.,?!。！？]/g,'');let ok=i===0||i===undefined&&norm($('word').value)===norm(L[s][k][3]),old=done[s+'-'+k]
if(ok)pass()
$('feedback').innerHTML=ok?`<div class=hint>✓ 答啱喇！${old?'已完成':'＋10 XP'}<br>${s===4?'輸出符合目標':L[s][k][3]}</div>`+(k<L[s].length-1?btn('下一課','go(s,tab,k+1)','primary'):btn(s<2?'睇示範':'返校園',s<2?'go(s,1)':'go(-1)','primary')):'<div class=hint>未啱，再試一次。'+(s===4?'對照目標輸出。':tab?L[s][k][1]:'重溫上面嘅解說，留意題目條件。')+'</div>'}
function run(){
if(job)job.terminate()
let src=$('editor').value,frame=$('feedback');$('output').textContent='執行中…'
let url=URL.createObjectURL(new Blob([`let lines=[];console.log=(...v)=>{if(lines.length>=500)throw Error('太多輸出');lines.push(v.join(' '))};try{(()=>{\n${src}\n})();postMessage(lines.join('\\n'))}catch(e){postMessage(String(e))}`],{type:'text/javascript'}))
const w=job=new Worker(url);URL.revokeObjectURL(url)
function finish(x){clearTimeout(timer);w.terminate();if(frame!==$('feedback')||job!==w)return;$('output').textContent=x||'無輸出';check(x.trim()===L[s][k][3]?0:1)}
let timer=setTimeout(()=>finish('超時，檢查迴圈條件。'),2500)
w.onmessage=e=>finish(String(e.data));w.onerror=e=>finish(e.message||'請檢查語法')}
const startSubject = { '#english': 2, '#japanese': 3, '#ai': 5 }
openSection()
window.addEventListener('hashchange',()=>openSection())

function openSection(){const route=labRoutes.indexOf(location.hash.slice(1));if(route>=0)go(5,0,offsetsAI[route]+firstAI(route));else if(location.hash==='#poker')go(0,2);else go(startSubject[location.hash] ?? -1)}
