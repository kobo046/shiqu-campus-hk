const ranks='23456789TJQKA',suits='♠♥♦♣',types='高牌 一對 兩對 三條 順子 同花 葫蘆 四條 同花順'.split(' '),streets=['翻牌前','翻牌','轉牌','河牌']
function cards(a,n=a.length){return '<div class=cards>'+join(Array.from({length:n},(_,i)=>{let c=a[i];return c&&c!='? '?'<div class="card '+('♥♦'.includes(c[1])?'red':'')+'">'+c[0].replace('T','10')+c[1]+'</div>':'<div class="card '+(c?'back':'slot')+'"></div>'}))+'</div>'}
function five(a){
let v=a.map(x=>ranks.indexOf(x[0])+2),g=x=>v.filter(y=>x===y).length
v.sort((a,b)=>g(b)-g(a)||b-a)
let [h,b,c,d,e]=v,f=a.every(x=>x[1]===a[0][1]),st=new Set(v).size===5&&(h-e===4||v.join()==='14,5,4,3,2')
if(st&&e===2&&h===14)v.push(v.shift())
let t=st&&f?8:g(h)==4?7:g(h)==3&&g(d)==2?6:f?5:st?4:g(h)==3?3:g(h)==2&&g(c)==2?2:g(h)==2?1:0
return {t,name:t===8&&v[0]===14?'皇家同花順':types[t],a,value:v.reduce((n,x)=>n*15+x,t)}}
function best(a){if(a.length===5)return five(a);return a.map((_,i)=>best(a.filter((_,j)=>i!==j))).sort((x,y)=>y.value-x.value)[0]}
let p,demo=0
const show=[
[0,15,'你係莊家，已付小盲 5，電腦付大盲 10。A♥ K♥ 同花高牌，試下加到 30。'],
[0,60,'你補 25，電腦補 20 跟注。雙方各投入 30，底池變成 60。'],
[3,60,'電腦先過牌。你有一對 K，A 做踢腳，仲有四張紅心。下注 30，希望較弱嘅 K 跟注。'],
[3,120,'電腦跟 30。留意枱面兩張紅心，下一張再出紅心，你就有同花。'],
[4,120,'轉牌 4♣，無改善。電腦過牌，你亦選擇過牌，免費睇河牌，底池不變。'],
[5,180,'河牌 2♥！你有 A 高同花。電腦下注 60。你要跟 60 去爭取最終 240，打和勝率係 25%。今次示範揀跟注。'],
[5,240,'電腦有三條 9，你用 A♥ K♥ 9♥ 6♥ 2♥ 組成同花，贏得 240。扣返自己投入嘅 120，淨贏 120。']]
function poker(){
if(tab===3){$('view').innerHTML='<div class=grid>'+join(['AS KS QS JS TS','9S 9H 9D 9C 2S','8S 8H 8D 4C 4H','AS JS 8S 5S 3S','9H 8C 7S 6D 5H','7S 7D 7H AC 3S','QH QS 4H 4C 2S','KH KD 8S 6H 3S','AS JD 8C 5H 2S'].map((x,i)=>'<div class=box><b>'+num(i)+'　'+types[8-i]+(i?'':' · 圖中為皇家同花順')+'</b><div class=table>'+cards(x.split(' ').map(c=>c[0]+suits['SHDC'.indexOf(c[1])]))+'</div></div>'))+'</div>';return}
if(tab===1){let [n,m,t]=show[demo];$('view').innerHTML=`<div class=grid><div class=table>電腦 · 大盲${cards(demo===6?['9♣','9♦']:['? ','? '])}底池　${m}${cards(['K♠','9♥','6♥','4♣','2♥'].slice(0,n),5)}${cards(['A♥','K♥'])}你 · 莊家</div><div class=box>示範 ${demo+1} / 7<h2>${demo===6?'攤牌':[...streets][[0,3,4,5].indexOf(n)]}</h2><p>${t}</p><div class=row>${demo?btn('上一步','demo--;poker()'):''}${demo<6?btn(['加到 30','看翻牌','下注 30','看轉牌','過牌','跟 60'][demo],'demo++;poker()','primary'):btn('自己玩一局','go(0,2)','primary')}${demo?btn('重播','demo=0;poker()'):''}</div></div></div>`;return}
if(!p)newHand(true);else paint()}
function newHand(reset=false){
let bank=reset?[1000,1000]:p.bank.slice(),dealer=reset?0:1-p.dealer,deck=mix([...ranks].flatMap(x=>[...suits].map(y=>x+y)))
p={bank,dealer,h:[deck.splice(0,2),deck.splice(0,2)],deck,b:[],pot:0,bet:[0,0],acted:[false,false],turn:dealer,min:10,street:0,log:[],round:reset?1:p.round+1}
let cap=Math.min(...bank);pay(dealer,Math.min(5,cap));pay(1-dealer,Math.min(10,cap));p.log.push('小盲 '+p.bet[dealer]+' · 大盲 '+p.bet[1-dealer])
if(p.bet[0]===p.bet[1]&&p.bank.includes(0))end();loop()}
function pay(i,x){p.bank[i]-=x;p.bet[i]+=x;p.pot+=x}
function limits(i){let high=Math.max(...p.bet),cap=Math.min(...p.bank.map((x,j)=>x+p.bet[j]));return {high,cap,low:Math.min(cap,high+p.min),owe:high-p.bet[i]}}
function draw(){p.b.push(...p.deck.splice(0,p.b.length?1:3))}
function end(w){
p.over=true
if(w===undefined){while(p.b.length<5)draw();p.result=p.h.map(h=>best(h.concat(p.b)));let [a,b]=p.result;w=a.value===b.value?2:a.value>b.value?0:1}
p.msg=['你贏咗','電腦勝出','平手，各得一半'][w]+' · 底池 '+p.pot
p.bank=p.bank.map((x,i)=>x+(w===2?p.pot/2:i===w?p.pot:0));p.log.push(p.msg)}
function act(x){let i=p.turn,{high,cap,low,owe}=limits(i),name=i?'電腦':'你'
if(x===-1){p.log.push(name+'棄牌');end(1-i);return}
if(x>0){x=Math.max(low,Math.min(cap,Math.round(x)));p.min=x-high;p.acted[1-i]=false}
p.log.push(name+(x?(high?'加到 ':'下注 ')+x:owe?'跟注 '+owe:'過牌'))
pay(i,(x||high)-p.bet[i]);p.acted[i]=true;p.turn=1-i
if(p.bet[0]===p.bet[1]&&(p.bank.includes(0)||p.acted.every(Boolean))){
if(p.street===3||p.bank.includes(0)){end();return}
draw();p.street++;p.turn=1-p.dealer;p.bet=[0,0];p.min=10;p.acted=[false,false];p.log.push(streets[p.street]+' · '+p.b.join(' '))}}
function bot(){let {owe,cap,high,low}=limits(1),[a,b]=p.h[1].map(x=>ranks.indexOf(x[0])+2),r=Math.random(),v=p.b.length?best(p.h[1].concat(p.b)).t:0,
strong=v>=2||(!p.street&&(a===b||a+b>=23)),weak=!v&&!strong&&(!p.street?Math.max(a,b)<11:true)
if(owe>0&&owe>=10&&r<(weak?.37:strong?.03:.14)+(!strong&&owe>p.pot*.3?.25:0))return -1
if(cap>high&&Math.random()<(strong?.56:weak?.09:.24))return Math.min(cap,Math.max(low,high+Math.round(p.pot/2)))
return 0}
function loop(){while(!p.over&&p.turn===1)act(bot());paint()}
function play(x){if(!p.over&&p.turn===0){act(x);loop()}}
function paint(){let {cap,high,owe,low}=limits(0),h=p.h[0],info=p.b.length?best(h.concat(p.b)).name:h[0][0]===h[1][0]?'口袋對子':h[0][1]===h[1][1]?'同花起手':'非同花起手'
$('view').innerHTML=`<div class=grid><div><div class=table>電腦 · ${p.dealer?'莊 / 小盲':'大盲'}　${p.bank[1]}${cards(p.result?p.h[1]:['? ','? '])}<b>${p.msg||streets[p.street]+'　底池 '+p.pot}</b>${cards(p.b,5)}${cards(h)}你 · ${p.dealer?'大盲':'莊 / 小盲'}　${p.bank[0]}　｜　${info}</div>
${p.over?(p.result?join(p.result.map((v,i)=>'<div class=box>'+(i?'電腦':'你')+' · '+v.name+cards(v.a)+'</div>')):'')+btn(p.bank.includes(0)?'重新開桌':'下一手', 'newHand(p.bank.includes(0))','primary'):`<div class=box><div class=row>${btn('棄牌','play(-1)')}${btn(owe?'跟注 '+owe:'過牌','play(0)','primary')}${cap>high?btn('全押 '+cap,'play('+cap+')','gold'):''}</div>${cap>high?`<div class=row style="margin-top:12px"><input style="flex:1;min-width:90px" aria-label="本輪總注碼" type=range min=${low} max=${cap} value=${low} id=amount oninput="$('amountN').textContent=value">${btn((high?'加到 ':'下注 ')+'<span id=amountN>'+low+'</span>',"play(+$('amount').value)")}</div>`:''}</div>`}</div>
<div class=box><b>第 ${p.round} 手 · 雙人練習桌</b><div class=hint>${p.over?p.result?'對照最佳五張。同牌型先比主牌，再比踢腳。':'棄牌後唔使公開底牌，另一方收走底池。':owe?'你今輪已落 '+p.bet[0]+'，要補 '+owe+'。若之後無人再下注，打和需要約 '+(100*owe/(p.pot+owe)).toFixed(1)+'% 勝率。':'你可以免費過牌，或者下注爭取價值。'}</div><b>行動紀錄</b><div class=log>${p.log.join('<br>')}</div><hr><small>虛擬籌碼 · 盲注 5 / 10<br>滑桿係今輪總注碼，全押以雙方有效籌碼為限。</small></div></div>`}

