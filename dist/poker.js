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

// Seat order is clockwise. Seat 0 belongs to the learner.
const seats = ['你','阿晴','阿朗','小夏','阿森','樂仔']
const styles = ['','穩健','進取','愛跟注','保守','多變']
function nextSeat(i, test) {
  for(let n=1;n<=p.bank.length;n++){
    const j=(i+n)%p.bank.length
    if(test(j))return j
  }
  return -1
}
function newHand(reset=false, size=p?.bank.length||4){
  const bank=reset?Array(size).fill(1000):p.bank.slice()
  const deck=mix([...ranks].flatMap(x=>[...suits].map(y=>x+y)))
  const dealer=reset?0:nextSeat(p.dealer,i=>bank[i]>0)
  p={bank,dealer,deck,round:reset?1:p.round+1,street:0,b:[],pot:0,log:[],
    h:bank.map(n=>n?deck.splice(0,2):[]),fold:bank.map(n=>!n),
    bet:bank.map(()=>0),paid:bank.map(()=>0),last:bank.map(()=>null),
    status:bank.map(n=>n?'等候':'離桌'),min:10,high:10}
  const live=i=>bank[i]>0
  p.sb=bank.filter(Boolean).length===2?dealer:nextSeat(dealer,live)
  p.bb=nextSeat(p.sb,live)
  for(const [i,amount,role] of [[p.sb,5,'小盲'],[p.bb,10,'大盲']]){
    const x=Math.min(amount,bank[i])
    pay(i,x)
    p.status[i]=role+' '+x
    p.log.push(seats[i]+' · '+p.status[i])
  }
  advance(p.bb)
  loop()
}
function pay(i,x){
  p.bank[i]-=x
  p.paid[i]+=x
  p.bet[i]+=x
  p.pot+=x
}
function canPlay(i){return !p.fold[i] && p.bank[i]>0}
function limits(i){
  const high=p.high,cap=p.bet[i]+p.bank[i]
  const owe=Math.min(p.bank[i],Math.max(0,high-p.bet[i]))
  const low=Math.min(cap,high+p.min)
  const raise=cap>high && (p.last[i]===null||high-p.last[i]>=p.min)
    && p.bank.some((_,j)=>j!==i && canPlay(j) && p.bank[j]+p.bet[j]>high)
  return {high,cap,low,owe,raise}
}
function draw(){p.b.push(...p.deck.splice(0,p.b.length?1:3))}
function advance(after){
  if(p.fold.filter(x=>!x).length===1)return settle()
  const active=p.bank.map((_,i)=>i).filter(canPlay)
  if(active.length<=1){
    const i=active[0]
    // No more betting into opponents who are already all in.
    p.high=Math.max(...p.bet)
    if(i===undefined || p.bet[i]>=p.high)return settle()
    p.turn=i
    return
  }
  p.turn=nextSeat(after,i=>canPlay(i)&&(p.last[i]===null||p.bet[i]<p.high))
  if(p.turn>=0)return
  if(p.street===3)return settle()
  draw()
  p.street++
  p.high=0
  p.min=10
  p.bet.fill(0)
  p.last.fill(null)
  for(const i of active)p.status[i]='等候'
  p.log.push(streets[p.street]+' · '+p.b.join(' '))
  p.turn=nextSeat(p.dealer,canPlay)
}
function settle(){
  p.over=true
  const ids=p.bank.map((_,i)=>i)
  const live=ids.filter(i=>!p.fold[i])
  if(live.length>1){
    while(p.b.length<5)draw()
    p.result=p.h.map((h,i)=>p.fold[i]?null:best(h.concat(p.b)))
  }
  p.awards=[]
  let prev=0,side=0
  // Each contribution level forms a separate pot. Folded money stays in it.
  for(const level of [...new Set(p.paid)].sort((a,b)=>a-b)){
    if(!level)continue
    const contributors=ids.filter(i=>p.paid[i]>=level)
    const amount=(level-prev)*contributors.length
    prev=level
    const eligible=contributors.filter(i=>!p.fold[i])
    const refund=contributors.length===1
    let winners=refund?contributors:eligible
    if(winners.length>1){
      const top=Math.max(...winners.map(i=>p.result[i].value))
      winners=winners.filter(i=>p.result[i].value===top)
    }
    // Award odd chips clockwise starting left of the button.
    const distance=i=>(i-p.dealer-1+ids.length)%ids.length
    winners.sort((a,b)=>distance(a)-distance(b))
    const label=refund?'退回未跟注額':side++?'邊池 '+(side-1):'主池'
    const shares=winners.map((i,n)=>{
      const x=Math.floor(amount/winners.length)+(n<amount%winners.length?1:0)
      p.bank[i]+=x
      return seats[i]+' +'+x
    })
    p.awards.push(label+' · '+shares.join('、'))
  }
  p.log.push(...p.awards)
}
function act(x){
  const i=p.turn,{high,low,cap,owe,raise}=limits(i)
  let action
  if(x===-1 && owe){
    p.fold[i]=true
    action='棄牌'
  }else{
    let amount=owe
    if(x>0 && raise && Number.isFinite(x)){
      const target=Math.max(low,Math.min(cap,Math.round(x)))
      amount=target-p.bet[i]
      p.min=Math.max(p.min,target-high)
      p.high=target
      action=(high?'加到 ':'下注 ')+target
    }else action=owe?'跟注 '+owe:'過牌'
    pay(i,amount)
    p.last[i]=p.high
    if(!p.bank[i])action='全押 '+p.bet[i]
  }
  p.status[i]=action
  p.log.push(seats[i]+' · '+action)
  advance(i)
}
function bot(){
  const i=p.turn,{high,low,cap,owe,raise}=limits(i)
  const [a,b]=p.h[i].map(c=>ranks.indexOf(c[0])+2)
  const rank=p.b.length?best(p.h[i].concat(p.b)).t:0
  const strong=p.street?rank>=2:a===b||a+b>=24
  const weak=p.street?!rank:!strong&&Math.max(a,b)<11
  const pressure=owe/Math.max(1,p.pot)
  const caution=[0,0,-.08,-.18,.16,-.04][i]
  const aggression=[0,.85,1.65,.48,.64,1.3][i]
  if(owe && Math.random()<(strong?.015:(weak?.30:.08)+pressure*.4+caution))return -1
  const chance=(strong?.40:weak?.045:.14)*aggression*(high>10?.35:1)
  if(raise && Math.random()<chance)
    return Math.min(cap,Math.max(low,high+Math.round(p.pot*(i===2?.65:.4))))
  return 0
}
function loop(){
  while(!p.over && p.turn!==0)act(bot())
  paint()
}
function play(x){
  if(!p.over && p.turn===0){act(x);loop()}
}
function changeTable(){
  const size=Number($('tableSize').value)
  if(size===p.bank.length)return
  if(!p.over && !confirm('轉枱會結束今手，所有人重新有 1,000 虛擬籌碼。確定轉枱？')){
    $('tableSize').value=p.bank.length
    return
  }
  newHand(true,size)
}

