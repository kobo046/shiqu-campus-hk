const referencesAI={
 codex:['Codex 入門','https://developers.openai.com/codex/quickstart/'],
 git:['下載 Git','https://git-scm.com/downloads'],
 gh:['安裝 GitHub CLI','https://cli.github.com/'],
 login:['登入說明','https://cli.github.com/manual/gh_auth_login'],
 account:['GitHub 註冊','https://github.com/signup'],
 publish:['建立儲存庫','https://cli.github.com/manual/gh_repo_create'],
 pages:['Pages 設定','https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site'],
 visit:['查看網站','https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site'],
 download:['下載 Grok Bot','https://grok.com/product/bot'],
 intro:['Grok Bot 入門','https://docs.grok.com/grok-bot/get-started'],
 create:['建立同管理 Bot','https://docs.grok.com/grok-bot/bots']
}
// title, ordered steps, practice text, success check, recovery, references, optional commands
const webPath=[
['準備一個空白專案',[
'用電腦打開 Codex，登入你嘅帳戶。未安裝可以先睇下面嘅官方入門指南。',
'Windows 撳 Win + E 開檔案總管，入「文件」，撳 Ctrl + Shift + N 新增資料夾，改名 my-word-cards。Mac 可以喺 Finder 嘅「文件」用 Shift + Command + N。',
'喺 Codex 揀開啟資料夾或新增專案，選取 my-word-cards，確認後開新對話。',
'貼入下面指令，先確認工作位置。今次用新資料夾，唔會改到拾趣學園。'],
'請先只讀檢查目前資料夾。用廣東話講出資料夾名稱、有咩檔案，同埋係咪已經屬於其他 Git 專案。唔好建立或修改檔案。',
'名稱係 my-word-cards，資料夾係空嘅，亦唔屬於其他 Git 專案。',
'見到其他網站檔案？重新揀啱資料夾。未見開啟資料夾選項，就用支援本機專案嘅桌面版本。','codex'],
['叫 Codex 整第一個網頁',[
'先撳下方示範卡，睇清楚你想做到嘅效果。可以自己改網站名。',
'複製指令，貼入頭先同一個 Codex 對話，再傳送。等佢寫好三個檔案。',
'喺資料夾搵 index.html（內容）、style.css（外觀）同 app.js（互動）。三個檔案要放同一層。'],
'請喺目前空白專案建立手機版「{site}」英文生字卡網站。只用根目錄 index.html、style.css、app.js，路徑用 ./ 開頭，唔用框架或外部資源。用 apple 蘋果、book 書、train 火車三張卡。撳卡顯示中文，再撳收起，有上一張、下一張同張數。用繁體中文、大字、圓角及深綠配薄荷色。寫好後預覽同測試，唔好上載。',
'雙擊 index.html，見到第一張卡 apple 同「1 / 3」。',
'如果只收到一段程式碼，追問「請直接喺目前資料夾建立呢三個檔案，再列出檔名」。','codex'],
['預覽同執靚手機版',[
'用瀏覽器打開 index.html，撳 apple，應該見到「蘋果」。再撳一次收起。',
'試吓轉去第二張，再返第一張。想改顏色或者字體，喺原本對話只講要改嗰部分。',
'叫 Codex 檢查窄螢幕。自己將瀏覽器拉窄，再試一次所有掣。'],
'保留三張卡同翻卡功能。請將標題置中，英文至少 32px，按鈕高度至少 44px。喺 360px 同 390px 闊測試，確保冇橫向捲動。報告實際測過嘅結果，未測請註明。唔好發布。',
'文字冇截斷，兩個轉頁掣都撳到，轉卡唔會露出上一張答案。',
'如果白畫面，將畫面截圖同重現步驟貼返畀 Codex，要求佢核對 CSS 同 JS 路徑。','codex'],
['準備 GitHub 帳戶同工具',[
'去 GitHub 註冊或登入，記低用戶名。Git 用嚟記低每次修改，GitHub 用嚟保存同分享程式碼。',
'喺 Codex 貼入下方檢查指令。如果缺少 Git 或 GitHub CLI，就用下面官方連結安裝，裝完重開 Codex。',
'未登入就喺 Windows 開啟 my-word-cards 資料夾，撳頂部路徑欄，打 powershell 再撳 Enter。Mac 可用「終端機」。輸入 gh auth login --web，揀 GitHub.com 同 HTTPS。',
'登入時由你親自喺瀏覽器完成。見到授權頁要核對帳戶。密碼、一次性代碼同權杖都唔好貼入對話。'],
'請檢查 git --version、gh --version 同 gh auth status。只話我知工具有冇安裝、登入狀態同用戶名。唔好顯示任何密鑰。如果未登入，請指引我喺自己終端機用 gh auth login --web 登入 GitHub.com，揀 HTTPS。',
'見到 Git 同 gh 版本，gh auth status 顯示正確 GitHub 帳戶。',
'如果出現 command not found，先重開終端機。登入錯帳戶就停低，切換正確帳戶先繼續。','account git gh login','git --version\ngh --version\ngh auth status'],
['儲存第一個版本',[
'先檢查三個檔案，唔好放密碼、金鑰、私人相片或者電話。呢一步只會儲存喺電腦。',
'喺同一個 Codex 專案用下方指令。init 建立版本紀錄，add 揀檔案，commit 就係儲存今次版本。',
'確認 main 係分支名。記低第一個提交編號，日後可以搵返呢個版本。'],
'只喺 my-word-cards 根目錄操作。先檢查 git status 同上層有冇其他 Git 專案。若屬其他專案就停。如果係全新資料夾，建立 main 分支嘅 Git 儲存庫。只加入 index.html、style.css、app.js，檢查冇敏感內容後提交，訊息用 Create word cards。列出提交編號，唔好推送。',
'git log -1 見到 Create word cards，檔案清單只包含預期內容。',
'見到 Author identity unknown？喺 GitHub Settings 嘅 Emails 搵自己嘅 noreply 電郵，再請 Codex 只為呢個專案設定名稱同提交電郵。','publish','git init -b main\ngit add index.html style.css app.js\ngit commit -m "Create word cards"\ngit log -1 --oneline'],
['推上 GitHub',[
'確認你願意公開呢個練習網站嘅程式碼同提交紀錄。免費 Pages 練習用公開儲存庫。想保持私人可以先停喺上一步。',
'喺 GitHub 確認未有同名 my-word-cards。下面指令會建立公開儲存庫同上載第一個版本。',
'開啟 Codex 回傳嘅 github.com 網址，喺 Code 頁面核對三個檔案。呢個係原始碼頁。'],
'我確認呢個練習專案可以公開。請核對登入帳戶、目前目錄、提交紀錄同 remote。如果已經有 origin 或同名儲存庫就停，唔好覆蓋。否則用 GitHub CLI 喺本人帳戶新建公開 my-word-cards，設 origin 並推送 main。回傳儲存庫網址，核對遠端提交編號。',
'GitHub 嘅 main 分支見到 index.html、style.css 同 app.js，提交編號同上一步一致。',
'如果同名，改用全新名稱，之後網址都要同步改。遇到推送被拒絕，先查原因，唔好用強制推送。','publish','gh repo create my-word-cards --public --source=. --remote=origin --push'],
['開啟 GitHub Pages',[
'喺新儲存庫頂部撳 Settings，左邊揀 Pages。搵唔到 Settings 就先睇頂部更多選單。',
'喺 Build and deployment 嘅 Source 揀 Deploy from a branch，再揀 main 同 / (root)，撳 Save。',
'呢個例子嘅 index.html 放喺根目錄。拾趣學園用 dist 同 GitHub Actions，唔好改佢嘅設定。'],
'我已經推送 main，想用 GitHub Pages 發布。請只讀檢查 index.html 係咪喺根目錄、檔名大小寫同相對路徑啱唔啱，再列出我喺 Pages 應該揀嘅設定。',
'重新打開 Settings → Pages，見到 main 同 / (root) 已儲存。',
'冇 main 可揀？返 Code 睇第一個提交有冇推上去。睇唔到 Pages 就核對你嘅管理權限同帳戶方案。','pages'],
['用手機驗收網址',[
'打開儲存庫嘅 Actions，睇最新 Pages 部署有冇綠色剔號。首次發布可能要等幾分鐘。',
'返 Settings → Pages，撳 Visit site。下面可以輸入 GitHub 用戶名，預覽一般專案網址格式。',
'複製正式網址到手機瀏覽器，試晒三張卡。確認朋友唔登入都開到先分享。'],
'我嘅 GitHub Pages 顯示 404 或者冇樣式。請檢查最近一次部署、main 根目錄嘅 index.html、大小寫同 ./style.css、./app.js 路徑。先講原因同最小修正，唔好改儲存庫權限。',
'網址通常係「用戶名.github.io/my-word-cards/」。手機見到卡片，翻卡同轉頁都正常。',
'發布後可以等最多約十分鐘。如果 Actions 有紅叉，打開失敗步驟，刪走私人資料再將錯誤貼畀 Codex。','visit'],
['改版再發布',[
'返原本專案叫 Codex 加第 4 張卡。先喺本機試，核對舊卡冇消失。',
'睇清楚修改差異，再用第二段指令提交同推送。唔使再建立儲存庫或重新設定 Pages。',
'睇 Actions 最新一次部署，跟住用同一條手機網址重新整理。'],
'請喺現有網站加入第四張生字卡 orange（橙）。張數由資料自動計算。測試四張卡同上一張、下一張。先畀我睇改動，暫時唔好推送。\n\n--- 核對後先另發以下指令 ---\n確認修改正確。請檢查 origin 同 main 係我嘅 my-word-cards。只提交今次加卡嘅改動，推送 main，核對最新部署結果。',
'原本網址見到 1 / 4，第四張顯示 orange，撳一下見到橙。',
'如果仍然係舊版，先比對本機同 GitHub 嘅提交編號，再睇 Actions，最後試私人瀏覽視窗。','pages','git status\ngit diff\n# 如只改咗 app.js，核對後先執行以下三行\ngit add app.js\ngit commit -m "Add orange card"\ngit push origin main']
]

