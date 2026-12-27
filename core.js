'use strict';
const CORE=(()=>{
const curriculum={
'数学分析':[
 ['数列与极限',/数列|序列|递推|单调有界|Stolz|子列|迭代|上极限|下极限|聚点|柯西列|实数完备|确界|区间套|致密性|有限覆盖|a_\{?n|x_\{?n|\\lim\S{0,3}n\s*\\to/i],
 ['函数极限与连续',/函数极限|连续|间断|无穷小|无穷大|极限计算|求极限|计算极限|\\lim|\\to\s*0/],
 ['一元微分学',/导数|求导|中值|微分|可导|极值|凹凸|凸函数|Rolle|Lagrange|Taylor|泰勒|洛必达|罗尔|拉格朗日|单调|不等式|最大值|最小值|[fgh]'|\\prime/i],
 ['一元积分学',/积分|原函数|Riemann|黎曼|求积|可积|面积|弧长|不定积分|\\int\b|\\int_/i],
 ['反常积分与含参积分',/反常|广义积分|含参|参数积分|变限无穷|积分.*一致收敛|Gamma函数|Beta函数|\\int[^，。]{0,20}\\infty/],
 ['数项级数',/数项|无穷级数|正项|交错|条件收敛|级数|调和|收敛性|部分和|求和|\\sum|\\prod/],
 ['函数列与函数项级数',/函数列|函数序列|函数项|函数级数|一致收敛|逐点收敛|幂级数|收敛半径|收敛域|傅里叶|Fourier|傅氏|和函数|逐项|一致趋于|f_\{?n/i],
 ['多元微分学',/多元|偏导|偏微分|梯度|方向导数|二元|多变量|条件极值|隐函数|全微分|Jacobi|雅可比|切平面|二重极限|可微性|Hess|\\partial|\(x,\s*y\)/i],
 ['重积分与曲线曲面积分',/二重积分|三重积分|重积分|曲线积分|曲面积分|曲面及曲线|散度|通量|旋度|格林|高斯|斯托克斯|Green|Stokes|\\i+i+nt|\\oi+nt|柱坐标|场论/i],
 ['分析综合',null]],
'高等代数':[
 ['多项式',/多项式|整除|余式|公因式|最大公|重根|互素|不可约|因式分解|根与系数|韦达|[fg]\(x\)|数域扩张/],
 ['行列式',/行列式|代数余子式|Vandermonde|范德蒙|\\det|vmatrix/],
 ['线性方程组',/线性方程|齐次|基础解系|增广矩阵|解空间|方程组|有解|通解|非零解/],
 ['矩阵与秩',/矩阵|秩|伴随|逆阵|初等变换|方阵|分块|乘积|可逆|幂等|rank|trace|转置|\\operatorname\{tr\}/i],
 ['向量与线性空间',/向量|线性空间|子空间|维数|线性相关|线性无关|线性表示|极大无关|直和|一组基|坐标|过渡矩阵|对偶空间|商空间|张成|\\dim/],
 ['线性映射与相似标准形',/线性映射|线性变换|特征|对角化|相似|不变子空间|Jordan|若尔当|标准形|标准型|最小多项式|极小多项式|零化|初等因子|不变因子|行列式因子|线性算子|幂零|核与像|\\ker|\\operatorname\{End\}/i],
 ['二次型与双线性型',/二次型|二次齐次|正定|负定|合同|惯性|规范形|规范型|双线性|对称型|配方|正惯性|正指数|负指数/],
 ['欧氏空间与内积',/正交|欧氏|欧几里得|内积|酉|自伴|正规算子|投影|旋转|标准正交|Gram|Schmidt|\\langle/i],
 ['代数综合',null]],
'解析几何':[
 ['向量与坐标',/坐标|向量|数量积|混合积|矢量|仿射|坐标系|标架/],
 ['空间直线与平面',/直线|平面|异面|垂直|距离|点到|共面|夹角|三角形|四面体|棱锥/],
 ['平面曲线',/圆锥曲线|二次曲线|抛物线|椭圆|双曲线|圆心|极坐标|准线|焦点|轨迹/],
 ['空间曲线与曲面',/曲面|柱面|球面|平面束|空间曲线|抛物面|双曲面|旋转|锥面|椭球|直纹面|螺线|三轴/],
 ['几何综合',null]],
'常微分方程':[['常微分方程',null]],'概率论':[['概率论',null]]}
const school985='清华大学 北京大学 中国人民大学 北京师范大学 北京理工大学 北京航空航天大学 中国农业大学 中央民族大学 南开大学 天津大学 大连理工大学 东北大学 吉林大学 哈尔滨工业大学 复旦大学 同济大学 上海交通大学 华东师范大学 南京大学 东南大学 浙江大学 中国科学技术大学 厦门大学 山东大学 中国海洋大学 武汉大学 华中科技大学 湖南大学 中南大学 国防科技大学 中山大学 华南理工大学 四川大学 重庆大学 电子科技大学 西安交通大学 西北工业大学 西北农林科技大学 兰州大学'.split(' ')
const school211='北京交通大学 北京工业大学 北京科技大学 北京化工大学 北京邮电大学 北京林业大学 北京中医药大学 北京外国语大学 中国传媒大学 中央财经大学 对外经济贸易大学 北京体育大学 中央音乐学院 中国政法大学 华北电力大学 中国矿业大学(北京) 中国石油大学(北京) 中国地质大学(北京) 天津医科大学 河北工业大学 太原理工大学 内蒙古大学 辽宁大学 大连海事大学 延边大学 东北师范大学 哈尔滨工程大学 东北农业大学 东北林业大学 华东理工大学 东华大学 上海外国语大学 上海财经大学 上海大学 南京航空航天大学 南京理工大学 中国矿业大学 河海大学 江南大学 南京农业大学 中国药科大学 南京师范大学 苏州大学 安徽大学 合肥工业大学 福州大学 南昌大学 中国石油大学(华东) 郑州大学 中国地质大学(武汉) 武汉理工大学 华中农业大学 华中师范大学 中南财经政法大学 湖南师范大学 暨南大学 华南师范大学 广西大学 海南大学 西南大学 西南交通大学 四川农业大学 西南财经大学 贵州大学 云南大学 西藏大学 西北大学 西安电子科技大学 长安大学 陕西师范大学 青海大学 宁夏大学 新疆大学 石河子大学 第二军医大学 第四军医大学 海军军医大学 空军军医大学'.split(' ')
function group(s=''){s=s.replaceAll('（','(').replaceAll('）',')');return school985.includes(s)?'985':school211.includes(s)?'211':''}
function topic(q){
 const entries=curriculum[q.subject]||[]
 if(!entries.length)return q.subject
 if(entries.some(([n])=>n===q.topic))return q.topic
 const first=q.tags[0]||''
 if(q.subject==='数学分析'){
  if(/鞍点|条件最[大小]值|条件极值|多元函数|二元函数/.test(first))return entries[7][0]
  if(/曲面面积|曲面.*面积|抛物面.*面积|球面.*积分|体积的计算|二重积分|三重积分|Green公式/.test(first))return entries[8][0]
  if(/反常积分|含参积分|含参变量积分|广义积分/.test(first))return entries[4][0]
  if(/极限/.test(first)&&!/数列|级数|积分|迭代|递推|多元|二元|上极限|下极限|二重|函数列/.test(first)&&/\\lim\s*_\{?[xtuh]\s*\\to/.test(q.text))return entries[1][0]
  if(/\\lim\s*_\{?n\s*\\to/.test(q.text)&&(!first||/数列|极限|无穷小/.test(first))&&!/积分|级数|函数列|求和|含参/.test(first))return entries[0][0]
 }
 if(q.subject==='高等代数'&&/行列式/.test(first)&&!/特征|正定|因子|秩|二次型/.test(first))return entries[1][0]
 if(q.subject==='解析几何'&&/平面|直线/.test(q.text)&&!/曲面|椭圆|双曲线|抛物线|锥面|柱面|球面|旋转|二次曲线/.test(q.text))return entries[1][0]
 for(const t of [q.tags[0],q.tags.slice(1).join(' '),q.text]){
  if(!t)continue
  for(let i=entries.length-2;i>=0;i--){
   const [n,p]=entries[i]
   if(p.test(t)){
    if(q.subject==='数学分析'&&i>=1&&i<=5&&/数列|递推|子列|单调有界|Stolz|上极限|下极限|区间套|确界原理|实数完备/i.test(t)&&!/级数|函数列/.test(t))return entries[0][0]
    if(i===1&&q.subject==='数学分析'&&/\\lim\s*_\{n|[ax]_\{?n/.test(t))return entries[0][0]
    if(q.subject==='高等代数'&&i===5&&/不可约多项式|多项式的整除/.test(t))return entries[0][0]
    return n
   }
  }
 }
 return entries.at(-1)[0]
}
function number(q){return q.kind==='book'||/^第|题$/.test(q.num)?q.num:/^[\d一二三四五六七八九十百]+$/.test(q.num)?'第'+q.num+'题':'题 '+q.num}
function source(q,detail=true){
 let a=q.kind==='exam'?[q.school,q.year+' 年',q.code,q.subject,number(q)]:[q.book,number(q)]
 if(detail&&q.ref)a.push(q.ref.replace(new RegExp('^'+(Object.keys(curriculum).includes(q.subject)?q.subject:'___')+' · '),''))
 if(detail&&q.status==='待核对'&&!q.ref.includes('存疑'))a.push('待核对')
 return a.filter(Boolean).join(' · ')
}
const macro={'\\adots':'\\mathinner{\\kern1mu\\raise1pt{.}\\kern2mu\\raise4pt{.}\\kern2mu\\raise7pt{.}}','\\iddots':'\\mathinner{\\kern1mu\\raise1pt{.}\\kern2mu\\raise4pt{.}\\kern2mu\\raise7pt{.}}','\\oiint':'\\mathop{\\iint\\!\\!\\!\\!\\!\\!\\!\\!\\!\\bigcirc}\\nolimits'}
const options={trust:false,throwOnError:true,strict:'ignore',maxSize:20,maxExpand:1200,macros:macro,output:'htmlAndMathml'}
function parts(t){
 let dst=[],pos=0
 for(const m of t.matchAll(/\$\$([\s\S]*?)\$\$|\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)|\$([^$]*?)\$/g)){
  if(m.index>pos)dst.push({s:t.slice(pos,m.index)})
  dst.push({s:(m[1]??m[2]??m[3]??m[4]).trim(),math:true,block:m[1]!=null||m[2]!=null})
  pos=m.index+m[0].length
 }
 if(pos<t.length)dst.push({s:t.slice(pos)})
 return dst
}
const latexChar={'\\':'\\textbackslash{}','{':'\\{','}':'\\}','%':'\\%','#':'\\#','$':'\\$','&':'\\&','_':'\\_','~':'\\textasciitilde{}','^':'\\textasciicircum{}','＜':'$<$','＞':'$>$','→':'$\\to$','≤':'$\\le$','≥':'$\\ge$','∞':'$\\infty$','∈':'$\\in$','≠':'$\\ne$','ℝ':'$\\mathbb R$','∩':'$\\cap$','∪':'$\\cup$','①':'(1)','②':'(2)','③':'(3)','④':'(4)'}
function escape(s){return String(s).replace(/[\\{}%#$&_~^＜＞→≤≥∞∈≠ℝ∩∪①②③④]/g,c=>latexChar[c])}
function unsafe(m){
 return /\\(?:input|include|includegraphics|openin|openout|write|read|endinput|directlua|csname|catcode|endcsname|usepackage|documentclass|special|def|gdef|edef|xdef|let|futurelet|newcommand|renewcommand|loop|immediate|expandafter|jobname|scantokens|verb|html\w*|href|url|require|subfile|global|every\w*|shipout|font|pdf\w*)\b|\^\^|\\(?:begin|end)\s*\{(?:document|filecontents)\}|(?<!\\)%/i.test(m)
}
function equation(m){
 if(unsafe(m))throw new Error('公式中有不支持的 LaTeX 指令')
 return m.replace(/&\s*(?=\\ii+nt)/g,'&{}').replace(/\\(R|N|Z|Q|C)\b/g,'\\mathbb{$1}').replace(/\\(le|ge|lt|gt)\b/g,(s,c)=>c==='lt'?'<':c==='gt'?'>':s)
}
const preamble=String.raw`% !TeX program = xelatex
% 数研题库 | UTF-8 | XeLaTeX
\documentclass[11pt,a4paper]{article}
\usepackage[no-math]{fontspec}
\IfFontExistsTF{Songti SC}{
 \setmainfont{Songti SC}[ItalicFont=Songti SC]
 \setsansfont{Heiti SC}
}{
 \IfFontExistsTF{FandolSong-Regular.otf}{
  \setmainfont{FandolSong-Regular.otf}[BoldFont=FandolSong-Bold.otf,ItalicFont=FandolKai-Regular.otf]
  \setsansfont{FandolHei-Regular.otf}[BoldFont=FandolHei-Bold.otf]
 }{\setmainfont{SimSun}\setsansfont{Microsoft YaHei}}
}
\XeTeXlinebreaklocale "zh"
\XeTeXlinebreakskip=0pt plus 1pt
\usepackage[margin=19mm,top=22mm,bottom=22mm,headheight=16pt]{geometry}
\usepackage{amsmath,amssymb,bm,xcolor,graphicx,fancyhdr}
\setcounter{MaxMatrixCols}{60}
\definecolor{main}{HTML}{126755}
\definecolor{source}{HTML}{536368}
\pagestyle{fancy}\fancyhf{}
\fancyhead[L]{\small\sffamily\color{main}数研题库}
\fancyhead[R]{\small\sffamily\color{source}数学专业考研}
\fancyfoot[C]{\sffamily\thepage}
\renewcommand{\headrulewidth}{0pt}
\setlength{\parindent}{0pt}
\linespread{1.33}\raggedbottom\sloppy
\setlength{\emergencystretch}{3em}
\providecommand{\oiint}{\mathop{\vcenter{\hbox{\ooalign{\hfil$\displaystyle\circ$\hfil\cr$\displaystyle\iint$\cr}}}}\nolimits}
\providecommand{\adots}{\mathinner{\mkern1mu\raise1pt\hbox{.}\mkern2mu\raise4pt\hbox{.}\mkern2mu\raise7pt\hbox{.}\mkern1mu}}
\let\iddots\adots
\providecommand{\abs}[1]{\left|#1\right|}
\providecommand{\mathscr}{\mathcal}
\providecommand{\norm}[1]{\left\|#1\right\|}
\providecommand{\rank}{\operatorname{rank}}
\providecommand{\tr}{\operatorname{tr}}
\providecommand{\degree}{^{\circ}}
\providecommand{\sgn}{\operatorname{sgn}}
\newcommand{\pageLines}{\par\begingroup\color{black!25}\leaders\vbox to 10mm{\vfil\hrule width\linewidth height .2pt}\vfill\kern0pt\endgroup}
\newsavebox{\taskbox}
\newenvironment{task}[2]{\par\addvspace{12pt}\setbox\taskbox=\vbox\bgroup
 \hsize=\linewidth\noindent{\sffamily\bfseries\color{main}第 #1 题}\quad{\sffamily\small\color{source}#2}\par\smallskip\noindent\ignorespaces}
 {\par\egroup\ifdim\ht\taskbox>.99\textheight\unvbox\taskbox\else\box\taskbox\fi\par\medskip}
\begin{document}`
function tex(qs,{title='数学专业考研讲义',subtitle='',space=0,layout={},ruled=false,mono=false,student=false}={}){
 const blocks=qs.map((q,i)=>{
  let t=parts(q.text).map(p=>{
   if(!p.math)return escape(p.s).replace(/\n+/g,'\n\\par\\noindent ')
   const e=equation(p.s)
   return p.block?'\\[ '+e+' \\]':'$'+e+'$'
  }).join('')
  let setting=layout[q.id]||{},mm=Math.min(180,Math.max(0,Number(setting.mm??space)||0))
  let gap=''
  if(mm>0)gap=ruled?Array(Math.floor(mm/10)).fill('\\vspace*{9.8mm}{\\color{black!24}\\hrule height .2pt}').join('\n')+'\\vspace*{'+(mm%10)+'mm}':'\\vspace*{'+mm+'mm}'
  if(space==='page')gap='' // Space is outside the exercise box.
  let after=space==='page'&&ruled?'\\pageLines':''

  return ((i&&(setting.page||space==='page'))?'\\newpage\n':'')+(setting.heading?'\\par\\bigskip{\\large\\sffamily\\bfseries '+escape(setting.heading)+'}\\par\\nobreak\n':'')+'\\begin{task}{'+(i+1)+'}{'+escape(q.topic||topic(q))+'}\n'+t+'\n\\par\\smallskip\\noindent{\\small\\color{source}\\sffamily 出处\\enspace '+escape(source(q))+'}\\par\n'+gap+'\n\\end{task}\n'+after+'\n'
 })
 return preamble+(mono?'\\colorlet{main}{black}\\colorlet{source}{black!72}\n':'')+'\n{\\sffamily\\bfseries\\LARGE '+escape(title)+'}\\par\\smallskip\n{\\sffamily\\color{source}'+(subtitle?escape(subtitle)+'\\quad ':'')+'共 '+qs.length+' 题'+(student?'\\quad 姓名\\enspace\\underline{\\hspace{24mm}}\\quad 日期\\enspace\\underline{\\hspace{21mm}}':'')+'}\\par\\medskip\n{\\color{main}\\hrule height 1.2pt}\\medskip\n'+blocks.join('\n')+(space==='page'&&ruled?'\\clearpage\n':'')+'\n\\end{document}\n'
}
return {curriculum,topic,group,number,source,tex,parts,unsafe,options}
})()
if(typeof module!=='undefined')module.exports=CORE;