function position(i){
  return [i===p.dealer?'莊':'',i===p.sb?'小盲':'',i===p.bb?'大盲':''].filter(Boolean).join('/')
}
function paint(){
  const {cap,high,owe,low,raise}=limits(0),h=p.h[0]
  const info=p.b.length?best(h.concat(p.b)).name:h[0][0]===h[1][0]?'口袋對子':h[0][1]===h[1][1]?'同花起手':'非同花起手'
  const restart=!p.bank[0]||!p.bank.slice(1).some(Boolean)
  const opponents=p.bank.slice(1).map((stack,j)=>{
    const i=j+1, reveal=p.result?.[i]
    return `<div class="seat ${p.fold[i]?'out':''}">
      <b>${seats[i]} · ${stack}</b>
      <div>${position(i)||styles[i]}</div>
      ${cards(reveal?p.h[i]:p.fold[i]?[]:['? ','? '],2)}
      <div>${reveal?reveal.name:p.status[i]}</div></div>`
  })
  const actions=p.over?`
    <div class="hint" role="status">${p.awards.join('<br>')}</div>
    ${btn(restart?'重新開桌':'下一手','newHand('+restart+')','primary')}
    ${!restart&&p.bank.includes(0)?btn('重新坐滿','newHand(true)'):''}
    ${p.result?`<details><summary>睇各人最佳五張</summary>${join(p.result.map((v,i)=>v?seats[i]+' · '+v.name+cards(v.a):''))}</details>`:''}`:`
    <div class="row">
      ${owe?btn('棄牌','play(-1)'):''}
      ${btn(owe?(owe===p.bank[0]?'全押跟注 ':'跟注 ')+owe:'過牌','play(0)','primary')}
      ${raise?btn('全押 '+cap,'play('+cap+')','gold'):''}
    </div>
    ${raise&&low<cap?`<div class="row" style="margin-top:10px">
      <input style="flex:1;min-width:80px" aria-label="本輪總注碼" type=range min=${low} max=${cap} value=${low} id=amount oninput="$('amountN').textContent=value">
      ${btn((high?'加到 ':'下注 ')+'<span id=amountN>'+low+'</span>',"play(+$('amount').value)")}</div>`:''}`
  $('view').innerHTML=`<div class="row table-options">
    <label>電腦對手 <select id=tableSize onchange="changeTable()">
      ${join([2,3,4,5,6].map(n=>'<option value="'+n+'" '+(p.bank.length===n?'selected':'')+'>'+(n-1)+' 個</option>'))}
    </select></label><b>第 ${p.round} 手 · ${p.bank.filter((x,i)=>p.h[i].length).length} 人桌</b></div>
    <div class=grid><div><div class="table multi">
      <div class="seats" style="--cols:${Math.min(3,opponents.length)}">${join(opponents)}</div>
      <b>${p.over?p.result?'攤牌':'本手結束':streets[p.street]}　底池 ${p.pot}</b>
      ${cards(p.b,5)}
      <div class="hero-hand">${cards(h)}<div>你 · ${p.bank[0]} ${position(0)}<br>${p.fold[0]?'已棄牌':info}</div></div>
    </div><section class="box betting">${actions}</section></div>
    <aside class=box><b>${p.over?'本手回顧':'輪到你'}</b>
    <div class=hint>${p.over?'撳下一手輪換莊位。籌碼用完嘅玩家會離桌，可重新開桌。':'你今輪已落 '+p.bet[0]+'，'+(owe?'要補 '+owe+' 先可以跟注。':'可以免費過牌。')}</div>
    <b>行動紀錄</b><div class="log poker-log">${p.log.join('<br>')}</div>
    <hr><small>虛擬籌碼 · 盲注 5 / 10<br>滑桿顯示今輪總注碼。轉枱會重設籌碼。</small>
    <details><summary>對手打法</summary>${styles.slice(1,p.bank.length).map((v,i)=>seats[i+1]+' · '+v).join('<br>')}</details></aside></div>`
  const log=document.querySelector('.poker-log')
  if(log)log.scrollTop=log.scrollHeight
}
