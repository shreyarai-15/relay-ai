const http=require('node:http'),fs=require('node:fs'),analyse=require('./api/analyse')
http.createServer(async(req,res)=>{
 if(req.url==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(fs.readFileSync('public/index.html'))}
 if(req.url!='/api/analyse'){res.writeHead(404);return res.end()}
 let raw=''
 req.setEncoding('utf8')
 for await(const chunk of req){raw+=chunk;if(raw.length>30000){res.writeHead(413);return res.end()}}
 try{req.body=JSON.parse(raw)}catch{}
 const host=req.headers.host
 if(!['localhost:3000','127.0.0.1:3000'].includes(host)||(req.headers.origin && req.headers.origin!=='http://'+host)){
  res.writeHead(403);return res.end()
 }
 req.relayLoopback=req.socket.remoteAddress==='127.0.0.1'
 await analyse(req,res)
}).listen(3000,'127.0.0.1',()=>console.log('Relay at http://127.0.0.1:3000'))