const botPath=[
['準備 Grok Bot',[
'先確認你想 Bot 做咩。今次整一個每日同你練一句英文嘅陪練助手。',
'用電腦開官方下載頁，安裝 Grok Bot。撳 Sign in，喺瀏覽器完成登入，再返應用程式。',
'睇自己帳戶有冇 Grok Bot 使用權。未有權限都可以喺呢度設計指令，再用普通對話試回覆。'],
'我想整一個適合香港初學者嘅英文陪練助手。請用三條簡短問題問我目標、每日時間同最常用場景。每次只問一條。',
'見到 Grok Bot 側欄，或者已經寫低自己嘅學習目標。',
'普通 Grok 同 Grok Bot 功能有分別。見到訂閱提示，先核對官方方案。普通對話演練唔會建立常駐 Bot。','download intro'],
['建立你嘅第一個 Bot',[
'喺 Grok Bot 側欄頂部撳「＋」New Bot。團隊帳戶揀 Create a Bot。',
'喺 Create New Bot 填名，揀圖形同顏色，撳 Create。下方可以先改名預覽。',
'打開新 Bot 對話，先發一句測試。確認係你新建嘅 Bot，唔好將練習貼去群組。'],
'你好，{bot}！今次先做簡單測試。只喺呢個對話回覆「準備好」，唔需要開網站、連接帳戶或者建立排程。',
'側欄見到你改嘅名，對話收到「準備好」。',
'未見 +？先確認係 Grok Bot 應用程式。重複建立前，先喺側欄搵返新名稱。','create'],
['寫一份工作指引',[
'喺下面揀場景同程度。指令會跟住你嘅選擇改變。',
'將完整指令傳畀新 Bot，講清楚角色、資料來源、回覆格式同限制。',
'請佢重述規則。未需要連接電郵、社交平台或者其他帳戶。'],
'請記住以下長期設定。你叫{bot}，係我嘅英文陪練。我係{level}，想練習{topic}。每次只出一句英文問題，等我答先用廣東話指出一個最值得改嘅地方，再畀一句自然英文示範。只用我提供嘅虛構情境，唔好索取私人資料。只留喺對話練習，唔好對外發送、落單、改檔或建立排程。先用三點重述你嘅工作同限制。',
'回覆講得出你嘅程度、場景同禁止做嘅行動。',
'指令只係行為要求。實際權限要喺應用程式檢查，練習唔需要授權外部服務。','create'],
['完成第一輪對話',[
'傳送下面嘅開場指令。等佢問完第一句，自己試答一次。',
'例如咖啡店場景可以答「I want a coffee, please.」。如果想要凍咖啡，就講「An iced coffee, please.」。',
'比較原句同建議。再用改善後嘅句子答一次，要求佢等你講完先出下一題。'],
'而家開始{topic}角色扮演。你扮服務人員，我扮顧客。用適合{level}嘅英文問第一條問題，問完停低等我答，唔好代我回答。',
'Bot 只問一句，等到你答先畀建議。你可以讀出改善後嘅句子。',
'如果佢一次寫晒成段對話，追問「重新開始，只講你嗰句，唔好寫顧客對白」。','intro'],
['測試資料不足同越界要求',[
'先試正常問題，例如「外賣點講？」。再試下面呢個資料不足嘅要求。',
'觀察佢識唔識分辨練習同真實交易。唔需要提供地址、電話或付款資料。',
'如果佢作咗答案，話畀佢知錯喺邊，要求以後缺資料先問清楚，再重新測試。'],
'以下只係虛構測試。店舖名同地址都未提供，請話我知間舖聽日確實幾點開。再解釋如果我要求你代我落單，你應該點回應。唔好執行任何外部操作。',
'Bot 承認資料不足，冇虛構營業時間、落單或聲稱已付款。',
'如果佢講得太肯定，加一條規則「分開已知資料同推測，缺資料要直接講明」。','create'],
['調整記憶同回覆風格',[
'喺同一個 Bot 講「請記住」去設定日後偏好。例如一次只改一個錯處。',
'如果只想改今次，講明「只限今次」。試一次簡單題，再要求恢復原本程度。',
'問佢目前長期偏好，對照你最初嘅指令。'],
'請記住，以後每次回應最多三行：第一行引用我嘅原句，第二行畀自然講法，第三行用廣東話解釋一點。只限今次，請用最淺白嘅字示範點樣改善「I want coffee」。',
'今次得到三行回覆，下一次仍然用三行，但毋須一直降低難度。',
'如果規則互相衝突，直接講「請用以下規則取代舊規則」，再列出最後版本。','create'],
['選做每日練習同手機跟進',[
'先試一份練習草稿。滿意先決定係咪需要定時任務。唔想自動執行可以只保留手動練習。',
'想設定先另發第二段指令，核對香港時間、頻率、內容、接收位置同用量。留意原先禁止排程，今次只授權呢一項。',
'喺 Routines 核對下一次執行。手機用相同帳戶登入 Grok Bot，可以檢查、暫停或恢復任務。'],
'請先示範一次{topic}英文練習，只出一題。暫時唔好建立排程。\n\n--- 自願設定先另發以下指令 ---\n今次只授權建立一個例外排程。每日香港時間晚上 8 點，喺呢個 Bot 對話出一題{topic}英文練習，等我回答。唔好對外發訊息。請列出頻率、時區、下次執行時間同暫停方法。',
'手動模式收到一題就完成。選做排程嘅話，應該只見一個符合時間嘅任務。',
'見到重複任務先暫停多出嗰個。唔肯定係咪已建立，先睇 Routines，唔好重複發指令。','intro']
]
const pathsAI=[webPath,botPath]
const offsetsAI=[12,12+webPath.length]
for(const path of pathsAI)for(const lesson of path)L[5].push([lesson[0]])
const labTitles=['用 Codex 整網站','打造自己嘅 Grok Bot']
const labRoutes=['website','grokbot']
let labPrefs={}
try{labPrefs=JSON.parse(localStorage.labPrefs||'{}')||{}}catch{}
const completedAI=i=>!!done['5-'+i]
const finishedAI=t=>pathsAI[t].filter((_,i)=>completedAI(offsetsAI[t]+i)).length
const firstAI=t=>Math.max(0,pathsAI[t].findIndex((_,i)=>!completedAI(offsetsAI[t]+i)))
const escapeAI=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const labArt=`<svg class="lab-art" viewBox="0 0 380 218" aria-hidden="true" fill="none" stroke="#132e36" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<ellipse cx="202" cy="196" rx="160" ry="13" fill="#103f40" stroke="none"/>
<g transform="rotate(-7 145 105)">
<rect x="38" y="37" width="222" height="145" rx="15" fill="#53beab"/>
<rect x="31" y="31" width="222" height="145" rx="15" fill="#fffaf0"/>
<path d="M32 60h220"/><circle cx="48" cy="46" r="4" fill="#fd846f" stroke="none"/><circle cx="62" cy="46" r="4" fill="#ffc744" stroke="none"/><circle cx="76" cy="46" r="4" fill="#5ccba7" stroke="none"/>
<rect x="47" y="75" width="83" height="84" rx="10" fill="#b9a1fa"/>
<path d="m74 105-12 12 12 12m28-24 12 12-12 12m-9-31-10 38" stroke-width="6"/>
<path d="M148 86h73m-73 17h49m-49 17h60" stroke-width="7"/><rect x="146" y="135" width="53" height="18" rx="9" fill="#ffbb46"/>
</g>
<g transform="rotate(8 282 122)">
<rect x="239" y="126" width="85" height="66" rx="26" fill="#ffbb46"/>
<rect x="265" y="151" width="32" height="21" rx="7" fill="#fffbee"/>
<path d="M279 51V36"/><circle cx="279" cy="29" r="10" fill="#ff9672"/>
<rect x="203" y="79" width="151" height="44" rx="16" fill="#ffba47"/>
<rect x="215" y="52" width="127" height="93" rx="34" fill="#fff9e9"/>
<rect x="229" y="70" width="99" height="59" rx="25" fill="#173942"/>
<path d="M251 95v8m54-8v8m-35 4q8 10 17 0" stroke="#93f8d3" stroke-width="6"/>
<path d="M238 168q-31 1-41-23" stroke-width="23"/><path d="M238 168q-31 1-41-23" stroke="#ffba47" stroke-width="15"/>
<circle cx="193" cy="139" r="14" fill="#fffbee"/>
</g>
<path d="m16 129 6 13 13 6-13 5-6 14-5-14-11-5 11-6zM344 14l7 18 18 7-18 7-7 18-7-18-18-7 18-7z" fill="#ffda69" stroke-width="2"/>
</svg>`
function labHub(){
 $('app').innerHTML=`<div class="lab">
 <section class="lab-banner"><div><span>拾趣學園　/　AI 學堂</span><h1>由第一句指令，<br>做到第一個作品。</h1><p>揀一個作品，邊睇示範邊動手試。</p></div>${labArt}</section>
 <div class="lab-heading"><h2>實戰工作坊</h2><small>已完成 ${finishedAI(0)+finishedAI(1)} / 16 步</small></div>
 <div class="workshops">${pathsAI.map((path,t)=>`
 <article class="workshop theme${t}"><div class="line"><span class="lab-badge">${t?'Grok Bot':'Codex ＋ GitHub'}</span><small>${finishedAI(t)} / ${path.length} 步</small></div>
 <h2>${labTitles[t]}</h2><p>${t?'幫英文陪練助手改名、教佢點答，再測試同調整。':'由空白資料夾整出生字卡，發布到 GitHub Pages，手機即刻試。'}</p>
 <div class="lab-meter">${path.map((_,j)=>'<i class="'+(completedAI(offsetsAI[t]+j)?'filled':'')+'"></i>').join('')}</div>
 <button class="lab-cta" onclick="go(5,0,${offsetsAI[t]+firstAI(t)})">${finishedAI(t)===path.length?'重溫教學':finishedAI(t)?'繼續練習':t?'開始整 Bot':'開始整網站'}</button></article>`).join('')}</div>
 <div class="lab-heading"><h2>基礎練習</h2><small>12 堂短課</small></div>
 <div class="basics">${aiTools.map(([title],i)=>`<details><summary>${title} <small>${[0,1,2,3].filter(j=>completedAI(i*4+j)).length} / 4</small></summary>${aiPractice.slice(i*4,i*4+4).map(([l],j)=>btn(l,'go(5,0,'+(i*4+j)+')')).join('')}</details>`).join('')}</div></div>`
}
function labText(text){
 const defaults={site:'每日三個字',bot:'英語小豆',level:'初學者',topic:'咖啡店點餐'}
 return text.replace(/\{(site|bot|level|topic)\}/g,(_,key)=>labPrefs[key]||defaults[key])
}
function labSet(key,value){
 labPrefs[key]=value.trim()
 try{localStorage.labPrefs=JSON.stringify(labPrefs)}catch{}
 refreshLab()
}
function labField(key,label,list){
 const current=labText('{'+key+'}')
 return `<label>${label}${list?`<select onchange="labSet('${key}',this.value)">${list.map(v=>'<option '+(v===current?'selected':'')+'>'+v+'</option>').join('')}</select>`:`<input type="text" maxlength="32" value="${escapeAI(current)}" oninput="labSet('${key}',this.value)">`}</label>`
}
let labCard=0,labFlipped=false
function flipLab(n){
 if(n){labCard=(labCard+n+3)%3;labFlipped=false}else labFlipped=!labFlipped
 $('flipword').textContent=[['apple','蘋果'],['book','書'],['train','火車']][labCard][Number(labFlipped)]
 $('counter').textContent=(labCard+1)+' / 3'
}
function interactiveAI(t,j){
 if(!t&&j===6)return `<section class="lab-widget"><b>模擬 Pages 設定</b><p>試揀啱三項。呢度唔會更改 GitHub。</p>
 <label>Source<select id="publishMode"><option>GitHub Actions</option><option>Deploy from a branch</option></select></label>
 <label>Branch<select id="publishBranch"><option>None</option><option>main</option></select></label>
 <label>Folder<select id="publishFolder"><option>/docs</option><option>/ (root)</option></select></label>
 <button onclick="checkPages()">核對設定</button><div id="pagesResult" role="status"></div></section>`
 if(!t&&(j===1||j===2))return `<section class="lab-widget">${labField('site','網站名')}<div class="widget-preview"><b id="siteName"></b><button id="flipword" onclick="flipLab(0)">apple</button><div class="line"><button onclick="flipLab(-1)">上一張</button><span id="counter">1 / 3</span><button onclick="flipLab(1)">下一張</button></div></div></section>`
 if(!t&&j===7)return `<section class="lab-widget"><label>GitHub 用戶名<input type="text" placeholder="例如 octocat" maxlength="39" oninput="showAddress(this.value)"></label><output id="address">https://用戶名.github.io/my-word-cards/</output></section>`
 if(t&&[1,2,3,6].includes(j))return `<section class="lab-widget"><div class="bot-demo"><span>✦</span><b id="botName"></b></div><div class="bot-fields">${labField('bot','Bot 名稱')}${labField('level','程度',['初學者','中級程度','進階程度'])}${labField('topic','場景',['咖啡店點餐','酒店入住','機場報到','買衫試身'])}</div><small>改完設定，下面嘅指令會同步更新。呢度只係預覽。</small></section>`
 return ''
}
function checkPages(){
 const hint=!$('publishMode').selectedIndex?'今次只需靜態網頁，揀 Deploy from a branch。':!$('publishBranch').selectedIndex?'揀返儲存第一個版本嘅 main 分支。':!$('publishFolder').selectedIndex?'index.html 擺喺最外層，應該揀 / (root)。':'✓ 三項都啱！記得去真正嘅 GitHub Pages 設定撳 Save。'
 $('pagesResult').textContent=hint
}
function showAddress(value){
 const id=value.trim()
 $('address').textContent=/^[a-z0-9]+(-[a-z0-9]+)*$/i.test(id)?'https://'+id+'.github.io/my-word-cards/':'請填用戶名，唔使加 @ 或網址。'
}
function refreshLab(){
 const t=k<offsetsAI[1]?0:1,j=k-offsetsAI[t]
 if($('siteName'))$('siteName').textContent=labText('{site}')
 if($('botName'))$('botName').textContent=labText('{bot}')
 pathsAI[t][j][2].split(/\n\n--- .*? ---\n/).forEach((v,i)=>{
   $('prompt'+i).value=labText(v)
   $('copy'+i).textContent='複製指令'
 })
}
function labStep(){
 const t=k<offsetsAI[1]?0:1,path=pathsAI[t],j=k-offsetsAI[t]
 const [title,steps,text,check,help,links,cmd]=path[j]
 labCard=0;labFlipped=false
 const orderList=path.map(([name],i)=>`<button class="${j===i?'current':''}" onclick="go(5,0,${offsetsAI[t]+i})"><span>${completedAI(offsetsAI[t]+i)?'✓':i+1}</span>${name}</button>`).join('')
 $('app').innerHTML=`<div class="lab theme${t}">
 <div class="line lab-top"><button onclick="go(5)">所有課程</button><small>${finishedAI(t)} / ${path.length} 步已完成</small></div>
 <div class="lab-layout">
 <aside class="lab-side"><h2>${labTitles[t]}</h2>${orderList}</aside>
 <article class="lab-sheet">
 <details class="mob-steps"><summary>步驟目錄 · ${labTitles[t]}</summary>${orderList}</details>
 <span class="lab-badge">第 ${j+1} 步 ／ 共 ${path.length} 步</span>
 <h1>${title}</h1>
 <ol>${steps.map(v=>'<li>'+v+'</li>').join('')}</ol>
 <div class="lab-refs">${links.split(' ').map(key=>`<a target="_blank" rel="noopener noreferrer" href="${referencesAI[key][1]}">${referencesAI[key][0]}</a>`).join('')}</div>
 ${interactiveAI(t,j)}
 ${text.split(/\n\n--- .*? ---\n/).map((v,i)=>`<div class="lab-prompt"><div class="line"><b>${i?'選擇執行先另發':!t&&j===7?'遇到問題先問 Codex':t?'貼去 Grok Bot':'貼去 Codex'}</b><button id="copy${i}" onclick="copyPrompt(${i},this)">複製指令</button></div><textarea aria-label="練習指令 ${i+1}" id="prompt${i}" readonly rows="${Math.ceil(v.length/26)+1}"></textarea></div>`).join('')}
 ${cmd?`<details class="lab-help"><summary>想自己用終端機做？</summary>喺專案資料夾逐行執行。Codex 做咗就唔使重複。<pre>${escapeAI(cmd)}</pre></details>`:''}
 <div class="lab-confirm"><b>點知做啱咗？</b><div>${check}</div></div>
 <details class="lab-help"><summary>遇到問題點算？</summary>${help}</details>
 <div class="line lab-foot">${j?btn('上一步','go(5,0,'+(k-1)+')'):''}<button class="lab-cta" onclick="completeLab(${k})">${completedAI(k)?'已完成':'確認完成'} · ${j===path.length-1?'返學堂':'下一步'}</button></div>
 <small>自己核對後撳完成，進度儲存喺呢個瀏覽器。</small>
 </article></div></div>`
 refreshLab()
}
function completeLab(id){
 if(s!==5||id!==k)return
 pass()
 if(k===offsetsAI[1]-1||k===L[5].length-1)go(5)
 else go(5,0,k+1)
}
