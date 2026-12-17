const $=s=>document.querySelector(s),main=$('main'),topics=['全部文章','山水地理','土家民俗','乡村生活']
const nav={home:'首页',all:'资讯档案',c1:topics[1],c2:topics[2],c3:topics[3],guide:'旅行指南',video:'影像馆',about:'关于本站'}
const byDate=[...docs].sort((a,b)=>b.refs[0].date.localeCompare(a.refs[0].date))
let saved=[],slide=0
try{saved=JSON.parse(localStorage.qingshui||'[]').filter(i=>docs[i])}catch{}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pic=i=>`<div class="pic" style="--x:${[.5,50,99.5][i%3]}%;--y:${[.5,50,99.5][Math.floor(i/3)]}%"></div>`
const heading=(s,url,label='查看全部')=>`<div class="heading"><h2>${s}</h2>${url?`<a href="#${url}">${label}　→</a>`:''}</div>`
const meta=x=>`<div class="meta"><b>${topics[x.cat]}</b><time>${x.refs[0].date}</time></div>`
const card=(x,type='card')=>`<a class="${type}" href="#a${x.id}">${pic(x.img)}<div>${meta(x)}<h3>${x.title}</h3><p>${x.lead}</p></div></a>`
const grid=(ids,style='')=>`<div class="grid ${style}">${ids.map(i=>card(docs[i])).join('')}</div>`
const news=x=>`<a class="news" href="#a${x.id}"><time>${x.refs[0].date.slice(5)}</time>${x.title}</a>`
const crumb=s=>`<div class="crumb"><a href="#home">首页</a>　/　${s}</div>`
function focusStory(n){
slide=(n+4)%4
let [i,label]=[[0,'龙缸天坑，山巅之下有深谷'],[1,'篝火燃起，一起去赶女儿会'],[3,'清水湖上，十二艘船围起金秋'],[14,'油菜花开，龙灯舞进老院坝']][slide]
let x=docs[i]
$('.hero').innerHTML=pic(x.img)+`<a class="veil" href="#a${i}"><span>封面故事　/　${topics[x.cat]}</span><div class="headline">${label}</div><div>${x.lead}</div></a>
<div class="controls">${[0,1,2,3].map(j=>`<i class="${j===slide?'current':''}"></i>`).join('')}<button aria-label="上一张" onclick="focusStory(slide-1)">←</button><button aria-label="下一张" onclick="focusStory(slide+1)">→</button></div>`
}
const trips=[
['地质一日','从崖顶到洞厅',0,'上午 · 龙缸天坑','先沿开放的观景步道看天坑轮廓，再到云端廊桥一带观察岩壁的层次。','下午 · 龙洞','把后半天留给地下空间，比较石笋和钟乳石的生长方向。入洞前确认开放范围和末班接驳时间。',[0,8,13],'云阳龙缸景区'],
['湖山两日','湖边慢行，草场看云',2,'第一天 · 清水湖','从开放的湖岸观景点看渔船和峡谷，午后了解当地鱼产品，夜宿清水乡。','第二天 · 岐山草场','早上出发前查好山顶天气。把上午留给草场和林缘，午后预留返程与停车时间。',[3,12,7],'云阳县清水湖'],
['村落半日','沿田埂走进土家村落',5,'第一站 · 七里村','从公共道路看油稻田的层次，春天赏花，秋天看稻。花期和农时随天气变化。','第二站 · 竹台村','观察木楼怎样顺着坡地展开。老院落也可能是私人住宅，进入或拍摄前先征得住户同意。',[14,16,19],'云阳县清水土家族乡七里村']]
function plan(n){
let [name,title,img,a,b,c,d,ids,place]=trips[n]
$('.planner').innerHTML=`<div class="tabs">${trips.map(([t],i)=>`<button class="${i===n?'active':''}" onclick="plan(${i})">${t}</button>`).join('')}</div><div class="plan">${pic(img)}<div><h3>${title}</h3><p><b>${a}</b><br>${b}</p><p><b>${c}</b><br>${d}</p><a class="btn" href="https://uri.amap.com/search?keyword=${encodeURIComponent(place)}" target="_blank" rel="noopener">高德地图查起点 ↗</a>　<a class="accent" href="#a${ids[0]}">延伸阅读 →</a></div></div>`
}
const clips=[['清水女儿会 · 山乡节庆现场',1,'7533932015696989486'],['雨后龙缸 · 从云海上空看天坑',0,'7638105835877499270'],['峡谷深处 · 清水湖的水色',2,'7687125463659154715']]
const videos=()=>`<div class="grid">${clips.map(([t,i,id])=>`<a class="clip" href="https://www.iesdouyin.com/share/video/${id}" target="_blank" rel="noopener">${pic(i)}<h3>${t}</h3><small>抖音原片　↗</small></a>`).join('')}</div>`
function home(){
let x=docs[6]
main.innerHTML=`<section class="duo"><div class="hero"></div><div>${heading('清水要闻','all','更多报道')}<a class="top" href="#a6"><small>交通　 /　 ${x.refs[0].date}</small><h3>${x.title}</h3><p>${x.lead}</p></a>${[7,8,5,9,10].map(i=>news(docs[i])).join('')}</div></section>
<a href="#a23"><section class="facts">${[['102 km²','乡域面积'],['14','村与社区'],['74.5%','森林覆盖率'],['210 – 1680 m','海拔跨度']].map(([n,t])=>`<div><span class="number">${n}</span>${t}</div>`).join('')}</section></a>
<section>${heading('山水与村落','c1','山水地理')}${grid([12,3,0,23],'four')}</section>
<section class="dark">${heading('土家风物','c2','民俗专栏')}<div class="plan"><a href="#a15">${pic(4)}</a><div><small>手艺　 /　 土家织锦</small><a href="#a15"><h1>一根棉线怎样变成西兰卡普</h1></a><p>从捻线到织边，跟着孩子们的手，看一朵花如何在织机上慢慢成形。</p>${[17,18,16].map(i=>`<a href="#a${i}" class="news">↗　${docs[i].title}</a>`).join('')}</div></div></section>
<section>${heading('乡里人物与物产','c3')}${grid([2,19,7])}</section>
<section>${heading('行走清水','guide','出行问答')}<div class="planner"></div></section>
<section>${heading('影像馆','video','原片索引')}${videos()}</section>
<section class="split"><div>${heading('旧闻新读','all','按年份查阅')}${[13,14,19,21].map(i=>`<a class="news" href="#a${i}"><time>${docs[i].refs[0].date}</time>${docs[i].title}</a>`).join('')}</div>${side()}</section>`
focusStory(0);plan(0)
}
function side(){return `<aside><div class="box">${heading('主题索引')}${['龙缸','清水湖','非遗','女儿会','摆手舞','草场','高速','竹台','农业','羊肚菌'].map(t=>`<a class="chip" style="margin:4px" href="#search/${t}">${t}</a>`).join('')}</div></aside>`}
function listing(key,year,page,term=''){
let n=Number(key[1])||0,s=key==='search',fav=key==='saved'
let title=s?'搜索结果':fav?'我的收藏':topics[n]
let items=byDate.filter(x=>s?[x.title,x.lead,x.p,x.q,topics[x.cat],...x.refs.map(r=>r.src)].join(' ').toLowerCase().includes(term.toLowerCase()):fav?saved.includes(x.id):!n||n===x.cat)
let years=[...new Set(items.map(x=>x.refs[0].date.slice(0,4)))]
if(!years.includes(year))year='all'
let links=s||fav?'':`<div class="tabs">${['all',...years].map(y=>`<a class="btn" style="${year===y?'background:#103e36;color:white':''}" href="#${key}/${y}/1">${y==='all'?'全部年份':y}</a>`).join('')}</div>`
items=items.filter(x=>year==='all'||x.refs[0].date.startsWith(year))
let size=s||fav?24:6,pages=Math.ceil(items.length/size);if(!(+page>=1&&+page<=pages))page=1
main.innerHTML=crumb(title)+`<section class="split"><div>${heading(title)}${links}<small>${s?'“'+esc(term)+'”　':''}共 ${items.length} 篇　·　按首条参考报道日期排列</small>${items.slice((page-1)*size,page*size).map(x=>card(x,'listitem')).join('')||`<div class="empty">${fav?'在文章页点「收藏」，即可在本机找到它。':'暂无结果，试试“龙缸”或“非遗”。'}<br><a class="accent" href="#all">浏览全部文章 →</a></div>`}<div class="pages">${pages>1?Array.from({length:pages},(_,j)=>`<a class="btn ${j+1==page?'active':''}" href="#${key}/${year}/${j+1}">${j+1}</a>`).join(''):''}</div></div>${side()}</section>`
}
function article(x){
let others=byDate.filter(y=>y.cat===x.cat&&x!==y).slice(0,4)
main.innerHTML=crumb(`<a href="#c${x.cat}">${topics[x.cat]}</a>　/　正文`)+`<section class="split"><div class="book"><h1>${x.title}</h1><small>清水山志　·　参考报道日期 ${x.refs[0].date}</small><div class="tools"><button class="btn" id="star">${saved.includes(x.id)?'★ 已收藏':'☆ 收藏'}</button><button class="btn" id="copy">复制链接</button><button class="btn" onclick="document.querySelector('.book').style.fontSize=this.textContent==='大字阅读'?'22px':'';this.textContent=this.textContent==='大字阅读'?'默认字号':'大字阅读'">大字阅读</button></div><p class="lead">${x.lead}</p>${pic(x.img)}<small>清水山志 · AI 意象插画</small><p>${x.p}</p><p>${x.q}</p><div class="box"><b>参考资料</b>${x.refs.map(r=>`<a class="reference" href="${r.url}" target="_blank" rel="noopener">${r.src}　${r.date} ↗</a>`).join('')}</div><a href="#a${(x.id+1)%docs.length}">下一篇　${docs[(x.id+1)%docs.length].title} →</a></div><aside>${heading('同栏阅读')}${card(others[0])}${others.slice(1).map(y=>`<a class="news" href="#a${y.id}">${y.title}</a>`).join('')}</aside></section>`
$('#star').onclick=e=>{saved=saved.includes(x.id)?saved.filter(i=>i!==x.id):saved.concat(x.id);e.target.textContent=saved.includes(x.id)?'★ 已收藏':'☆ 收藏';try{localStorage.qingshui=JSON.stringify(saved)}catch{e.target.textContent+='（仅本次）'}}
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='已复制'}catch{prompt('复制当前地址',location.href)}}
}
const faq=[['从云阳县城出发，车程怎么算？','江龙高速和原有盘山公路的车程不同。出发前按具体入口查导航，并确认临时交通管制、停车位置和景区换乘时间。',6],['怎么查龙缸门票与开放情况？','票价、开放时段和高空项目可能分别调整。请查看景区当日公告，尤其留意单独收费项目和停止入园时间。',13],['什么时候可以参加女儿会？','2025 年第九届在 8 月初开幕，2026 年第十届在 7 月末开幕。往届时间仅供参考，新一届请以当地公告为准。',10],['哪些地方适合观察传统民居？','可从竹台村的院落与木楼入手。传统建筑仍可能有人居住，请在公共空间参观。',16],['想看田园风景，选哪个季节？','七里村春季可以看油菜花，秋季可留意水稻成熟期。海拔和天气会影响花期，出发前确认当地情况。',19]]
function route(){
let [key,y,p]=(location.hash.slice(1)||'home').split('/'),x=/^a\d+$/.test(key)?docs[+key.slice(1)]:null
if(!x&&!Object.hasOwn(nav,key)&&!['saved','search'].includes(key))key='home'
let term='';try{if(key==='search')term=decodeURIComponent(y||'')}catch{}
$('input').value=term
$('nav div').innerHTML=Object.entries(nav).map(([k,t])=>`<a class="${k===(x?'c'+x.cat:key)?'active':''}" href="#${k}">${t}</a>`).join('')
if(x)article(x)
else if(key==='home')home()
else if(key==='guide'){
main.innerHTML=crumb('旅行指南')+`<section>${heading('三条路线，慢游清水')}<small>非官方行程建议，实际开放情况请于出行前确认。</small><div class="planner"></div></section><section class="split"><div>${heading('出行问答')}${faq.map(([q,a,i])=>`<details><summary>${q}</summary><p>${a}</p><a class="accent" href="#a${i}">相关阅读 →</a></details>`).join('')}</div><aside class="box"><h3>实用入口</h3><a class="map" href="https://www.yunyang.gov.cn/" target="_blank" rel="noopener">云阳县人民政府 ↗</a><a class="map" href="https://www.cqyylg.com/" target="_blank" rel="noopener">龙缸景区网站 ↗</a>${['云阳龙缸景区','云阳县岐山草场','云阳县清水湖','云阳县清水土家族乡'].map(t=>`<a class="map" target="_blank" rel="noopener" href="https://uri.amap.com/search?keyword=${encodeURIComponent(t)}">地图 · ${t} ↗</a>`).join('')}</aside></section>`;plan(0)
}else if(key==='video')main.innerHTML=crumb('影像馆')+heading('清水影像')+'<p>点击插画前往抖音观看原片，部分设备可能需要打开客户端。封面为示意插画。</p><section>'+videos()+'</section>'+heading('读懂镜头里的清水')+grid([10,8,22])
else if(key==='about')main.innerHTML=crumb('关于本站')+`<section class="split"><div>${heading('关于清水山志')}<p>这是一本面向旅行者和本地读者的独立乡土读本，围绕重庆市云阳县清水土家族乡整理山水、节庆、手艺与村落故事。</p><p>本站参考了<a class="accent" href="https://xuzhengyan-eng.github.io/qingshui-news/">清水土家文化资讯网</a>整理的报道线索，使用 AI 辅助撰写与绘制插画。资料日期沿用报道索引，部分原文可能迁移。插画不代表现场，旅行路线仅供参考。</p><p>收藏仅保存在本机浏览器。站内搜索在本地进行。外部链接由对应平台提供。</p>${heading('报道索引')}${byDate.map(x=>`<a href="#a${x.id}" class="news"><time>${x.refs[0].date}</time>${x.title}</a>`).join('')}</div>${side()}</section>`
else listing(key,y,p,term)
document.title=(x?x.title:nav[key]||'阅读')+' · 清水山志'
scrollTo(0,0)}
$('form').onsubmit=e=>{e.preventDefault();let q=$('input').value.trim();location.hash=q?'search/'+encodeURIComponent(q):'all'}
onhashchange=route;route()

