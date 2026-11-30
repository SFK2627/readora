// Browser-only speech engine. No book text is transmitted to a service.
let engine=null, loading=null;
const MODEL='onnx-community/Kokoro-82M-v1.0-ONNX';
const LIB='https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';
async function load(){
  if(engine)return engine;
  if(!loading)loading=(async()=>{
    self.postMessage({type:'progress',message:'Loading AI runtime…'});
    const {KokoroTTS}=await import(LIB);
    engine=await KokoroTTS.from_pretrained(MODEL,{dtype:'q8',device:'wasm',progress_callback:p=>{
      const n=Number(p.progress);self.postMessage({type:'progress',message:`${p.file||'AI model'}${Number.isFinite(n)?' · '+Math.round(n)+'%':''}`});
    }});
    return engine;
  })().catch(e=>{loading=null;throw e});
  return loading;
}
let queue=Promise.resolve();
self.onmessage=({data:m})=>{
  queue=queue.then(async()=>{
    try{
      const tts=await load();
      if(m.type==='load'){self.postMessage({type:'done',id:m.id});return;}
      if(m.type!=='generate')throw Error('Unknown audio request');
      const audio=await tts.generate(m.text,{voice:m.voice,speed:m.speed});
      const blob=audio.toBlob();
      if(!blob.size)throw Error('No audio generated');
      self.postMessage({type:'done',id:m.id,blob});
    }catch(e){self.postMessage({type:'error',id:m.id,message:e?.message||String(e)})}
  });
};
