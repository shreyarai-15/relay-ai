const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const src=fs.readFileSync('public/index.html','utf8').split('<script>')[1].split('</script>')[0]
delete process.env.VERCEL
const storage={}
function load(){
 const ctx={localStorage:storage,confirm:()=>true,filebox:{files:[{text:async()=>fs.readFileSync('sample.csv','utf8')}]}}
 for(let k of 'nav modal page dataset searchbox outcome category rows notice engine start statusBox cancelRun heading inside human'.split(' '))ctx[k]={selectedIndex:0,value:'',showModal(){},close(){}}
 vm.createContext(ctx);vm.runInContext(src,ctx);return ctx
}
async function test(){
 let c=load();assert.equal(vm.runInContext('demo.length',c),24)
 await c.runBatch(true);assert.match(c.statusBox.textContent,/3 of 3/)
 c.human.selectedIndex=1;c.human.value='Resolved';c.labelChat(0)
 c=load();assert.equal(vm.runInContext('mine[0].human',c),'Resolved')
 c.engine.selectedIndex=1
 const a={intent:'Product',out:'Unresolved',tone:'Negative',cause:'Poor response',checks:[false,true,true,true],risk:true,empathyNeeded:false,evidence:'My',toneQuote:'My',riskQuote:'My',reason:'',tip:'Ask'}
 c.fetch=async()=>({ok:true,json:async()=>a})
 await c.runBatch(true);c.go(3);assert.equal(vm.runInContext('mine.length',c),6);c.review(0);assert.match(c.heading.textContent,/100/)
 process.env.GEMINI_API_KEY='mock'
 global.fetch=async()=>({ok:true,json:async()=>({candidates:[{content:{parts:[{text:JSON.stringify(a)}]}}]})})
 for(const status of [200,502]){
 await require('./api/analyse')({relayLoopback:true,method:'POST',headers:{'content-type':'application/json'},body:{t:'Customer: My order\nBot: Hi'}},{writeHead(code){assert.equal(code,status)},end(){}})
 a.evidence='fake'
 }
 console.log('Sample data, CSV, saved labels, mocked Gemini, scoring and quote checks passed')
}
async function regression(){
 storage.relay2='[]';delete storage.relay3
 let calls=0
 const fresh=()=>{
 let c=load();c.engine.selectedIndex=1;c.setTimeout=f=>f()
 c.filebox.files[0].text=async()=>fs.readFileSync('benchmark.csv','utf8')
 c.fetch=async(_,req)=>{
 calls++
 if(calls>=2&&calls<=4)return {status:429,ok:false,json:async()=>({error:'Quota'})}
 return {ok:true,json:async()=>({out:'Transferred',tone:'Neutral',intent:'Product',checks:[true,true,true,true],risk:false,cause:'Customer request',tip:'I will refund'})}
 }
 return c}
 let c=fresh()
 await c.runBatch(true);assert.match(c.statusBox.textContent,/1 of 20/)
 c=fresh();await c.runBatch(true);assert.match(c.statusBox.textContent,/19 of 19/)
 await c.runBatch(true);assert.equal(calls,23)
 c.go(3);assert.match(c.page.innerHTML,/19\/20/);assert.match(c.page.innerHTML,/\/20 agree \(/)
 let rows=JSON.parse(storage.relay3).reverse()
 assert.equal(rows.length,20);assert.equal(rows[10].stage,'Accepted');assert.equal(rows[10].out,'Unresolved')
 assert.equal(rows[19].stage,'Initiated');assert.equal(rows[18].out,'Unresolved')
 assert.equal(rows[16].stage,'Connected');assert.equal(rows[16].cause,'Customer requested agent')
 assert(!rows.some(x=>x.tip==='I will refund'))
 c.go(2);assert.match(c.page.innerHTML,/Recommended reviews/)
 console.log('V3 simulated 429, reload, resume, deduplication, handoffs, coaching and benchmark passed')
}
test().then(regression).then(checkPublicLimits).catch(e=>{console.error(e.message.slice(0,240));process.exitCode=1})

async function checkPublicLimits(){
 const c=load()
 assert.equal(vm.runInContext("demo.filter(x=>x.out==='Transferred').length",c),6)
 const handler=require('./api/analyse')
 process.env.VERCEL='1'
 process.env.KV_REST_API_URL='https://test.upstash.io'
 process.env.KV_REST_API_TOKEN='mock'
 let sent=0,total=0,counts={}
 global.fetch=async(url,opt)=>{
  if(url===process.env.KV_REST_API_URL){
   const [cmd,script,n,k,id]=JSON.parse(opt.body)
   assert.equal(cmd,'EVAL');assert.equal(n,1);assert.match(id,/^[a-f0-9]{64}$/)
   const result=total>=15?2:counts[id]>=3?1:0
   if(!result){total++;counts[id]=(counts[id]||0)+1}
   return {ok:true,json:async()=>({result})}
  }
  sent++
  return {ok:false,status:429}
 }
 async function request(ip,batch=false){
  let status,message
  await handler({method:'POST',headers:{'content-type':'application/json','x-vercel-forwarded-for':ip},body:{batch,t:'Customer: Help\nBot: Hi'}},{writeHead(x){status=x},end(s){message=JSON.parse(s).error}})
  return {status,message}
 }
 assert.equal((await request('192.0.2.1',true)).status,403)
 assert.equal((await request('')).status,503)
 for(let j=1;j<=5;j++){
  for(let i=0;i<3;i++)assert.match((await request('192.0.2.'+j)).message,/Gemini is rate/)
  if(j<5)assert.match((await request('192.0.2.'+j)).message,/3 AI/)
 }
 assert.match((await request('192.0.2.6')).message,/15 AI/)
 assert.equal(sent,15)
 global.fetch=async()=>{throw Error('offline')}
 assert.equal((await request('192.0.2.1')).status,503)
 console.log('V3.1 demo handoffs, public limits, local-only batch and storage outage checks passed (mock REST)')
}
