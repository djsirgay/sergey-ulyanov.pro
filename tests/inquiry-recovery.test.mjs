import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const script=readFileSync(new URL('../site.js',import.meta.url),'utf8')
function setup(response){
  const handlers={}, events=[], clipboard=[]
  const fields={name:'Demo',email:'demo@example.com',inquiry_type:'Job opportunity',role:'Art director',compensation:'Negotiable',message:'Hi!\n<Keep me as text>',_honey:''}
  const button={}, copy={addEventListener:(_,fn)=>{copy.run=fn}}, text={select(){this.selected=true},focus(){}}, label={}
  const recovery={hidden:true,querySelector:selector=>({button:copy,textarea:text,span:label})[selector]}
  const form={addEventListener:(e,fn)=>{handlers[e]=fn},querySelector:()=>button,reset(){this.resetDone=true;handlers.reset()},reportValidity:()=>true}
  const status={scrollIntoView(){}}
  const document={getElementById:key=>({inquiry:form,'inquiry-status':status,'inquiry-recovery':recovery})[key]||null,querySelector:()=>null,querySelectorAll:()=>[]}
  const navigator={clipboard:{writeText:async value=>clipboard.push(value)}}
  const window={addEventListener(){},dispatchEvent:e=>events.push(e.detail)}
  vm.runInNewContext(script,{document,window,location:{pathname:'/work-with-me/'},navigator,addEventListener(){},AbortController,
    FormData:class extends Map{constructor(){super(Object.entries(fields))}append(k,v){this.set(k,v)}},
    CustomEvent:class{constructor(type,e){this.detail=e.detail}},fetch:response,
    setTimeout:fn=>{queueMicrotask(fn);return 1},clearTimeout(){}})
  return {fields,form,button,copy,text,label,recovery,status,events,clipboard,handlers,navigator,send:()=>handlers.submit({preventDefault(){}})}
}
for(const [title,fetch] of [
  ['offline',async()=>{throw Error('offline')}],
  ['rejected',async()=>({ok:false})],
  ['unconfirmed',async()=>({ok:true,json:async()=>({success:false})})],
  ['timeout',(_,options)=>new Promise((resolve,reject)=>options.signal.addEventListener('abort',()=>reject(Error('timeout'))))]
]){
  test('Inquiry recovery keeps copyable text when '+title,async()=>{
    const s=setup(fetch)
    await s.send()
    assert.equal(s.form.resetDone,undefined)
    assert.equal(s.button.disabled,false)
    assert.equal(s.recovery.hidden,false)
    assert.match(s.status.textContent,/could not be confirmed/)
    assert.match(s.text.value,/Role: Art director/)
    assert.match(s.text.value,/Hi!\n<Keep me as text>/)
    assert.doesNotMatch(s.text.value,/_subject|_honey|_captcha/)
    assert.deepEqual(s.clipboard,[])
    await s.copy.run()
    assert.deepEqual(s.clipboard,[s.text.value])
    s.fields.message='Updated'
    s.handlers.input()
    assert.ok(s.text.value.endsWith('Updated'))
    s.navigator.clipboard=null
    await s.copy.run()
    assert.ok(s.text.selected)
    assert.deepEqual(s.events,[])
  })
}
test('Only a confirmed inquiry clears fields, and no contact details enter analytics',async()=>{
  const s=setup(async()=>({ok:true,json:async()=>({success:true})}))
  await s.send()
  assert.equal(s.form.resetDone,true)
  assert.equal(s.recovery.hidden,true)
  assert.equal(s.text.value,'')
  assert.equal(s.events[0].event,'inquiry_sent')
  assert.doesNotMatch(JSON.stringify(s.events),/Demo|example.com|Art director/)
})
