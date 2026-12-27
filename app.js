'use strict';
const $=s=>document.querySelector(s),fmt=n=>n.toLocaleString('en-US'),H=s=>String(s??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const I=(name,size=18)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||''}</svg>`;
const B=(a,html,c='',v='',label='')=>`<button type="button" data-a="${a}" data-v="${H(v)}" class="${c}" ${label?`title="${H(label)}" aria-label="${H(label)}"`:''}>${html}</button>`
const field=(text,html,c='')=>`<label class="field ${c}"><span>${H(text)}</span>${html}</label>`
const opts=(arr,val)=>arr.map(x=>{let [k,t]=Array.isArray(x)?x:[x,x];return `<option value="${H(k)}" ${String(k)===String(val)?'selected':''}>${H(t)}</option>`}).join('')
const select=(id,arr,val,caption='',c='')=>`<label class="sel ${c}"><select id="${id}" aria-label="${H(caption||id)}">${opts(arr,val)}</select>${I('ChevronDown',15)}</label>`
const modal=$('#modal'),groups=Object.keys(CORE.curriculum),per=12,unique=a=>Array.from(new Set(a)),years=[2026,2025,2024,2023,2022,2021,2020,2019,2018,2017],subjectIcon=['ChartSpline','Sigma','Box','Waypoints','ChartPie']
let closeBack=null
function dlg(title,body,foot='',cls='',back=null){
 closeBack=back;modal.className=cls;modal.innerHTML=`<div class="mtop"><h2>${title}</h2>${B('close',I('X',21),'icon','','关闭')}</div><div class="mbody">${body}</div>${foot?`<div class="mfoot">${foot}</div>`:''}`
 if(!modal.open)modal.showModal()
 modal.querySelector('.mbody').scrollTop=0;document.body.classList.add('locked')
}
function close(force=false){if(closeBack&&!force){let b=closeBack;closeBack=null;b();return}modal.close();$('#paper').innerHTML='';closeBack=null;document.body.classList.remove('locked')}
modal.oncancel=e=>{e.preventDefault();close()}
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}})
let timer
function say(t){const e=toastNode;if(e.parentNode!==(modal.open?modal:document.body))(modal.open?modal:document.body).appendChild(e);e.textContent=t;e.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>{e.classList.remove('on')},2400)}
const toastNode=$('#toast');new MutationObserver(()=>{if(!toastNode.isConnected){document.body.appendChild(toastNode);toastNode.classList.remove('on')}}).observe(modal,{childList:true})
function math(t){return CORE.parts(t).map(p=>{if(!p.math)return H(p.s).replace(/\n/g,'<br>');try{return katex.renderToString(p.s,{...CORE.options,displayMode:p.block})}catch{return `<code class="error">${H(p.s)}</code>`}}).join('').replace(/<br>(?=<span class="katex-display")/g,'')}
function plot(){
 const cv=$('#surface');let W=550,D=184;cv.width=W*3;cv.height=D*3;const g=cv.getContext('2d');g.scale(3,3)
 const line=(p,q,c,w=1)=>{g.beginPath();g.moveTo(...p);g.lineTo(...q);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 for(let i=0;i<W;i+=22)line([i,0],[i,D],'rgba(56,134,112,.085)',.65)
 for(let i=8;i<D;i+=22)line([0,i],[W,i],'rgba(56,134,112,.085)',.65)
 const P=(u,v)=>{
 const x=288+u*176+v*95,y=123+v*43-u*18
 const z=99*Math.exp(-3.5*((u-.08)**2+1.5*(v+.20)**2))-52*Math.exp(-4.2*((u-.65)**2+1.05*(v-.38)**2))+42*Math.exp(-6*((u+.75)**2+(v-.48)**2))
 return [x,y-z]
 }
 const step=1/22,N=30,M=21
 g.setLineDash([3,4]);line([306,10],[306,180],'#86b8a9',.85);line([99,149],[518,96],'#91bbb0',.85);line([170,43],[452,182],'#91bbb0',.85);g.setLineDash([])
 for(let j=-M;j<M;j++){
 const v=j*step,points=[]
 for(let i=-N;i<=N;i++)points.push(P(i*step,v))
 for(let i=N;i>=-N;i--)points.push(P(i*step,v+step))
 g.beginPath();points.forEach(([x,y])=>g.lineTo(x,y));g.closePath()
 g.fillStyle=`hsl(${164+4*v} 46% ${91+4*v}% / .94)`;g.fill()
 for(let i=-N;i<N;i++){
 const u=i*step
 line(P(u,v),P(u+step,v),`rgba(9,119,96,${.70-.13*Math.abs(v)})`,.85)
 line(P(u,v),P(u,v+step),'rgba(24,130,104,.52)',.75)
 }
 }
 for(let [u,v] of [[-.5,.18],[.27,-.05],[.91,-.23]]){let [x,y]=P(u,v);g.setLineDash([2,3]);line([x,y],[x,y-35],'#548f80');g.setLineDash([]);g.beginPath();g.arc(x,y,3.5,0,7);g.fillStyle='#127962';g.fill();g.strokeStyle='#f4fffa';g.lineWidth=1.2;g.stroke()}
 for(let [x,y] of [[174,52],[373,30],[484,64],[110,115]]){line([x-3,y],[x+3,y],'#35846e');line([x,y-3],[x,y+3],'#35846e')}
}
const DB='shuyan-v1';let db
async function openDB(){
 db=await new Promise((rs,rj)=>{let r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>rs(r.result);r.onerror=()=>rj(r.error)})
}
function kv(key,val){return new Promise((rs,rj)=>{let tx=db.transaction('kv',val===undefined?'readonly':'readwrite'),os=tx.objectStore('kv'),r=val===undefined?os.get(key):os.put(val,key);tx.oncomplete=()=>rs(r.result);tx.onabort=()=>rj(tx.error)})}
let state={layout:{},cart:[],fav:[],sheets:[],title:'数学专业考研专题讲义',subtitle:'',space:'0'},extra=[],dbWarn=false
// 旧备份可能引用已撤下的题号。保留对应记录，不让失效项阻断其余讲义。
const retired=id=>typeof id==='string'&&/^practice-[PXF]\d{2}$/.test(id)
function separateRetired(v){
 let total=0
 for(const list of ['cart','fav']){
  const old=v[list].filter(retired)
  if(!old.length)continue
  v.archivedIds={...v.archivedIds,[list]:old}
  v[list]=v[list].filter(id=>!retired(id));total+=old.length
 }
 return total
}
function save(){try{localStorage.setItem(DB,JSON.stringify(state))}catch{say('当前浏览器无法保存，请及时备份。')}}
let page='pool',mode='',openGroups=new Set(['数学分析']),bank=[],byId=new Map(),schools=[],books=[],pos=1,matches=[],F=defaults(),sort='',chosen=[],editSheet='',extrasOnly=false
function defaults(){return {sub:'',topic:'',kind:'',school:'',book:'',year:'',type:'',check:'',keyword:''}}
function reset(){F=defaults();pos=1;mode='';sort='';extrasOnly=false;$('#query').value=''}
const curated=['e-MA2426-P103-Q009','e-MA2426-P044-Q001','b-AG-WT-C01-S04-EX03','e-GA2426-P050-Q006','e-MA2426-P035-Q006','e-MA2426-P003-Q001','e-MA2426-P044-Q004','e-GA2426-P003-Q010','e-MA2426-P035-Q009','e-MA2426-P103-Q003','e-GA2426-P099-Q002','e-MA2426-P035-Q003']
const fold=s=>s.toLowerCase().replace(/[{}\s\\$·（）()，,]/g,'')
function initialize(){
 const map=new Map([...window.BANK,...extra].map(q=>[q.id,q]))
 const aliases={'浙江大学':'浙大','上海交通大学':'上海交大 上交','西安交通大学':'西安交大 西交','中国科学技术大学':'中科大 中国科大 USTC','北京师范大学':'北师大','华东师范大学':'华师大 华东师大','复旦大学':'复旦','上海大学':'上大','上海理工大学':'上理','中山大学':'中大','北京理工大学':'北理工','北京航空航天大学':'北航','华中科技大学':'华科','中国科学院大学':'国科大','哈尔滨工业大学':'哈工大','中国人民大学':'人大','华北电力大学':'华电'}
 bank=Array.from(map.values()).map((q,i)=>{
  const topic=CORE.topic(q),level=CORE.group(q.school),rank=curated.indexOf(q.id)
  let priority=rank!==-1?rank:100+(!q.year?17:2026-q.year)*1e5+(q.status==='待核对'?30000:0)+(level==='985'?0:level?10000:20000)+i%10000
  if(q.kind==='book'&&rank===-1)priority=50000+i
  if(q.id.startsWith('u-'))priority=q.status==='个人选题'?-80000+i:-100000-i
  const idx=fold([q.book,q.section,q.school,q.year,q.code,aliases[q.school],q.text,q.ref,q.subject,topic,CORE.number(q),q.tags.join(' '),q.subject==='数学分析'?'数分':q.subject==='高等代数'?'高代':'',level].join(' '))
  return {...q,topic,level,priority,idx}
 }).sort((a,b)=>a.priority-b.priority)
 byId=new Map(bank.map(q=>[q.id,q]))
 schools=unique(bank.map(q=>q.school).filter(Boolean)).sort((a,b)=>a.localeCompare(b,'zh'))
 books=unique(bank.map(q=>q.book).filter(Boolean)).sort((a,b)=>a.localeCompare(b,'zh'))
 for(let y of bank.map(q=>q.year))if(y&&!years.includes(y))years.push(y)
 years.sort((a,b)=>b-a)
 indexShelves()
}
function header(){
 $('#bar').innerHTML=`<div class="brand">${B('sidebar',I('Menu',22),'icon mobile','','学科目录')}<button class="logo" data-a="home"><img src="brand.svg" alt="">数研题库</button></div>
 <nav>${[['pool','题库选题'],['practice','习题集'],['sheets','我的讲义'],['stats','收录概览']].map(([a,n])=>B('go',n,page===a?'active':'',a)).join('')}</nav>
 <div class="actions">${B('import',I('Upload',17)+'<span>导入试题</span>','secondary','','导入试题')}${B('cart',I('Layers',18)+'<span>讲义篮</span><b>'+state.cart.length+'</b>','primary basket','','讲义篮，已选 '+state.cart.length+' 题')}</div>`
}
const shortTopic=t=>({'反常积分与含参积分':'反常与含参积分','函数列与函数项级数':'函数列与级数','重积分与曲线曲面积分':'多元积分学','线性映射与相似标准形':'线性映射与标准形','二次型与双线性型':'二次型与双线性型'}[t]||t)
function sidebar(){
 const counter={}
 for(const q of bank){counter[q.subject]=(counter[q.subject]||0)+1;if(q.subject!==q.topic)counter[q.topic]=(counter[q.topic]||0)+1}
 $('#side').innerHTML=`<div class="quick">${B('home',I('LayoutGrid')+'全部试题',!mode&&!F.sub&&page==='pool'&&!extrasOnly?'active':'')}${B('fav',I('Bookmark')+'我的收藏<small>'+state.fav.length+'</small>',mode==='fav'&&page==='pool'?'active':'')}</div>
 <div class="label">知识模块${B('fold',I(openGroups.size?'ChevronsLeft':'ListTree',16),'icon','',openGroups.size?'收起全部':'展开全部')}</div>
 <div class="tree">${groups.map((s,i)=>{
 let expanded=openGroups.has(s),list=CORE.curriculum[s].filter(([t])=>counter[t]&&t!==s)
 if(!counter[s])return ''
 return `<div class="branch ${F.sub===s&&page==='pool'?'here':''}">${B('sub',I(subjectIcon[i],19)+s,(!F.topic&&F.sub===s&&page==='pool')?'active':'',s)}${list.length?B('branch',I(expanded?'ChevronDown':'ChevronRight',16),'icon',s,expanded?'收起'+s:'展开'+s):''}</div>`+
 (expanded&&list.length?`<div class="treeitems">${list.map(([t])=>B('topic',H(shortTopic(t))+'<small>'+fmt(counter[t])+'</small>',F.topic===t&&page==='pool'?'active':'',t)).join('')}</div>`:'')
 }).join('')}</div>
 <div class="sideend">${B('imported',I('FolderOpen')+'我的导入<small>'+extra.length+'</small>',extrasOnly&&page==='pool'?'active':'')}${B('backup',I('DatabaseBackup')+'备份与恢复')}</div>`
}

const shelf=window.BOOKSHELF,catalogs=shelf.authors,sectionOf=shelf.section
const study={id:'public',book:'',chapter:'',topic:'',term:'',limit:10}
const shelves={public:[],pei:[],xie:[],fan:[],blank:[]}
function indexShelves(){
 for(const k of Object.keys(shelves))shelves[k]=[]
 for(const raw of [...window.BANK,...extra]){
  const q=byId.get(raw.id),k=shelf.classify(q)
  if(!k)continue
  const loc=shelf.locate(q)
  shelves[k].push({...q,volumeTitle:loc.book,chapterName:loc.chapter})
 }
}
function studyReset(key=study.id,book=''){
 Object.assign(study,{id:key,book,chapter:'',topic:'',term:'',limit:10})
}
function collectionStart(){
 const m=location.hash.match(/^#practice(?:\/(pei|xie|fan|blank|public))?$/)
 if(m){studyReset(m[1]||'public');switchPage('practice')}
 else switchPage('pool')
}
function studyList(){
 const words=study.term.trim().replace(/§\s+/g,'§').split(/\s+/).filter(Boolean).map(fold)
 return shelves[study.id].filter(q=>(!study.book||q.volumeTitle===study.book)&&
  (!study.chapter||q.chapterName===study.chapter)&&
  (!study.topic||q.topic===study.topic||q.tags.includes(study.topic))&&
  words.every(w=>shelf.matches(q,w)))
}
function studyRows(){
 if(!$('#studyGrid'))return
 const rows=studyList(),onpage=rows.slice(0,study.limit),cart=new Set(state.cart)
 const available=rows.filter(q=>!cart.has(q.id))
 $('#studyCount').textContent=fmt(rows.length)+' 题'
 $('#studyGrid').innerHTML=onpage.length?onpage.map(card).join(''):blank('没有匹配的习题','清除筛选','studyClear')
 $('#studyBatch').innerHTML=(rows.length>0&&rows.length<=12&&available.length?B('studyAll',I('Plus',16)+'选入剩余 '+available.length+' 题','textBtn'):'')+B('studyClear','重置筛选','textBtn')
 $('#studyNext').innerHTML=rows.length>onpage.length?B('studyNext','再看 '+Math.min(10,rows.length-onpage.length)+' 题 '+I('ChevronDown',16),'secondary'):''
}
function byFrequency(qs,fn){
 const m=new Map()
 for(const q of qs)for(const key of new Set(fn(q).filter(Boolean)))m.set(key,(m.get(key)||0)+1)
 return Array.from(m,([k,n])=>[k,k+'（'+fmt(n)+'）']).sort((a,b)=>shelf.compare(a[0],b[0]))
}
function publicBooks(){
 const counts=new Map()
 for(const q of shelves.public)counts.set(q.book,(counts.get(q.book)||0)+1)
 return '<div class="studyPublic"><h2>公开习题集 · '+counts.size+' 种</h2><div class="booklist">'+Array.from(counts,([name,count])=>B('book',I('BookOpen',16)+H(name)+'<span>'+fmt(count)+' 题</span>'+I('ChevronRight',16),'',name)).join('')+'</div></div>'
}
function studyFilters(){
 const pool=shelves[study.id],booksHere=byFrequency(pool,q=>[q.volumeTitle])
 const byBook=pool.filter(q=>!study.book||study.book===q.volumeTitle)
 const chapters=byFrequency(byBook,q=>[q.chapterName])
 const byChap=byBook.filter(q=>!study.chapter||study.chapter===q.chapterName)
 const topics=byFrequency(byChap,q=>[q.topic,...q.tags])
 const active=study.id==='public'?'全部教材与分册':'全部版本与分册'
 $('#studyBar').innerHTML=select('sbook',[['',active],...booksHere],study.book,'书名与分册')+
   select('schapter',[['','全部章节'],...chapters],study.chapter,'习题章节')+
   select('stopic',[['','全部知识点'],...topics],study.topic,'习题知识点')+
   '<label class="search">'+I('Search',17)+'<input type="search" id="squery" aria-label="在习题集中搜索" placeholder="题号、§ 节号或关键词" value="'+H(study.term)+'"></label>'
 studyRows()
}
function studyView(){
 const key=study.id,s=catalogs[key],pool=shelves[key],pub=key==='public',blankBook=key==='blank'
 const cards=Object.entries(catalogs).map(([k,b])=>{
  const n=shelves[k].length
  return '<button data-a="studyPick" data-v="'+k+'" aria-pressed="'+(k===key)+'" class="sbook '+k+'"><span aria-hidden="true" class="scover"><i>'+b.symbol+'</i></span><span><strong>'+H(b.author)+'</strong><small>'+(n?'本机 '+fmt(n)+' 题':'本机未导入')+'</small></span></button>'
 }).join('')
 const tab=(k,name)=>'<button data-a="studyPick" data-v="'+k+'" aria-pressed="'+(k===key)+'">'+name+'<small>'+fmt(shelves[k].length)+' 题</small></button>'
 const heading=pub?'公开教材与辅导书':blankBook?'裴礼文习题留白本':'《'+s.title+'》'
 const note=pub?'内置 '+unique(pool.map(q=>q.book)).length+' 种':blankBook?'仅本机 · 留白本':'仅本机 · '+s.author
 const help=blankBook?'按留白本的页码和题号定位，与原书分开显示。':pub?'':'题目及出处来自本机导入文件。请按文件所标版本和核对状态使用。'
 const empty='<section class="studyEmpty"><div><strong>当前浏览器还没有这本书的题目</strong><p>可导入带题干、题号和出处的 JSON、JSONL 或 CSV 文件。</p></div>'+B('import','导入习题文件','primary')+'</section>'+publicBooks()
 $('#page').innerHTML=`<div class="pagehead studyhead"><h1>习题集</h1>${B('import',I('Upload',16)+'导入习题','secondary')}</div>
 <p class="studyhint">公开教材可以直接选题。下方三位作者的习题仅显示你在当前浏览器导入的内容。</p>
 <div class="shelf">${cards}</div>
 <div class="readTabs">${tab('public','公开习题集')}${shelves.blank.length||blankBook?tab('blank','裴礼文留白本'):''}${extra.length?B('imported','我的导入 '+I('ChevronRight',15),'textBtn'):''}</div>
 <div class="sdesc"><h2>${H(heading)} <span>${H(note)}</span></h2></div>
 ${help?'<p class="shelp">'+help+'</p>':''}
 ${!pool.length?empty:'<div id="studyBar" class="sbar"></div><div class="sline"><span id="studyCount" role="status"></span><div id="studyBatch"></div></div><div id="studyGrid"></div><div id="studyNext"></div>'}`
 if(pool.length)studyFilters()
}
function chooseSeries(key){
 if(!Object.hasOwn(shelves,key))return
 studyReset(key)
 switchPage('practice',false)
}
function practiceUrl(p){
 const h=p==='practice'?'#practice'+(study.id==='public'?'':'/'+study.id):''
 if((h||location.hash.startsWith('#practice'))&&location.hash!==h){
  try{history.replaceState(null,'',location.pathname+location.search+h)}catch{}
 }
}
window.addEventListener('hashchange',collectionStart)
function switchPage(p,scroll=true){
 practiceUrl(p)
 page=p;document.body.classList.remove('sideopen')
 header();sidebar()
 $('#pool').hidden=p!=='pool';$('#page').hidden=p==='pool'
 if(p==='practice')studyView();if(p==='pool')list();if(p==='sheets')sheets();if(p==='stats')stats()
 if(scroll)window.scrollTo(0,0)
}
function filters(){
 const isBook=F.kind==='book'||F.book
 const sections=(extrasOnly||F.book)?unique(bank.filter(q=>(!extrasOnly||q.id.startsWith('u-'))&&(!F.book||q.book===F.book)&&q.status==='个人选题').map(sectionOf).filter(Boolean)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})):[]
 const org=isBook?select('book',[['','全部教材'],...books],F.book,'教材','org'):select('school',[['','全部院校'],...schools],F.school,'院校','org')
 $('#toolbar').innerHTML=`<div class="tools"><div class="segments">${[['','全部'],['exam','考研真题'],['book','教材习题']].map(([v,n])=>B('kind',n,F.kind===v?'active':'',v)).join('')}</div><div class="filters">${org}${!isBook?select('year',[['','全部年份'],...years],F.year,'年份'):''}${B('more',I('SlidersHorizontal',16)+'筛选','secondary '+(F.type||F.check?'filtered':''))}</div><div class="sort">${I('ArrowDownWideNarrow',17)}${select('sort',[['','默认排序'],['desc','年份从新到旧'],['asc','年份从旧到新'],['school','按来源排序'],['shuffle','随机排序']],sort,'排序')}</div></div>${[F.type,F.check,F.school,F.year,F.book].some(Boolean)?`<div class="frow">${['type','check','school','year','book'].filter(k=>F[k]).map(k=>B('clearOne',H(F[k])+I('X',13),'chip',k)).join('')}${B('clear','重置筛选','textBtn')}</div>`:''}`
 if(sections.length)$('#toolbar').insertAdjacentHTML('beforeend','<div class="personalBrowse">'+select('localSection',[['','全部小节'],...sections.map(sec=>[sec,'§'+sec+' · '+bank.find(q=>q.status==='个人选题'&&sectionOf(q)===sec&&(!F.book||q.book===F.book))?.topic])],F.unit||'','本机习题小节')+'<span>个人选题仅保存在当前浏览器</span></div>')
}
function list(doFilter=true){
 const words=F.keyword.trim().split(/\s+/).filter(Boolean).map(fold)
 if(doFilter){
 const favorites=new Set(state.fav),imported=extrasOnly?new Set(extra.map(q=>q.id)):null
 matches=bank.filter(q=>(!mode||favorites.has(q.id))&&(!imported||imported.has(q.id))&&(!F.unit||sectionOf(q)===F.unit)&&(!F.kind||F.kind===q.kind)&&(!F.sub||F.sub===q.subject)&&(!F.topic||F.topic===q.topic)&&(!F.school||F.school===q.school)&&(!F.book||F.book===q.book)&&(!F.year||F.year==q.year)&&(!F.type||(F.type==='985 / 211'?q.level:q.level===F.type))&&(!F.check||q.status===F.check)&&words.every(w=>q.idx.includes(w)))
 if(sort==='asc'||sort==='desc')matches.sort((a,b)=>!a.year&&!b.year?0:!a.year?1:!b.year?-1:(a.year-b.year)*(sort==='desc'?-1:1))
 if(sort==='school')matches.sort((a,b)=>(a.school||a.book).localeCompare(b.school||b.book,'zh')||b.year-a.year||a.id.localeCompare(b.id))
 if(sort==='shuffle')for(let i=matches.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[matches[i],matches[j]]=[matches[j],matches[i]]}
 }
 let max=Math.max(1,Math.ceil(matches.length/per));pos=Math.min(pos,max)
 chosen=matches.slice((pos-1)*per,pos*per)
 $('#head').textContent=mode?'我的收藏':extrasOnly?'我的导入':F.topic||F.sub||'全部试题'
 $('#total').textContent=fmt(matches.length)+' 道'
 filters()
 $('#results').innerHTML=chosen.length?chosen.map(card).join(''):blank(mode&&!state.fav.length?'还没有收藏试题':extrasOnly&&!extra.length?'还没有导入试题':'没有匹配的试题',extrasOnly?'导入试题':'查看全部试题',extrasOnly?'import':'home')
 const pages=unique([1,pos-2,pos-1,pos,pos+1,pos+2,max]).filter(n=>n>0&&n<=max)
 $('#pager').innerHTML=matches.length?`<span>共 ${fmt(matches.length)} 题</span><div>${pos>1?B('p',I('ChevronLeft'),'icon',pos-1,'上一页'):''}${pages.map((n,i)=>(i&&pages[i-1]<n-1?'<span>…</span>':'')+B('p',n,n===pos?'active':'',n)).join('')}${pos<max?B('p',I('ChevronRight'),'icon',pos+1,'下一页'):''}</div>${B('addPage','本页加入讲义','textBtn')}</div>`:''
}
function blank(msg,action,a){return `<div class="blank">${I('BookOpen',36)}<h3>${msg}</h3>${B(a,action,'secondary')}</div>`}
function addButton(q){let added=state.cart.includes(q.id);return B('add',I(added?'Check':'Plus',17)+(added?'已加入':'加入讲义'),'choose '+(added?'added':''),q.id)}
function favButton(q){let favored=state.fav.includes(q.id);return B('mark',I('Bookmark',20),'icon mark'+(favored?' marked':''),q.id,favored?'取消收藏':'收藏试题')}
function card(q){
 const exam=q.kind==='exam',name=exam?q.school:q.book
 const label=[exam?q.year+' 年':'',q.subject,q.section,CORE.number(q),page==='practice'?q.ref:''].filter(Boolean).map(H).join('<i></i>')
 let t=q.tags.filter(s=>s.length<=12&&s!==q.topic&&s!=='回忆版'&&s!==q.subject&&!/综合题|原文/.test(s))
 const tags=unique([q.topic,...t]).slice(0,3)
 const note=q.status==='个人选题'?'仅本机':q.ref.includes('回忆')?'回忆版':q.status==='待核对'?'待核对':''
 return `<article class="card" id="q-${H(q.id)}"><div class="topline">${B('details',`<span class="orig ${exam?'':'book'}">${I(exam?'Landmark':'BookOpen',17)}${H(name)}</span>${q.level?`<span class="badge">${q.level}</span>`:''}<span class="src">${label}</span>${note?`<span class="status">${note}</span>`:''}`,'source',q.id,'查看详情与出处')}${favButton(q)}</div>
 <div class="problem" data-a="details" data-v="${H(q.id)}">${math(q.text)}</div>
 <div class="bottom"><div class="tags">${tags.map((s,i)=>B('tag',H(s),'tag '+(i===0?'topic':''),s)).join('')}</div>${addButton(q)}</div></article>`
}


const arr=()=>state.cart.map(id=>byId.get(id)).filter(Boolean),baseTitle='数学专业考研专题讲义'
const layout=id=>state.layout[id]||{},nmm=id=>Math.max(0,Math.min(180,Number(layout(id).mm??state.space)||0))
function refreshSelections(){header();sidebar();if(page==='practice')studyRows();else if(page==='pool')list(false);else if(page==='sheets')sheets()}
function selection(id){let i=state.cart.indexOf(id);if(i>=0){state.cart.splice(i,1);delete state.layout[id]}else state.cart.push(id);save();refreshSelections()}
function details(id){
 const q=byId.get(id);dlg('试题详情',`<h3 class="sourceFull">${H(CORE.source(q,false))}</h3><div class="problem">${math(q.text)}</div>
 <div class="reference"><p><b>原始出处</b>${H(q.ref)}</p><p><b>整理状态</b>${H(q.status)}${q.status==='已核对'?'（与题库来源核对）':''}</p>
 <p><b>知识点</b>${unique([q.topic,...q.tags]).map(H).join('、')}</p></div>
 <details><summary>题干 LaTeX 源码</summary><pre>${H(q.text)}</pre></details>`,
 B('edit',I('PencilLine',16)+'编辑副本','textBtn',id)+B('copyQ',I('Copy',16)+'复制题干','secondary',id)+addButton(q),'detail')
}
function checkControl(id,n,yes){return `<label class="checkbox"><input type="checkbox" id="${id}" ${yes?'checked':''}>${n}</label>`}
function openCart(stay=false){
 const y=stay?$('.mbody')?.scrollTop||0:0,qs=arr(),full=state.space==='page'
 let settings=`<div class="compose">
 ${field('讲义标题',`<input id="title" maxlength="80" value="${H(state.title)}" placeholder="给讲义起个名字">`)}
 ${field('副标题',`<input id="subtitle" maxlength="100" value="${H(state.subtitle)}" placeholder="选填，如课程名或授课日期">`)}
 <div class="grid2">${field('统一答题留白',select('space',[['0','紧凑 · 不留白'],['30','少量 · 3 cm'],['60','常规 · 6 cm'],['100','充足 · 10 cm'],['page','每题一页']],state.space,'统一答题留白'))}
 ${field('书写区域',select('ruled',[['blank','空白'],['lines','横线 · 1 cm 行距']],state.ruled?'lines':'blank','书写区域'))}</div>
 <div class="options">${checkControl('mono','黑白打印',state.mono)}${checkControl('student','姓名与日期栏',state.student)}</div></div>`
 let rows=qs.map((q,i)=>`<div class="picked" draggable="true" data-id="${H(q.id)}"><div class="pickhead">${I('GripVertical',16)}<b>${i+1}</b><span>${H(CORE.source(q,false))}</span><div>${i?B('up',I('ChevronUp',17),'icon',q.id,'上移'):''}${i<qs.length-1?B('down',I('ChevronDown',17),'icon',q.id,'下移'):''}${B('remove',I('X',17),'icon',q.id,'移除')}</div></div>
 <div class="problem">${math(q.text)}</div>
 <div class="opts">${full?'每题一页':`<label>留白 <input type="number" inputmode="decimal" min="0" max="18" step=".5" value="${nmm(q.id)/10}" data-mm="${H(q.id)}"> cm</label> ${i?`<label class="checkbox"><input type="checkbox" data-page="${H(q.id)}" ${layout(q.id).page?'checked':''}>另起一页</label>`:''}`}<input class="headingField" data-heading="${H(q.id)}" maxlength="48" placeholder="添加分节标题" value="${H(layout(q.id).heading||'')}"></div></div>`).join('')
 dlg(`讲义篮 <small>${qs.length} 题</small>`,qs.length?settings+`<div class="rowlabel">题目顺序<span>可拖动排序</span>${B('group','按专题排列','textBtn')}${B('clearCart','清空','textBtn danger')}</div>`+rows:blank('讲义篮还是空的','去选题','goPick'),
 qs.length?B('saveSheet',I('Save',16)+'保存讲义','secondary')+B('tex',I('FileCode2',17)+'下载 LaTeX','secondary')+B('preview',I('Printer',17)+'预览与打印','primary'):'','drawer')
 $('.mbody').scrollTop=y
}
function settings(){return {title:state.title.trim()||baseTitle,subtitle:state.subtitle,layout:structuredClone(state.layout),space:state.space,ruled:!!state.ruled,mono:!!state.mono,student:!!state.student}}
function storeSheet(){
 const rec={...settings(),ids:state.cart.slice(),created:Date.now(),id:uid()}
 state.sheets.unshift(rec);save();close(true);say('已保存到「我的讲义」');if(page==='sheets')sheets()
}
function samples(){
 return '<h2 class="presetHead">专题讲义示例</h2><div class="presets">'+PRESETS.map(r=>'<div class="card"><h3>'+H(r.title)+'</h3><p>'+r.subtitle+' · 6 题 · 含答题留白</p><div class="actrow">'+B('editSheet','载入编辑','secondary',r.id)+'<a class="samplepdf" href="samples/'+r.id+'.pdf" target="_blank" rel="noopener">查看 PDF</a>'+B('tex','下载 LaTeX','textBtn',r.id)+'</div></div>').join('')+'</div>'
}
function sheets(){
 $('#page').innerHTML=`<div class="pagehead"><h1>我的讲义</h1>${B('cart',I('Layers')+'当前讲义篮 · '+state.cart.length,'secondary')}</div>
 <p class="subtext">保存在当前浏览器，可用「备份与恢复」迁移到其他设备。</p>`+
 (state.sheets.length?state.sheets.map(r=>`<article class="card sheetItem"><div class="rowlabel">${I('NotebookText',21)}<h3>${H(r.title)}</h3>${B('delSheet',I('Trash2',18),'icon',r.id,'删除讲义')}</div>
 <p>${new Date(r.created).toLocaleDateString('zh-CN')} · ${r.ids.length} 道题${r.ids.some(retired)?'（含已下架题目）':''} · ${r.space==='page'?'一题一页':'A4'} ${H(r.subtitle)}</p>
 <div class="actrow">${B('editSheet',I('Pencil',16)+'载入编辑','secondary',r.id)}${B('tex',I('FileDown',16)+'下载 LaTeX','secondary',r.id)}${B('preview',I('Printer',17)+'预览与打印','primary',r.id)}</div></article>`).join(''):'<div class="emptyLine">在讲义篮中选择「保存讲义」，即可在这里继续编辑。</div>')+samples()
}
function confirmAction(title,info,act,back=null){
 dlg(title,`<div class="confirm">${H(info)}</div>`,B('close','取消','secondary')+B('yes','确定','primary'),'small',back);$('#modal [data-a="yes"]').onclick=()=>{close(true);act()}
}
function stats(){
 const references=unique(shelves.public.map(q=>q.book))
 const qs=bank.filter(q=>q.kind==='exam'),uni=schools.filter(s=>!s.includes('统考')),target=qs.filter(q=>q.level)
 const counts={};for(let q of qs){counts[q.school]??={};counts[q.school][q.year]=(counts[q.school][q.year]||0)+1}
 const list=schools.slice().sort((a,b)=>(Number(!!CORE.group(b))-Number(!!CORE.group(a)))||Object.keys(counts[b]).length-Object.keys(counts[a]).length||a.localeCompare(b,'zh'))
 $('#page').innerHTML=`<div class="pagehead"><h1>收录概览</h1>${B('import',I('Upload')+'导入试题','secondary')}</div>
 <div class="summary">${[['考研真题',qs.length],['985 / 211 真题',target.length],['院校',uni.length],['教材及辅导书',references.length]].map(([n,v])=>`<div><span>${n}</span><strong>${fmt(v)}</strong></div>`).join('')}</div>
 <h2>院校与年份</h2><p class="subtext">数字为已收录题数，点击可查看。横线表示暂无题目。2017–2023 年为选录，2024–2026 年主要来自数分、高代真题汇编。各年均不保证整卷齐全。</p>
 <div class="tablewrap"><table><thead><tr><th>院校 / 联考</th>${years.map(y=>`<th>${y}</th>`).join('')}</tr></thead><tbody>${list.map((s,i)=>`<tr><th>${B('school',H(s),'textBtn',s)} ${CORE.group(s)?`<small>${CORE.group(s)}</small>`:''}</th>${years.map(y=>`<td>${counts[s][y]?B('lookup',counts[s][y],'textBtn',y+'|'+s):'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <h2>本机习题集</h2><p class="subtext">以下书目只统计当前浏览器导入的题目。留白本单独统计。</p>
 <div class="booklist">${[...Object.entries(catalogs).map(([k,b])=>[k,b.author+'《'+b.title+'》']),...(shelves.blank.length?[['blank','裴礼文习题留白本']]:[])].map(([k,name])=>B('studyPick',I('BookOpen')+H(name)+'<span>'+(shelves[k].length?fmt(shelves[k].length)+' 题':'未导入')+'</span>'+I('ChevronRight',16),'',k)).join('')}</div>
 <h2>公开教材与辅导书</h2><p class="subtext">按书名查看题目与原始出处。</p>
 <div class="booklist">${references.map(n=>B('book',I('BookOpen')+H(n)+'<span>'+fmt(shelves.public.filter(q=>q.book===n).length)+' 题</span>'+I('ChevronRight',16),'',n)).join('')}</div>
 <p class="subtext">院校标签按教育部公布的 <a href="https://www.moe.gov.cn/srcsite/A22/s7065/200612/t20061206_128833.html" target="_blank" rel="noopener noreferrer">985 工程</a> 和 <a href="https://www.moe.gov.cn/srcsite/A22/s7065/200512/t20051223_82762.html" target="_blank" rel="noopener noreferrer">211 工程</a> 名单划分，重合院校只显示 985。扩展题目按来源标签归类。</p>`
}
function download(name,txt,mime='text/plain'){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:mime+';charset=utf-8'}));a.download=name.replace(/[\\/:*?"<>|]/g,'-');document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function sheetInfo(id){
 let s=id?[...PRESETS,...state.sheets].find(r=>r.id===id):{...settings(),ids:state.cart}
 if(!s||!s.ids.length)throw new Error('请先加入题目')
 let qs=s.ids.map(id=>byId.get(id))
 if(s.ids.some(retired))throw new Error('讲义包含已下架的题目，请先载入编辑，保留可用题目后另存。')
 if(qs.some(q=>!q))throw new Error('讲义含本设备缺少的导入题，请先恢复备份。')
 return [s,qs]
}
function texFile(id){
 const [s,qs]=sheetInfo(id)
 download(s.title+'.tex',CORE.tex(qs,s),'application/x-tex')
 say('已生成 .tex 文件，请使用 XeLaTeX 编译')
}
let previewId='',version=0
async function preview(id){
 const [s,qs]=sheetInfo(id);previewId=id;let ticket=++version
 $('#paper').innerHTML='';dlg('打印预览',`<div class="previewLead">A4 纵向 · <span id="pageCount">排版中</span> · 建议使用原始比例，关闭浏览器页眉和页脚</div><div id="preview"></div>`,(!id?B('cart','调整排版','secondary'):'')+B('tex',I('FileDown',16)+'下载 LaTeX','secondary',id)+B('print',I('Printer',17)+'打印 / 保存 PDF','primary'),'preview',id?null:()=>openCart())
 let root=$('#preview');root.classList.toggle('mono',!!s.mono);$('#modal [data-a="print"]').disabled=true
 root.innerHTML=`<div class="a4 probe"><div class="printbody"><div class="ptitle"><h1>${H(s.title)}</h1><div>${s.subtitle?H(s.subtitle)+' · ':''}共 ${qs.length} 题 ${s.student?'　姓名 ____________　日期 ____________':''}</div></div>${qs.map((q,i)=>`<div class="pq" data-n="${i}">${s.layout?.[q.id]?.heading?`<h2>${H(s.layout[q.id].heading)}</h2>`:''}<div class="pn">第 ${i+1} 题 <span>${H(q.topic)}</span></div><div class="problem">${math(q.text)}</div><div class="pSource">出处　${H(CORE.source(q))}</div><div class="spaceBox"></div></div>`).join('')}</div></div>`
 root.offsetHeight;await document.fonts.ready
 if(ticket!==version||!root.isConnected)return
 let probe=root.firstElementChild,content=probe.firstElementChild,h=content.clientHeight,nodes=Array.from(content.children)
 let current=null
 function make(){
  let shell=document.createElement('div');shell.className='paperframe';shell.innerHTML=`<div class="a4"><div class="printhead"><b>数研题库</b>数学专业考研</div><div class="printbody"></div><div class="pfoot"></div></div>`;root.append(shell);current=shell.querySelector('.printbody')
 }
 make();current.append(nodes.shift())
 for(let [i,el] of nodes.entries()){
  let q=qs[i],setting=s.layout?.[q.id]||{},force=i>0&&(setting.page||s.space==='page')
  el.querySelectorAll('.katex-display').forEach(d=>{if(d.scrollWidth>d.clientWidth+2)d.style.fontSize=(d.clientWidth/d.scrollWidth*.98)+'em'})
  const mm=s.space==='page'?0:Math.max(0,Math.min(180,Number(setting.mm??s.space)||0))
  let blank=el.querySelector('.spaceBox'),gap=mm*96/25.4,used=Array.from(current.children).reduce((k,n)=>k+n.offsetHeight,0)
  if(force||(i&&el.offsetHeight+gap+used>h-6)){make();used=0}
  current.append(el)
  let remaining=h-el.offsetHeight-used-5
  if(remaining<0){el.style.zoom=Math.max(.4,(h-used-8)/el.offsetHeight);remaining=0}
  let size=s.space==='page'?remaining:Math.min(remaining,gap)
  blank.style.height=Math.max(0,size)+'px'
  if(s.ruled)for(let j=1;j<=Math.floor(size/37.8);j++)blank.insertAdjacentHTML('beforeend','<div class="ruleline"></div>')
 }
 probe.remove()
 let frames=root.querySelectorAll('.paperframe');frames.forEach((f,i)=>f.querySelector('.pfoot').textContent=(i+1)+' / '+frames.length)
 $('#pageCount').textContent=frames.length+' 页，'+qs.length+' 题';$('#modal [data-a="print"]').disabled=false
 scalePages();$('#paper').innerHTML=root.innerHTML;$('#paper').className=root.className
}
function scalePages(){let el=$('#preview');if(!el)return;for(let f of el.children){let s=Math.min(1,(el.clientWidth-2)/794);f.style.width=794*s+'px';f.style.height=1123*s+'px';f.firstElementChild.style.transform='scale('+s+')'}}
window.addEventListener('resize',scalePages)
function doPrint(){

 const before=document.title;document.title=sheetInfo(previewId)[0].title
 const cleanup=()=>{document.body.classList.remove('printing');document.title=before}
 window.addEventListener('afterprint',cleanup,{once:true});document.body.classList.add('printing');window.print();setTimeout(cleanup,1500)
}

const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2)
const fields=['kind','school','year','subject','num','book','ref','text','tags','topic','code']
function basic(q){return Object.fromEntries(fields.filter(k=>q[k]!=null).map(k=>[k,q[k]]))}
function newRow(q){
 let r={};for(let k of fields)r[k]=String(q[k]??'').trim()
 if(!r.kind&&r.book)r.kind='book'
 r.kind=({'真题':'exam','考研真题':'exam','教材':'book','教材习题':'book'})[r.kind]||r.kind
 if(!['exam','book'].includes(r.kind)||!groups.includes(r.subject)||!r.text||!r.num||!r.ref)throw Error('请填写学科、题号、出处和完整题干')
 if(r.kind==='book'){if(!r.book)throw Error('请填写书名和版本');delete r.school;delete r.year}
 else{if(!r.school||!/^(19|20)\d\d$/.test(r.year))throw Error('请填写院校和四位年份');r.year=Number(r.year);delete r.book}
 if(r.text.length>16000||r.ref.length>500||r.num.length>120)throw Error('单题过长，请核对分题和来源')
 r.tags=(Array.isArray(q.tags)?q.tags.map(String):r.tags.split(/[,，、|；]/)).map(t=>t.trim()).filter(Boolean).slice(0,12)
 for(const p of CORE.parts(r.text)){
 if(p.math){if(CORE.unsafe(p.s))throw Error('不支持的公式指令');try{katex.renderToString(p.s,{...CORE.options,displayMode:p.block})}catch{throw Error('请检查公式 '+p.s.slice(0,50))}}
 else if(/\\[\[\]()]|\$/.test(p.s))throw Error('公式分隔符不配对')
 }
 r.topic=CORE.topic(r);r.id='u-'+uid();r.status=q.status==='个人选题'?'个人选题':'待核对';return r
}
function importPane(){
 const example={kind:'exam',school:'示例大学',year:2026,subject:'数学分析',num:'1',ref:'原卷第 1 页',text:'求极限 $\\lim_{n\\to\\infty}1/n$。',tags:['数列极限']}
 dlg('导入试题',`<div class="filecard">${I('FileUp',32)}<h3>批量导入题目</h3><p>支持 JSON、JSONL、CSV 文件，可多选。按题干和出处去重，自动分配知识模块。</p><input id="files" type="file" multiple accept=".json,.jsonl,.csv" hidden><div class="actrow">${B('files','选择文件','primary')}${typeof window.showDirectoryPicker==='function'?B('sync',I('FolderOpen',17)+(syncFolder?'停止同步':'同步文件夹'),'secondary'):''}</div></div><p class="subtext">新增数据保存在当前浏览器。支持文件夹访问的浏览器可选择专用文件夹，页面打开期间每分钟检查一次新增或修改的题库文件。暂不识别扫描 PDF。</p>
 <div class="rowlabel">导入格式${B('template','下载示例 JSON','textBtn')}</div>
 <details><summary>字段说明与格式示例</summary><pre>${H(JSON.stringify(example,null,2))}</pre><p>教材题把 kind 改为 book，用 book 填写作者、书名与版次，省略 school 和 year。text 为题干，行内公式用 $…$，独立公式用 \\[…\\]。JSON 文件为对象数组，反斜线写两次。CSV 第一行填写英文字段名。ref 为页码、章节等定位信息。</p></details>
 <div id="importmsg" role="status"></div>`,B('manual',I('PencilLine',17)+'手动录入一道题','secondary')+B('close','完成','primary'))
}
function manual(q={}){
 const input=(k,p)=>`<input id="m${k}" value="${H(q[k])}" placeholder="${p}">`
 dlg(q.id?'编辑并保存为新题':'录入试题',`<div class="grid2">
 ${field('来源类型',select('mkind',[['exam','考研真题'],['book','教材习题']],q.kind||'exam','来源类型'))}
 ${field('学科',select('msubject',groups,q.subject||F.sub||groups[0],'学科'))}</div><div id="mexam" class="grid2">${field('院校',input('school','院校全称'))}${field('年份',input('year','2026'))}</div>
 <div id="mbookwrap">${field('书名与版次',input('book','请注明作者和版次'))}</div>
 <div class="grid2">${field('原题号',input('num','如 3（2）'))}${field('出处定位',input('ref','章节、页码或原卷名称'))}</div>
 ${field('题干 · 公式用 $…$ 或 \\[…\\]',`<textarea id="mtext" rows="5" placeholder="请输入完整题干">${H(q.text)}</textarea>`)}
 <div id="sample" class="problem"></div><div class="grid2">${field('知识模块','<div id="topicSelect"></div>') }${field('标签（选填）',input('tags','用逗号分开'))}</div><div id="importmsg"></div>`,B('close','取消','secondary')+B('commit','保存到题库','primary'),'editor')
 function typ(){let b=$('#mkind').value==='book';$('#mexam').hidden=b;$('#mbookwrap').hidden=!b;$('#topicSelect').innerHTML=select('mtopic',[['','自动归类'],...CORE.curriculum[$('#msubject').value].map(t=>t[0])],q.topic,'知识模块')}
 $('#mkind').onchange=typ;$('#msubject').onchange=typ;typ();$('#mtext').oninput=()=>$('#sample').innerHTML=math($('#mtext').value);$('#mtext').oninput()
}
function parseFile(text,name){
 text=text.replace(/^\ufeff/,'').trim()
 if(/\.jsonl$/i.test(name))return text.split(/\r?\n/).filter(Boolean).map(x=>JSON.parse(x))
 if(/\.csv$/i.test(name)){
 let grid=[],row=[],s='',quote=false
 for(let i=0;i<=text.length;i++){
 let c=text[i]??'\n'
 if(c==='"'){if(quote&&text[i+1]==='"'){s+='"';i++}else quote=!quote}
 else if(!quote&&(c===','||c==='\n')){row.push(s.trim());s='';if(c==='\n'){grid.push(row);row=[]}}
 else s+=c
 }
 if(quote)throw Error('CSV 引号未闭合')
 let keys=grid.shift();return grid.filter(r=>r.some(Boolean)).map(r=>Object.fromEntries(keys.map((k,i)=>[k,r[i]??''])))
 }
 let raw=JSON.parse(text);return Array.isArray(raw)?raw:raw.questions||[raw]
}
function keyFor(r){return [r.school,r.book,r.year,r.subject,r.num,r.text.replace(/\s+/g,'')].join('|')}
async function addRows(rows,quiet=false){
 if(!db)throw Error('浏览器存储不可用，请检查隐私模式')
 let added=[],keys=new Set(bank.map(keyFor)),bad=[],dups=0
 rows.forEach((r,i)=>{try{let q=newRow(r),k=keyFor(q);if(keys.has(k)){dups++;return}keys.add(k);added.push(q)}catch(e){bad.push('第 '+(i+1)+' 条 · '+e.message)}})
 if(added.length){let next=[...extra,...added];await kv('extra',next);extra=next;initialize();if(!quiet){
   const targets=unique(added.map(shelf.classify))
   if(targets.length===1&&targets[0]){studyReset(targets[0]);switchPage('practice')}
   else{reset();extrasOnly=true;switchPage('pool')}
  }else switchPage(page,false)}
 let msg=`新增 ${added.length} 题，跳过重复 ${dups} 题，未导入 ${bad.length} 题。${bad.slice(0,4).join(' / ')}`
 if($('#importmsg')&&modal.open)$('#importmsg').textContent=msg;else if(!quiet||added.length||bad.length)say(msg)
 return added.length
}
let syncTimer,syncFolder,stamps=new Map(),busy=false
async function filesIn(files,auto=false){
 let all=[]
 for(const f of files){if(f.size>30*1024*1024)throw Error(f.name+' 超过 30 MB');try{all.push(...parseFile(await f.text(),f.name))}catch(e){throw Error(f.name+' 格式错误，请核对示例。')}}
 await addRows(all,auto)
}
async function scan(quiet=false){
 if(busy||!syncFolder)return
 busy=true
 try{let found=[],marks=[]
 for await(const [name,h] of syncFolder.entries()){
 if(h.kind!=='file'||!/\.(json|jsonl|csv)$/i.test(name))continue
 let f=await h.getFile();if(stamps.get(name)===f.lastModified)continue
 found.push(f);marks.push([name,f.lastModified])
 }
 if(found.length){await filesIn(found,quiet);for(const [n,t]of marks)stamps.set(n,t)}else if(!quiet)say('同步已开启，当前没有新题库文件')
 }finally{busy=false}
}
function backup(){
 dlg('备份与恢复',`<p class="note">内置题库可跨设备浏览。收藏、导入记录、讲义篮与已保存讲义保存在当前浏览器，清除站点数据前请下载备份。</p><div class="filecard">${I('DatabaseBackup',28)}<h3>${extra.length} 道导入题 · ${state.fav.length} 道收藏 · ${state.sheets.length} 份讲义</h3>${B('dump',I('Download',16)+'下载本地备份','primary')}</div><input type="file" hidden id="restoreFile" accept=".json"><div id="importmsg"></div>`,B('restore','从备份恢复','secondary')+B('close','完成','primary'),'small')
}
async function restore(file){
 const json=JSON.parse(await file.text()),v=json.state
 if(json.format!==DB||!Array.isArray(json.extra)||!Array.isArray(v?.sheets)||!Array.isArray(v?.cart)||!Array.isArray(v?.fav)||!v.layout)throw Error('请选择数研题库备份')
 let rows=json.extra.map(q=>{const r=newRow(q);if(!/^u-[\w-]+$/.test(q.id))throw Error('备份格式无效');return {...r,id:q.id}})
 const ids=new Set([...window.BANK,...rows].map(q=>q.id))
 if([v,...v.sheets].some(t=>typeof t.title!=='string'||!['0','30','60','100','page'].includes(String(t.space))||!(Array.isArray(t.ids||t.cart)&&(t.ids||t.cart).every(x=>ids.has(x)||retired(x)))))throw Error('备份不完整，未做更改')
 confirmAction('恢复备份','将替换当前浏览器的导入题、收藏及讲义。请先保存当前备份。',async()=>{await kv('extra',rows);extra=rows;state=v;separateRetired(state);save();initialize();reset();switchPage('pool');say('备份已恢复')})
}
function more(){
 dlg('更多筛选',`<div class="grid2">${field('院校范围',select('mType',[['','全部院校'],'985 / 211','985',['211','211（不含 985）']],F.type,'院校范围'))}${field('整理状态',select('mCheck',[['','全部状态'],'已核对','已整理','待核对','个人选题'],F.check,'整理状态'))}</div>
 ${field('学科',select('mSub',[['','全部学科'],...groups],F.sub,'筛选学科'))}<p class="subtext">已核对表示题干与来源记录核对过。回忆版和存疑题请结合出处复核。</p>`,B('clear','重置筛选','textBtn')+B('apply','应用筛选','primary'),'small')
}
function updatePrefs(e){
 let t=e.target,k=t.id
 if(['title','subtitle'].includes(k))state[k]=t.value
 else if(['student','mono'].includes(k))state[k]=t.checked
 else if(k==='ruled')state.ruled=t.value==='lines'
 else if(k==='space'){state.space=t.value;for(const l of Object.values(state.layout))delete l.mm;save();openCart(true);return}
 else{let {mm,page,heading}=t.dataset,id=mm||page||heading;if(!id)return
 const l=state.layout[id]??={}
 if(mm)l.mm=Math.min(180,Math.max(0,Number(t.value)*10))
 if(page)l.page=t.checked
 if(heading)l.heading=t.value
 }save()
}
function move(id,idx){let i=state.cart.indexOf(id);if(i>=0&&idx>=0&&idx<state.cart.length){state.cart.splice(i,1);state.cart.splice(idx,0,id);save();openCart(true)}}
let dragId
modal.ondragstart=e=>{dragId=e.target.closest('.picked')?.dataset.id;if(dragId)e.dataTransfer.setData('text/plain',dragId)}
modal.ondragover=e=>{if(dragId&&e.target.closest('.picked')){e.preventDefault();e.target.closest('.picked').classList.add('over')}}
modal.ondragleave=e=>e.target.closest('.picked')?.classList.remove('over')
modal.ondrop=e=>{if(!dragId)return;e.preventDefault();move(dragId,state.cart.indexOf(e.target.closest('.picked')?.dataset.id));dragId=null}
modal.ondragend=()=>{dragId=null;modal.querySelectorAll('.over').forEach(el=>el.classList.remove('over'))}
document.addEventListener('input',e=>{if(e.target.id==='squery'){study.term=e.target.value;study.limit=10;studyRows()}else if(e.target.id==='query'){F.keyword=e.target.value;pos=1;list()}else if(e.target.matches('input:not([type="file"])'))updatePrefs(e)})
document.addEventListener('change',async e=>{
 const t=e.target,{id,value,files}=t
 try{
 if(id==='sbook'){study.book=value;study.chapter=study.topic='';study.limit=10;studyFilters()}
 else if(id==='schapter'){study.chapter=value;study.topic='';study.limit=10;studyFilters()}
 else if(id==='stopic'){study.topic=value;study.limit=10;studyRows()}
 else if(id==='localSection'){F.unit=value;pos=1;list()}
 else if(id==='files'&&files.length){await filesIn(files);t.value=''}
 else if(id==='restoreFile'&&files.length)await restore(files[0])
 else if(['school','year','book','sort'].includes(id)){
 if(id==='sort')sort=value;else{F[id]=value;F.unit=''}pos=1;list()
 }else if(t.tagName==='SELECT')updatePrefs(e)
 else if(t.dataset.mm)t.value=nmm(t.dataset.mm)/10
 }catch(err){say(err.message)}
})
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='p'&&modal.open&&modal.classList.contains('drawer')&&state.cart.length){e.preventDefault();preview('');return}
 if(e.key==='Escape')document.body.classList.remove('sideopen')
 if(e.key==='/'&&!modal.open&&!e.metaKey&&!e.ctrlKey&&e.target.tagName!=='INPUT'){e.preventDefault();if(page==='practice')$('#squery')?.focus();else{if(page!=='pool')switchPage('pool');$('#query').focus()}}
})
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-a]');if(!el||el.disabled)return
 const {a,v}=el.dataset,idx=state.cart.indexOf(v),record=[...PRESETS,...state.sheets].find(s=>s.id===v)
 if(el.classList.contains('problem')&&getSelection()?.toString())return
 try{
 switch(a){
 case 'close':close();break
 case 'sidebar':document.body.classList.toggle('sideopen');break
 case 'go':switchPage(v);break
 case 'studyPick':chooseSeries(v);window.scrollTo(0,0);break
 case 'studyNext':study.limit+=10;studyRows();break
 case 'studyClear':chooseSeries(study.id);break
 case 'studyAll':{
  const fresh=studyList().filter(q=>!state.cart.includes(q.id))
  if(fresh.length&&fresh.length<=12){state.cart.push(...fresh.map(q=>q.id));save();refreshSelections();say('已加入 '+fresh.length+' 道题')}
  break}
 case 'goPick':close(true);if(page!=='pool')switchPage('pool');break
 case 'home':case 'fav':case 'imported':reset();mode=a==='fav'?'fav':'';extrasOnly=a==='imported';switchPage('pool');break
 case 'fold':openGroups=openGroups.size?new Set():new Set(groups);sidebar();break
 case 'branch':openGroups.has(v)?openGroups.delete(v):openGroups.add(v);sidebar();break
 case 'sub':if(extrasOnly||page==='practice')reset();F.unit='';F.sub=v;F.topic='';openGroups.add(v);mode='';extrasOnly=false;pos=1;switchPage('pool');break
 case 'tag':case 'topic':{
  if(page==='practice'&&a==='tag'){study.topic=v;study.limit=10;studyFilters();window.scrollTo(0,0);break}
  if(page==='practice'||(a==='topic'&&extrasOnly))reset();F.unit='';
  let sub=groups.find(s=>CORE.curriculum[s].some(([n])=>n===v))
  if(sub){F.sub=sub;F.topic=v;openGroups.add(sub);mode='';extrasOnly=false}
  else F.keyword=$('#query').value=v
  pos=1;switchPage('pool');break}
 case 'kind':F.kind=v;F.unit='';F.school=F.book=F.year=F.type='';pos=1;list();break
 case 'more':more();break
 case 'clearOne':F[v]='';F.unit='';pos=1;list();break
 case 'clear':close(true);F=defaults();$('#query').value='';sort='';pos=1;switchPage('pool');break
 case 'apply':F.unit='';F.check=$('#mCheck').value;F.type=$('#mType').value;if(F.type){F.kind='exam';F.book=''}if(F.sub!==$('#mSub').value){F.sub=$('#mSub').value;F.topic='';if(F.sub)openGroups.add(F.sub)}close();pos=1;switchPage('pool');break
 case 'p':pos=Number(v);list(false);window.scrollTo(0,0);break
 case 'mark':if(state.fav.includes(v))state.fav=state.fav.filter(x=>x!==v);else state.fav.push(v);save();sidebar();if(mode&&page==='pool')list();else el.outerHTML=favButton(byId.get(v));break
 case 'addPage':state.cart=unique([...state.cart,...chosen.map(q=>q.id)]);save();refreshSelections();say('本页题目已加入讲义篮');break
 case 'details':details(v);break
 case 'add':selection(v);if(modal.open)close(true);break
 case 'cart':openCart();break
 case 'up':case 'down':move(v,idx+(a==='up'?-1:1));break
 case 'remove':selection(v);openCart(true);break
 case 'clearCart':confirmAction('清空讲义篮','已保存的讲义和收藏将保留。',()=>{state.cart=[];state.layout={};save();refreshSelections();openCart()},openCart);break
 case 'group':state.cart.sort((a,b)=>byId.get(a).topic.localeCompare(byId.get(b).topic,'zh'));save();openCart(true);break
 case 'saveSheet':storeSheet();break
 case 'editSheet':{
 const valid=record.ids.filter(id=>!retired(id))
 if(!valid.length){say('这份讲义的题目已下架，原记录保留在我的讲义。');break}
 let go=()=>{for(let k of ['title','subtitle','layout','space','ruled','mono','student'])state[k]=structuredClone(record[k]);state.cart=valid;save();refreshSelections();openCart();if(valid.length<record.ids.length)say('已载入可用题目，原讲义仍保留。')}
 if(state.cart.length)confirmAction('载入讲义','将替换当前讲义篮，已保存的讲义不受影响。',go);else go();break}
 case 'delSheet':confirmAction('删除讲义','删除「'+record.title+'」？原题和当前讲义篮会保留。',()=>{state.sheets=state.sheets.filter(s=>s.id!==v);save();sheets()});break
 case 'tex':texFile(v);break
 case 'preview':await preview(v);break
 case 'print':doPrint();break
 case 'school':case 'book':case 'lookup':reset();if(a==='book'){F.book=v;F.kind='book'}else{F.kind='exam';if(a==='school')F.school=v;else [F.year,F.school]=v.split('|')}switchPage('pool');break
 case 'copyQ':await navigator.clipboard.writeText(byId.get(v).text+'\n% 出处 '+CORE.source(byId.get(v)));say('已复制题干及出处');break
 case 'import':importPane();break
 case 'manual':manual();break
 case 'edit':manual(byId.get(v));break
 case 'commit':if(await addRows([Object.fromEntries(fields.map(k=>[k,$('#m'+k)?.value||'']))])){close(true);say('已保存并自动归类')}break
 case 'files':$('#files').click();break
 case 'sync':{
 if(syncFolder){clearInterval(syncTimer);syncFolder=null;el.innerHTML=I('FolderOpen',17)+'同步文件夹';say('已停止同步');break}
 syncFolder=await window.showDirectoryPicker({mode:'read'});stamps.clear();await scan();syncTimer=setInterval(()=>scan(true).catch(err=>say(err.message)),60000);el.textContent='停止同步';break}
 case 'template':download('题目导入示例.json',JSON.stringify([basic(bank[0]),basic(bank.find(q=>q.book))],null,2),'application/json');break
 case 'backup':backup();break
 case 'dump':download('数研题库备份.json',JSON.stringify({format:DB,state,extra}),'application/json');break
 case 'restore':$('#restoreFile').click();break
 }
 }catch(err){if(err.name!=='AbortError'){console.error(err);say(err.message||'未能完成，请重新尝试')}}
})
async function boot(){
 try{Object.assign(state,JSON.parse(localStorage.getItem(DB)||'{}'));await openDB();extra=await kv('extra')||[]}catch{dbWarn=true}
 const archived=separateRetired(state)
 $('#sicon').innerHTML=I('Search',21);plot();initialize();collectionStart()
 if(archived&&!dbWarn)say('已隐藏下架题目，其他题目与讲义均保留。')
 if(dbWarn)say('当前存储受限，新增内容可能无法保存')
}
boot().catch(e=>{$('#results').textContent='未能载入题库，请刷新页面重试。';console.error(e)})

