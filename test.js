const assert=require('node:assert/strict'),html=require('fs').readFileSync('public/index.html','utf8')
const code=html.split('<script>')[1].split('</script>')[0]
const rows=Function(code.slice(0,code.lastIndexOf('render()'))+';return demo')()
assert.equal(rows.length,24)
assert.equal(rows.filter(x=>x.out==='Transferred').length,6)
assert.equal(rows.filter(x=>x.out==='Resolved').length,12)
async function test(){
const req={method:'POST',headers:{'content-type':'application/json'},body:{t:'Customer: Hi\nBot: Hello'}}
const res={writeHead(n){this.status=n},end(s){this.data=JSON.parse(s)}}
const run=require('./api/analyse')
delete process.env.GEMINI_API_KEY
await run(req,res);assert.equal(res.status,503)
process.env.GEMINI_API_KEY='mock'
global.fetch=async()=>({ok:true,json:async()=>({candidates:[{content:{parts:[{text:'{"evidence":"Hello"}'}]}}]})})
await run(req,res);assert.equal(res.status,200)
console.log('Baseline and mocked API checks passed')
}
test()
