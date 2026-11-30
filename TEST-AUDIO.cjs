const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const c=vm.createContext({console,localStorage:{getItem:()=>null,setItem(){}},prefs:{kVoice:'af_heart',rate:1,kBufferMode:'smooth',kCompute:'cpu'},page:1,sentence:0,sentences:Array.from({length:22},(_,i)=>'Sentence '+i),spokenSentence:i=>'Sentence '+i,playing:true,speechToken:1,$:()=>({textContent:''}),kUpcomingPage:async()=>['Next page 1','Next page 2'],setTimeout,clearTimeout});
vm.runInContext(fs.readFileSync(__dirname+'/kokoro.js','utf8'),c);
const run=s=>vm.runInContext(s,c);
(async()=>{
run(`let calls=[];let pendingGen=0,maxGen=0; kGenerate=async o=>{calls.push(o.text);pendingGen++;maxGen=Math.max(maxGen,pendingGen);await new Promise(r=>setTimeout(r,2));pendingGen--;return {arrayBuffer:async()=>o.text}};kUnlock=()=>{};kAudioContext={decodeAudioData:async()=>({duration:4,length:96000,numberOfChannels:1})};`);
let n=0;async function test(name,fn){await fn();n++;console.log('PASS '+name)}
const settle=async()=>{for(let i=0;i<300&&run('!!kQueue?.busy');i++)await new Promise(r=>setTimeout(r,2))};
await test('smooth startup waits for 12 seconds of decoded audio',async()=>{await run('kReadyClip(kGetQueue(1),0)');assert.ok(run('kAhead(kQueue,0).seconds')>=12)});
await test('bounded rolling buffer and one synthesis at a time',async()=>{await settle();assert.ok(run('kAhead(kQueue,0).seconds')>=45);assert.ok(run('kAhead(kQueue,0).count')<=16);assert.equal(run('maxGen'),1)});
await test('ready sentence is not synthesized again',async()=>{await run('kReadyClip(kQueue,1)');assert.equal(run('calls.filter(x=>x==="Sentence 1").length'),1)});
await test('playback advances and replenishes ahead',async()=>{run('kQueue.started=true;sentence=9;kPump(kQueue)');await settle();assert.ok(run('kAhead(kQueue,9).seconds')>=45);assert.ok(run('!kQueue.ready.has(0)'))});
await test('prewarms next page without changing current page',async()=>{run('sentence=18;kPump(kQueue)');await settle();assert.equal(run('page'),1);assert.ok(run('calls.includes("Next page 1")'));assert.ok(run('calls.includes("Next page 2")'))});
await test('seek invalidates old queue and reuses decoded audio',async()=>{run('kStop();speechToken=2;sentence=4');await run('kReadyClip(kGetQueue(2),4)');assert.equal(run('calls.filter(x=>x==="Sentence 4").length'),1);await settle()});
await test('page mode prepares every remaining sentence before playback',async()=>{run('kStop();speechToken=3;sentence=18;prefs.kBufferMode="page"');await run('kReadyClip(kGetQueue(3),18)');assert.equal(run('kAhead(kQueue,18).count'),4);await settle()});
await test('quick mode starts at first ready clip',async()=>{run('kStop();speechToken=4;sentence=0;prefs.kBufferMode="fast";kClearCache();calls=[]');await run('kReadyClip(kGetQueue(4),0)');assert.ok(run('kQueue.ready.has(0)'));assert.ok(run('kAhead(kQueue,0).seconds')<12);await settle()});
await test('stop prevents stale queue updates',async()=>{run('kStop();speechToken=5;sentence=20;kClearCache();var old=kGetQueue(5);kPump(old);kStop();speechToken=6');await new Promise(r=>setTimeout(r,20));assert.equal(run('old.ready.size'),0);assert.equal(run('kQueue'),null)});
console.log(`${n} audio queue tests passed.`)
})().catch(e=>{console.error(e);process.exitCode=1});
