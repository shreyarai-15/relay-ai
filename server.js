const http=require('node:http'),fs=require('node:fs'),analyse=require('./api/analyse')
http.createServer(async(req,res)=>{
 if(req.url==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(fs.readFileSync('public/index.html'))}
 if(req.url!='/api/analyse'){res.writeHead(404);return res.end()}
 let raw=''
 req.setEncoding('utf8')
 for await(const chunk of req){raw+=chunk;if(raw.length>30000){res.writeHead(413);return res.end()}}
 try{req.body=JSON.parse(raw)}catch{}
 await analyse(req,res)
}).listen(3000,'127.0.0.1',()=>console.log('Relay at http://127.0.0.1:3000'))
