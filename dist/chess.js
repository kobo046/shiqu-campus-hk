const initial=('rheakaehr'+'.........'+'.c.....c.'+'p.p.p.p.p'+'.........'+'.........'+'P.P.P.P.P'+'.C.....C.'+'.........'+'RHEAKAEHR').split(''),red=c=>c!=='.'&&c===c.toUpperCase(),label=c=>'車馬象士將炮卒車馬相仕帥炮兵'['rheakcpRHEAKCP'.indexOf(c)],Y=i=>Math.floor(i/9)
function can(b,i,j){
let m=b[i],r=red(m),x=i%9,y=Y(i),u=j%9,v=Y(j),dx=u-x,dy=v-y,a=Math.abs(dx),d=Math.abs(dy),pal=u>=3&&u<=5&&(r?v>=7:v<=2)
if(i===j||m==='.'||b[j]!=='.'&&r===red(b[j]))return false
let n=0;if(!a||!d){let q=Math.sign(j-i)*(a?1:9);for(let z=i+q;z!==j;z+=q)if(b[z]!=='.')n++}
switch(m.toLowerCase()){
case 'k':return pal&&a+d===1||!a&&!n&&b[j].toLowerCase()==='k'
case 'a':return pal&&a===1&&d===1
case 'e':return a===2&&d===2&&(r?v>=5:v<=4)&&b[(i+j)/2]==='.'
case 'h':return a*d===2&&b[i+(a===2?dx/2:dy/2*9)]==='.'
case 'p':return !a&&dy===(r?-1:1)||!d&&a===1&&(r?y<=4:y>=5)
case 'r':return (!a||!d)&&!n
case 'c':return (!a||!d)&&n===(b[j]==='.'?0:1)}}
function moved(b,i,j){let t=b.slice();t[j]=b[i];t[i]='.';return t}
function checkKing(b,r){let j=b.indexOf(r?'K':'k');return j<0||b.some((c,i)=>c!=='.'&&red(c)!==r&&can(b,i,j))}
function moves(b,r,one=false){let out=[];for(let i=0;i<90;i++)if(b[i]!=='.'&&red(b[i])===r)for(let j=0;j<90;j++)if(can(b,i,j)&&!checkKing(moved(b,i,j),r)){out.push([i,j]);if(one)return out}return out}
let hist=[initial],steps=[],sel=-1,duo=false,step=0
const opening=[[70,67],[1,20],[88,69],[0,1],[89,88],[7,24]],explain=['紅方先行。留意右邊嘅炮、馬同車。','炮二平五。用中炮瞄準黑方中卒。','馬２進３。黑馬保護中卒。','馬二進三。紅馬保護中兵，打開車路。','車１平２。黑車移到馬原本嘅位置。','車一平二。紅車準備沿直線出動。','馬８進７。雙馬守住中卒，形成屏風馬。']
function start(mode){hist=[initial];steps=[];sel=-1;duo=mode;chess()}
function undo(){let n=duo||steps.length%2?1:2;while(n--&&steps.length){hist.pop();steps.pop()}sel=-1;chess()}
function pushMove(i,j){let b=hist.at(-1);steps.push([i,j]);hist.push(moved(b,i,j))}
function choose(i){
let b=hist.at(-1),r=steps.length%2===0
if(sel!==-1&&moves(b,r).some(([x,y])=>x===sel&&y===i)){
pushMove(sel,i);sel=-1
if(!duo){let t=hist.at(-1),val=c=>({k:10000,r:95,c:47,h:43,e:22,a:22,p:12,'.':0})[c.toLowerCase()],best=-Infinity,pick
for(let m of moves(t,false)){
let [a,z]=m,w=moved(t,a,z),reply=moves(w,true),loss=Math.max(0,...reply.map(([i,j])=>val(w[j]))),v=val(t[z])-loss+(checkKing(w,true)?4:0)+Math.random()*3+(Y(z)-Y(a))*.3
if(!reply.length)v=1e6
if(v>best){best=v;pick=m}}
if(pick)pushMove(...pick)}}
else sel=b[i]!=='.'&&red(b[i])===r&&sel!==i?i:-1
chess()}
function chess(){
let watching=tab===1,b=watching?opening.slice(0,step).reduce((a,m)=>moved(a,...m),initial):hist.at(-1),r=steps.length%2===0,ms=moves(b,r),last=watching?opening[step-1]:steps.at(-1),lines=''
for(let i=0;i<10;i++)lines+='M0 '+i+'h8 '
for(let i=0;i<9;i++)lines+='M'+i+' 0v4 M'+i+' 5v4 '
let board=`<div class=board><svg viewBox="-.5 -.5 9 10" preserveAspectRatio="none"><path d="${lines}M0 4v1M8 4v1M3 0l2 2M5 0L3 2M3 7l2 2M5 7L3 9" fill="none" stroke="#754925" stroke-width=".025"/><text x="1.25" y="4.7" font-size=".52" fill="#956339">楚 河　　　 漢 界</text></svg>${join(b.map((c,i)=>`<button aria-label="${i%9+1}列${Y(i)+1}行 ${label(c)||'空'}" class="piece ${c==='.'?'empty':red(c)?'red':''} ${!watching&&sel===i?'sel':!watching&&ms.some(([x,y])=>x===sel&&y===i)?'target':last?.includes(i)?'last':''}" style="left:${(i%9+.5)*100/9}%;top:${(Y(i)+.5)*10}%" ${watching?'disabled':'onclick="choose('+i+')"'}>${label(c)||''}</button>`))}</div>`
$('view').innerHTML='<div class=grid>'+board+'<aside class=box>'+(watching?`<h2>中炮對屏風馬</h2><small>第 ${step} / 6 步</small><p>${explain[step]}</p><div class=row>${step?btn('上一步','step--;chess()'):''}${step<6?btn('下一步','step++;chess()','primary'):btn('重播','step=0;chess()')}${btn('去對弈','go(1,2)')}</div>`:`<div class=row>${btn('人機對弈','if(duo)start(false)',duo?'':'on')}${btn('同機雙人','if(!duo)start(true)',duo?'on':'')}</div><h2 style="margin-top:16px">${ms.length?(r?'紅方行棋':'黑方行棋')+(checkKing(b,r)?' · 被將軍！':''):(r?'黑方':'紅方')+'勝出'}</h2><p>撳棋子，再撳綠圈落子。藍圈標示上一着。</p><div class=row>${btn('悔棋','undo()')}${btn('重新開局','start(duo)')}</div><div class=hint>共 ${steps.length} 步　·　座標由左上起計<br>${steps.slice(-8).map(([i,j],n)=>{let q=steps.length-Math.min(8,steps.length)+n;return (q+1)+'. '+(q%2?'黑':'紅')+label(hist[q][i])+' ('+(i%9+1)+','+(Y(i)+1)+') → ('+(j%9+1)+','+(Y(j)+1)+')'}).join('<br>')}</div><small>練習規則以將死或困斃判勝，未設長將、長捉及重複局面裁決。切換對手會重新開局。</small>`)+'</aside></div>'}

