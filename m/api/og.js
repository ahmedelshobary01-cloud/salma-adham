const c=require('crypto');
const X=t=>t.replace(/!(\d+)\./g,(m,n)=>'A'.repeat(+n));
const H=t=>c.createHash('md5').update(t).digest('hex').slice(0,6);
module.exports=(req,res)=>{const p=[X(require('./_o1')),X(require('./_o2')),X(require('./_o3'))];const s=p.join('');
if(req.query&&req.query.c){res.setHeader('Cache-Control','no-store');return res.json({len:s.length,parts:p.map(x=>[x.length,H(x)])})}
const b=Buffer.from(s,'base64');res.setHeader('Content-Type','image/jpeg');res.setHeader('Content-Length',b.length);res.setHeader('Cache-Control','public, max-age=86400');res.end(b)};
