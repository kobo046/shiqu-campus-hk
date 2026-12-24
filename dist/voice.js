// Only pass lesson examples to the device, never a learner's input.
const japaneseExamples = {
  0:'あ、い、う、え、お。あい。いえ。',
  1:'か、き、く、け、こ。かき。きく。',
  2:'こんにちは。こんばんは。',
  8:'さ、し、す、せ、そ。すし。',
  9:'た、ち、つ、て、と。つき。',
  10:'な、に、ぬ、ね、の。ねこ。いぬ。'
}
function example(){
  const body=L[s][k][1]
  return s===2 ? body.split('｜')[0] : japaneseExamples[k] || body.split('（')[0]
}

let speech=null
function stopReading(){
  if(speech){
    speech=null
    window.speechSynthesis.cancel()
  }
  if($('speechState')) $('speechState').textContent=''
}
function readAloud(rate=1, text=example()){
  stopReading()
  const status=$('speechState'), engine=window.speechSynthesis
  const lang=s===2?'en-US':'ja-JP'
  const help='未能播放。請檢查手機媒體音量、安裝'+(s===2?'英文':'日文')+'語音，再用 Safari 或 Chrome 開啟。'
  if(!engine || !window.SpeechSynthesisUtterance){status.textContent=help;return}
  try{
    const u=new SpeechSynthesisUtterance(text)
    speech=u
    u.lang=lang
    u.rate=rate
    const voices=engine.getVoices()
    const voice=voices.find(v=>v.lang.replace('_','-')===lang) ||
      voices.find(v=>v.lang.slice(0,2)===lang.slice(0,2))
    if(voice) u.voice=voice
    status.textContent='準備播放⋯'
    let started=Date.now()
    u.onstart=()=>{
      started=Date.now()
      if(speech===u)status.textContent=rate<1?'慢速播放中':'播放中'
    }
    u.onend=()=>{
      if(speech!==u)return
      speech=null
      const tooShort=Date.now()-started < (text.length>5?350:70)
      status.textContent=tooShort || (voices.length && !voice) ? help : '播完，可以再聽一次。'
    }
    u.onerror=()=>{if(speech===u){speech=null;status.textContent=help}}
    engine.resume()
    engine.speak(u)
    setTimeout(()=>{if(speech===u && !engine.speaking){stopReading();status.textContent=help}},8000)
  }catch{speech=null;status.textContent=help}
}
window.addEventListener('pagehide',stopReading)
function player(){
  if(s!==2 && s!==3)return ''
  return `<div class="listening"><div class="row">
    <button class="primary" onclick="readAloud()">▶ 聽發音</button>
    <button onclick="readAloud(0.7)">慢速重播</button>
    <button onclick="stopReading()">停止</button>
    </div><small role="status" id="speechState"></small></div>`
}
function listenCheck(){
  const normalize=x=>x.normalize('NFKC').toLowerCase().replace(/[\s.,?!。！？、’']/gu,'')
  const ok=normalize($('word').value)===normalize(example())
  if(ok)pass()
  $('feedback').innerHTML=ok?'<div class="hint">✓ 聽寫正確！</div>'+(k+1<L[s].length?btn('下一課','go(s,3,k+1)','primary'):btn('返校園','go(-1)')):'<div class="hint">再聽一次，或者展開原文核對用字。</div>'
}
function listeningTask(){
  return `<p>聽完整段例句，再打出原文。可以略去標點同空格。${s===3?'漢字請跟課文寫。':''}</p>
  <input type="text" id="word" aria-label="聽寫答案" autocomplete="off" autocorrect="off" spellcheck="false" onkeydown="if(event.key==='Enter'&&!event.isComposing)listenCheck()">
  ${btn('核對聽寫','listenCheck()','primary')}
  <details class="hint"><summary>睇原文</summary><p lang="${s===2?'en':'ja'}">${example()}</p>${L[s][k][1]}</details>`
}
