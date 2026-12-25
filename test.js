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
test()
