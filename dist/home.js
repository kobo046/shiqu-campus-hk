function campusHome(){
  const completed=total(), length=L.flat().length
  const next=L.findIndex((a,i)=>count(i)<a.length)
  const lesson=next<0 ? '' : L[next].find((_,j)=>!done[next+'-'+j])[0]
  const progress=(value,max)=>`<div class="track"><div style="width:${100*value/max}%"></div></div>`
  const subjects=names.map((name,i)=>{
    const n=count(i), max=L[i].length
    return `<button class="subject" style="--tone:${colors[i]}" onclick="go(${i})">
      <strong aria-hidden="true">${icons[i]}</strong>
      <span><span class="line">${name}<small>${n===max?'已完成':n+' / '+max+' 堂'}</small></span>
      ${progress(n,max)}</span></button>`
  })
  $('app').innerHTML=`<section class="campus">
    <div class="welcome"><h1>${next<0?'全部完成，叻晒！':completed?'歡迎返嚟，今日學啲咩？':'今日想學啲咩？'}</h1>
    <p>撳地圖上嘅學堂開始上堂，每堂首次完成可獲 <b>10 XP</b>。</p></div>
    <div class="campus-grid">
      <div class="map"><img src="map.png" alt="拾趣學園，五座學堂同中央 AI 學習站">
        ${join(names.map((name,i)=>`<button class="pin" style="left:${pos[i][0]}%;top:${pos[i][1]}%;--c:${colors[i]}" onclick="go(${i})"><b aria-hidden="true">${icons[i]}</b>${name}</button>`))}
      </div>
      <aside>
        <section class="quick"><h2>聽一聽，跟住讀</h2><div class="row">
          <button onclick="go(2)">▶ 英文發音</button><button onclick="go(3)">▶ 日文發音</button>
        </div></section>
        <section class="quick practice-links"><h2>動手練習</h2><div class="row"><button onclick="go(0,2)">多人牌桌</button><button onclick="go(5)">AI 實戰班</button></div></section>
        <section class="next">
          <div class="line">學習進度<span>${completed} / ${length} 堂</span></div>
          ${progress(completed,length)}
          <p>${next<0?'六科課堂全部完成':names[next]+' · '+lesson}</p>
          <button onclick="resume()">${next<0?'查看成績':completed?'繼續學習':'開始第一課'}</button>
        </section>
        <section class="subjects"><h2>全部學堂</h2>${join(subjects)}</section>
      </aside>
    </div>
    ${keep?'':'<p role="status">瀏覽器未能儲存進度，關閉網頁後紀錄可能會消失。</p>'}
  </section>`
}
