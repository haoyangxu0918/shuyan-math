'use strict';
// 本文件只保存书架的识别规则。私人题目从当前浏览器已导入的记录中读取。
window.BOOKSHELF=(()=>{
 const authors={
  pei:{author:'裴礼文',title:'数学分析中的典型问题与方法',symbol:'∫'},
  xie:{author:'谢惠民',title:'数学分析习题课讲义',symbol:'∑'},
  fan:{author:'樊启斌',title:'高等代数典型问题与方法',symbol:'λ'}
 }
 const order=new Intl.Collator('zh-CN',{numeric:true})
 const section=q=>(q.ref+' '+q.num).match(/§\s*([0-9]+(?:\.[0-9]+)+)/)?.[1]||''
 function classify(q){
  if(q.kind!=='book')return ''
  if(!q.id.startsWith('u-'))return 'public'
  const title=q.book.replace(/\s/g,'')
  if(/配套|自[编編]|模拟题/.test(title))return ''
  for(const [key,b] of Object.entries(authors)){
   if(!title.includes(b.author))continue
   if(key==='pei'&&/留白/.test(title+q.ref))return 'blank'
   return key
  }
  return ''
 }
 function locate(q){
  const volume=(q.book+' '+q.ref).match(/[上下中][册冊卷]/)?.[0]?.replace('冊','册')||''
  const book=volume&&!q.book.includes(volume)?volume+' · '+q.book:q.book
  const sec=section(q)
  const ch=(q.ref+' '+q.num).match(/第\s*([0-9一二三四五六七八九十百零]+)\s*章/)?.[1]||sec.split('.')[0]
  return {book,chapter:ch?'第'+ch+'章':'',sec}
 }
 function matches(q,w){
  // 数字单独输入时按题号匹配，避免页码、年份、公式中的同名数字挤占结果。
  const sec=w.match(/^§(\d+(?:\.\d+)*)$/)
  if(sec)return section(q)===sec[1]||section(q).startsWith(sec[1]+'.')
  const number=w.match(/^(?:第|例题?|习题|练习题?)?(\d+(?:\.\d+)*)(?:题)?$/)
  if(!number)return q.idx.includes(w)
  const num=q.num.replace(/§\s*\d+(?:\.\d+)*/g,'')
  const ids=num.match(/\d+(?:\.\d+)*/g)||[]
  if(ids.includes(number[1]))return true
  if(number[1].includes('.'))return false
  return ids.some(v=>v.endsWith('.'+number[1]))
 }
 return {authors,section,classify,locate,matches,compare:(a,b)=>order.compare(a,b)}
})()
