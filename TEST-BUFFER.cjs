const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const c=vm.createContext({console,setTimeout,clearTimeout,localStorage:{getItem:()=>null,setItem(){}},prefs:{engine:'kokoro',kPreload:true,kVoice:'af_heart',rate:1},playing:true,speechToken:1,sentence:0,sentences:Array.from({length:12},(_,i)=>'Sentence '+i),calls:[],decodes:0,$:()=>null});
const run=x=>vm.runInContext(x,c);run(fs.readFileSync(__dirname+'/kokoro.js','utf8'));
run(`function spokenSentence(i){return sentences[i]} kUnlock=()=>{}; kAudioContext={decodeAudioData:async()=>{decodes++;return {length:24000,numberOfChannels:1}}}; kGenerate=async o=>{calls.push(o.text);await new Promise(r=>setTimeout(r,3));return {arrayBuffer:async()=>new ArrayBuffer(8)}};`);
(async()=>{
 const pair=run(`(()=>{const a=kClip(kOptions(sentences[0])),b=kClip(kOptions(sentences[0]));return [a,b]})()`);assert.equal(pair[0],pair[1]);await pair[0];assert.equal(c.calls.length,1);console.log('PASS deduplicates in-flight generation');
 run('kPreload(speechToken)');await delay(100);assert.deepEqual(c.calls,Array.from({length:7},(_,i)=>'Sentence '+i));assert.equal(c.decodes,7);console.log('PASS six decoded clips ahead');
 await run('kClip(kOptions(sentences[1]))');assert.equal(c.calls.length,7);assert.equal(c.decodes,7);console.log('PASS ready audio replay avoids generation and decode');
 run('sentence=1;kPreload(speechToken)');await delay(30);assert.equal(c.calls.at(-1),'Sentence 7');console.log('PASS rolling refill');
 run('sentence=2;kPreload(speechToken);playing=false;speechToken++');await delay(30);assert.equal(c.calls.at(-1),'Sentence 8');assert.equal(run('kAheadTask'),null);console.log('PASS stop prevents further speculative requests');
 run('sentences=["New page one","New page two"];sentence=0;playing=true;kPreload(speechToken,true)');await delay(30);assert.deepEqual(c.calls.slice(-2),['New page one','New page two']);console.log('PASS next page primed during pause');
 run('prefs.rate=1.5');await run('kClip(kOptions(sentences[0]))');assert.equal(c.calls.at(-1),'New page one');console.log('PASS changed speed generates distinct clip');
 run('for(let i=0;i<60;i++)kStore("test"+i,{length:24000,numberOfChannels:1})');assert.ok(run('kCache.size')<=48);assert.ok(run('kCacheBytes')<=48*1024*1024);console.log('PASS bounded decoded cache');
})().catch(e=>{console.error(e);process.exitCode=1});
