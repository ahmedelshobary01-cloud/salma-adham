const c=require('crypto');
module.exports=(req,res)=>{const s=require('./_o1')+require('./_o2')+require('./_o3');
if(req.query&&req.query.c){const o=[];for(let i=0;i<s.length;i+=500)o.push(c.createHash('md5').update(s.slice(i,i+500)).digest('hex').slice(0,6));res.setHeader('Cache-Control','no-store');return res.json({len:s.length,h:o})}
const b=Buffer.from(s,'base64');res.setHeader('Content-Type','image/jpeg');res.setHeader('Content-Length',b.length);res.setHeader('Cache-Control','public, max-age=86400');res.end(b)};
