const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const src=fs.readFileSync('public/index.html','utf8').split('<script>')[1].split('</script>')[0]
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
 await require('./api/analyse')({method:'POST',headers:{'content-type':'application/json'},body:{t:'Customer: My order\nBot: Hi'}},{writeHead(code){assert.equal(code,status)},end(){}})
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
test().then(regression).catch(e=>{console.error(e.message.slice(0,240));process.exitCode=1})
