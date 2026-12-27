'use strict';
const PRESETS=[
 ['sequence','数列极限与递推','数学分析',['b-CS4-p026-0580','b-CJX3-MA-CH02-S02-Q005','e-MA2426-P002-Q001','e-MA2426-P103-Q009','e-MA2426-P001-Q001','e-MA2426-P044-Q004']],
 ['matrix','矩阵运算与秩','高等代数',['b-LSZ-LA-GUIDE-C04-S01-E10','e-GA2426-P001-Q001','e-GA2426-P001-Q003','e-GA2426-P016-Q003','e-GA2426-P018-Q001','e-GA2426-P050-Q008']],
 ['geometry','空间直线与平面','解析几何',['b-AG-WT-C01-S03-EX02','e-GA2426-P017-Q002','e-GA2426-P097-Q002','e-GA2426-P098-Q002','e-GA2426-P070-Q006','e-GA2426-P001-Q008']]
].map(([id,title,subtitle,ids])=>({id,title,subtitle,ids,space:'60',student:true,mono:false,ruled:false,layout:Object.fromEntries(ids.map((k,i)=>[k,{mm:i<2?52:65,page:i===2||i===4}]))}))
if(typeof module!=='undefined')module.exports=PRESETS;
