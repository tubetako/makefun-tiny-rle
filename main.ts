// Tiny RLE: run-length encode capital lines, fewest bytes wins.
// Gate: reads /input/<id>.in, writes /output/<id>.out, count first.
const fs=require('fs'),f=fs.readdirSync('/input')[0];
fs.mkdirSync('/output',{recursive:true});
fs.writeFileSync('/output/'+f.slice(0,-3)+'.out',
 fs.readFileSync('/input/'+f,'utf8').trim().split(/\s+/).slice(1)
 .map((x:string)=>x.replace(/(.)\1*/g,(m:string)=>m.length+m[0])).join('\n')+'\n');
