// Readora v1.4 — optional word lookup. Built-in explanations authored for Readora.
const starterWords = {
resilient:['adjective','Able to recover after difficulties.','Kayang makabangon pagkatapos ng pagsubok.'],
adversity:['noun','A difficult situation or experience.','Mahirap na sitwasyon o pagsubok.'],
perseverance:['noun','Continuing to try even when something is difficult.','Patuloy na pagsisikap kahit mahirap.'],
appreciate:['verb','To recognize the value of someone or something.','Pahalagahan ang isang tao o bagay.'],
quiet:['adjective','Making very little or no noise.','Tahimik.'],
stillness:['noun','A state of being quiet or not moving.','Kalagayan ng katahimikan o hindi paggalaw.'],
rare:['adjective','Not often seen or found.','Bihira.'],
pale:['adjective','Light in color.','Mapusyaw ang kulay.'],
sunlight:['noun','Light that comes from the sun.','Liwanag mula sa araw.'],
rested:['verb','Stayed in a position without moving.','Nanatili sa isang posisyon.'],
beyond:['preposition','Farther away than a particular place or point.','Sa kabila o lampas sa isang lugar.'],
seemed:['verb','Appeared to be a certain way.','Tila o mukhang ganoon.'],
perhaps:['adverb','Possibly; something that might be true.','Marahil o baka.'],
hurry:['verb','To move or do something quickly.','Magmadali.'],
journey:['noun','Travel from one place to another, or a process of change.','Paglalakbay o proseso ng pagbabago.'],
adventure:['noun','An exciting or unusual experience.','Kapana-panabik na karanasan.'],
destination:['noun','The place someone is going to.','Lugar na pupuntahan.'],
gutter:['noun','A channel that carries away rainwater.','Daluyan ng tubig-ulan.'],
gentle:['adjective','Soft, kind, or not forceful.','Banayad o mahinahon.'],
melody:['noun','A series of musical notes that forms a tune.','Sunod-sunod na nota na bumubuo ng himig.'],
ordinary:['adjective','Normal and not unusual.','Karaniwan.'],
extraordinary:['adjective','Very unusual or remarkable.','Pambihira o kahanga-hanga.'],
memories:['noun','Things or experiences remembered from the past.','Mga alaala.'],
noticed:['verb','Became aware of something.','Napansin.'],
floated:['verb','Stayed on the surface of water or moved through the air.','Lumutang.'],
wondered:['verb','Thought about something with curiosity.','Nagtaka o nag-isip nang may pag-uusisa.'],
neighbor:['noun','A person who lives nearby.','Kapitbahay.'],
evening:['noun','The later part of the day before night.','Takipsilim o gabi.'],
carry:['verb','To hold and move something from one place to another.','Dalhin.'],
simply:['adverb','In a plain or uncomplicated way.','Sa simpleng paraan.'],
ambiguous:['adjective','Having more than one possible meaning.','May higit sa isang posibleng kahulugan.'],
profound:['adjective','Very deep or important in meaning.','Malalim o mahalaga ang kahulugan.'],
empathy:['noun','Understanding how another person may feel.','Pag-unawa sa nararamdaman ng ibang tao.'],
compassion:['noun','Concern for someone who is suffering and a wish to help.','Pagmamalasakit sa taong nahihirapan.'],
gratitude:['noun','The feeling of being thankful.','Pasasalamat.'],
humility:['noun','Being modest about your own importance or abilities.','Pagiging mapagpakumbaba.'],
integrity:['noun','Being honest and following strong moral principles.','Katapatan at pagsunod sa mabuting prinsipyo.'],
curiosity:['noun','A strong desire to know or learn something.','Pag-uusisa o pagnanais na matuto.'],
contemplate:['verb','To think carefully about something.','Pag-isipang mabuti.'],
inevitable:['adjective','Certain to happen and unable to be avoided.','Hindi maiiwasan.'],
subtle:['adjective','Not obvious or easy to notice.','Hindi madaling mapansin.'],
obscure:['adjective','Difficult to understand or not widely known.','Malabo o hindi gaanong kilala.'],
elaborate:['adjective','Containing many carefully planned details.','Detalyado o masalimuot.'],
meticulous:['adjective','Very careful about small details.','Maingat maging sa maliliit na detalye.'],
reluctant:['adjective','Not willing or eager to do something.','Nag-aalinlangan o ayaw gawin.'],
significant:['adjective','Important or large enough to matter.','Mahalaga o makabuluhan.'],
consequence:['noun','A result of an action or event.','Bunga ng isang kilos o pangyayari.'],
perspective:['noun','A particular way of seeing or thinking about something.','Pananaw.'],
phenomenon:['noun','An event or fact that can be observed.','Pangyayari na maaaring mapagmasdan.'],
coherent:['adjective','Clear, logical, and easy to follow.','Malinaw at magkakaugnay.'],
procrastinate:['verb','To delay doing something that needs to be done.','Ipagpaliban ang kailangang gawin.'],
serendipity:['noun','Finding something good by chance.','Hindi inaasahang magandang pagkakatuklas.'],
nostalgia:['noun','A longing for pleasant times in the past.','Pangungulila sa magagandang nakaraan.'],
eloquent:['adjective','Able to express ideas clearly and effectively.','Mahusay at malinaw magpahayag.'],
articulate:['adjective','Able to express thoughts clearly.','Kayang magpahayag nang malinaw.'],
conundrum:['noun','A difficult or confusing problem.','Mahirap o nakalilitong problema.'],
tranquil:['adjective','Calm and peaceful.','Payapa at tahimik.'],
solitude:['noun','The state of being alone.','Kalagayan ng pag-iisa.'],
melancholy:['noun','A feeling of deep or quiet sadness.','Malalim na kalungkutan.'],
fleeting:['adjective','Lasting for only a short time.','Panandalian.'],
ephemeral:['adjective','Existing for a very short time.','Napakaikli ng panahong itinatagal.'],
vivid:['adjective','Very clear, bright, or detailed.','Napakalinaw o matingkad.'],
immense:['adjective','Extremely large.','Napakalaki.'],
abundant:['adjective','Existing in large amounts.','Sagana o marami.'],
scarce:['adjective','Available only in small amounts.','Kakaunti o kapos.'],
fragile:['adjective','Easily broken or damaged.','Marupok o madaling masira.'],
ponder:['verb','To think about something carefully for a while.','Pagmuni-munihan.'],
reminisce:['verb','To talk or think about past experiences.','Magbalik-tanaw sa nakaraan.'],
cherish:['verb','To value and care for something deeply.','Lubos na pahalagahan.'],
endeavor:['noun','A serious effort to do something.','Taimtim na pagsisikap.'],
aspire:['verb','To hope and work toward achieving something.','Maghangad na makamit ang isang bagay.'],
resolve:['verb','To find a solution to a problem or make a firm decision.','Lutasin ang problema o magpasya nang matatag.'],
acquire:['verb','To get or gain something.','Makakuha o matamo.'],
comprehend:['verb','To understand something.','Maunawaan.'],
interpret:['verb','To explain or understand the meaning of something.','Bigyang-kahulugan.'],
context:['noun','The surrounding information that helps explain something.','Kapaligirang impormasyon na tumutulong sa pag-unawa.'],
substantial:['adjective','Large or important in amount or value.','Malaki o mahalaga.'],
consistent:['adjective','Remaining similar or steady over time.','Hindi pabago-bago.'],
inference:['noun','A conclusion reached from available evidence.','Kongklusyong batay sa ebidensya.'],
convey:['verb','To communicate an idea or feeling.','Ihatid o ipahayag.'],
relevant:['adjective','Connected to the matter being discussed.','May kaugnayan.'],
implicit:['adjective','Suggested without being stated directly.','Ipinahihiwatig ngunit hindi tuwirang sinabi.'],
explicit:['adjective','Stated clearly and directly.','Malinaw at tuwirang sinabi.'],
nuance:['noun','A small difference in meaning or expression.','Maliit na pagkakaiba sa kahulugan o pagpapahayag.']
};
let lookupEnabled=false, lookupSession=null, lookupGeneration=0, lookupSpeaking=false, vocabularyData={cache:{},saved:{}};
const wordPattern=/[\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*/gu;
function normalizedWord(w){return String(w||'').normalize('NFC').toLowerCase().replace(/’/g,"'").trim()}
function ownEntry(obj,key){return Object.prototype.hasOwnProperty.call(obj,key)?obj[key]:null}
function wordMarkup(t){return String(t).split(/([\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*)/gu).map((x,i)=>i%2?`<span class="lookup-word" data-lookup-word="${esc(x)}" tabindex="0" role="button" aria-label="Look up ${esc(x)}">${esc(x)}</span>`:esc(x)).join('')}
function sentenceMarkup(t){return lookupEnabled?wordMarkup(t):esc(t)}
function saveVocabulary(){try{localStorage.setItem('readora-vocabulary-v1',JSON.stringify(vocabularyData))}catch{}write('settings',vocabularyData,'vocabulary').catch(()=>toast('Vocabulary could not be saved to device storage.'))}
async function loadVocabulary(){try{const local=JSON.parse(localStorage.getItem('readora-vocabulary-v1')||'null');if(local)mergeVocabulary(local)}catch{}try{if(db){const saved=await request(db.transaction('settings').objectStore('settings').get('vocabulary'));if(saved)mergeVocabulary(saved)}}catch{}}
function mergeVocabulary(data){if(!data||typeof data!=='object')return;for(const group of ['cache','saved']){if(!data[group]||typeof data[group]!=='object')continue;for(const [k,v] of Object.entries(data[group]).slice(0,3000)){if(!/^[\p{L}\p{M}'-]{1,80}$/u.test(k)||!v||!Array.isArray(v.definitions))continue;const definitions=v.definitions.filter(d=>d&&typeof d.meaning==='string').slice(0,12).map(d=>({part:String(d.part||'').slice(0,50),meaning:d.meaning.slice(0,1200),example:String(d.example||'').slice(0,500),fil:String(d.fil||'').slice(0,500)}));if(!definitions.length)continue;Object.defineProperty(vocabularyData[group],k,{value:{word:k,definitions,phonetic:String(v.phonetic||'').slice(0,100),source:v.source==='starter'?'starter':'online',context:String(v.context||'').slice(0,1200),book:String(v.book||'').slice(0,180),at:Number(v.at)||0},enumerable:true,writable:true,configurable:true})}}}
function storeVocabulary(group,key,value){Object.defineProperty(vocabularyData[group],key,{value,enumerable:true,writable:true,configurable:true});saveVocabulary()}
function localDefinition(key){const v=ownEntry(starterWords,key);return v?{word:key,source:'starter',definitions:[{part:v[0],meaning:v[1],fil:v[2]}],phonetic:''}:null}
function candidateWords(key){let a=[key];if(key.endsWith("'s"))a.push(key.slice(0,-2));if(key.endsWith('ies'))a.push(key.slice(0,-3)+'y');if(key.endsWith('s'))a.push(key.slice(0,-1));if(key.endsWith('ed'))a.push(key.slice(0,-1),key.slice(0,-2));if(key.endsWith('ing'))a.push(key.slice(0,-3),key.slice(0,-3)+'e');return [...new Set(a)].filter(Boolean)}
async function findDefinition(word,signal){const key=normalizedWord(word);if(!key||key.length>80)throw Error('Choose a shorter word.');const exact=ownEntry(vocabularyData.cache,key)||ownEntry(vocabularyData.saved,key)||localDefinition(key);if(exact)return exact;
if(navigator.onLine){try{const res=await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(key),{signal,credentials:'omit',referrerPolicy:'no-referrer'});if(res.ok){const entries=await res.json();if(Array.isArray(entries)){const definitions=[];for(const e of entries)for(const m of e.meanings||[])for(const d of (m.definitions||[]).slice(0,3)){if(typeof d.definition==='string')definitions.push({part:String(m.partOfSpeech||''),meaning:d.definition,example:String(d.example||'')})}if(definitions.length){const entry={word:key,source:'online',phonetic:entries.find(e=>e.phonetic)?.phonetic||entries.flatMap(e=>e.phonetics||[]).find(p=>p.text)?.text||'',definitions:definitions.slice(0,12)};storeVocabulary('cache',key,entry);return entry}}}else if(res.status!==404)throw Error('Dictionary service is unavailable.')}catch(e){if(signal?.aborted)throw e;for(const k of candidateWords(key).slice(1)){const d=ownEntry(vocabularyData.cache,k)||localDefinition(k);if(d)return d}throw Error('Dictionary is unavailable. Try again when connected.')}}
for(const k of candidateWords(key).slice(1)){const d=ownEntry(vocabularyData.cache,k)||localDefinition(k);if(d)return d}throw Error(navigator.onLine?'No English definition found for this word.':'Not saved offline yet. Connect to look up this word.');}
function updateLookupButton(){const b=$('lookupBtn');if(!b)return;b.classList.toggle('lookup-on',lookupEnabled);b.setAttribute('aria-pressed',String(lookupEnabled));b.title=lookupEnabled?'Word lookup on — tap a word':'Enable word lookup';$('pageContent').classList.toggle('lookup-active',lookupEnabled)}
function refreshLookupWords(){for(const el of $$('#pageContent .sentence')){const t=sentences[Number(el.dataset.sentenceIndex)]||el.textContent;el.innerHTML=sentenceMarkup(t);el.tabIndex=lookupEnabled?-1:0;if(lookupEnabled)el.removeAttribute('role');else el.setAttribute('role','button')}updateLookupButton()}
function toggleLookup(){if(!current)return;lookupEnabled=!lookupEnabled;updateLookupButton();if(lookupEnabled&&(mode==='pdf'||mode==='audio')){setMode('read');toast('Word lookup on · tap a word in Reader mode.')}else{refreshLookupWords();toast(lookupEnabled?'Word lookup on · tap any word.':'Word lookup off.')}}
function stopLookupAudio(){lookupAudioGeneration++;if(!lookupSpeaking)return;lookupSpeaking=false;if('speechSynthesis'in window)speechSynthesis.cancel();if($('lookupAudioStatus'))$('lookupAudioStatus').textContent='';}
function speakLookup(text,lang='en'){if(!('speechSynthesis'in window)){toast('This browser does not support speech.');return}stopLookupAudio();stopSpeech();syncVoices();const pool=voices.filter(v=>(!prefs.offlineVoice&&navigator.onLine||v.localService)&&v.lang.toLowerCase().startsWith(lang));const v=pool.find(x=>x.voiceURI===prefs.voice)||pool.find(x=>x.default)||pool[0];if(!v&&(prefs.offlineVoice||!navigator.onLine||lang==='fil')){toast('No matching local voice. Install a voice in device settings.');return}const u=new SpeechSynthesisUtterance(text);u.lang=v?.lang||(lang==='fil'?'fil-PH':'en-US');if(v)u.voice=v;u.rate=.92;u.pitch=1;const generation=++lookupAudioGeneration;lookupSpeaking=true;if($('lookupAudioStatus'))$('lookupAudioStatus').textContent='Playing…';u.onend=()=>{if(generation===lookupAudioGeneration&&lookupSpeaking){lookupSpeaking=false;if($('lookupAudioStatus'))$('lookupAudioStatus').textContent=''}};u.onerror=e=>{if(generation!==lookupAudioGeneration||!lookupSpeaking)return;lookupSpeaking=false;if($('lookupAudioStatus'))$('lookupAudioStatus').textContent='';if(!['interrupted','canceled'].includes(e.error))toast('Voice unavailable. Try another device voice.')};speechSynthesis.speak(u)}
function beginLookupPanel(){if(!lookupSession)lookupSession={book:current?.id,page,sentence,resume:playing};stopSpeech()}
function closeLookupSession(){lookupGeneration++;lookupController?.abort();stopLookupAudio();const session=lookupSession;lookupSession=null;if(session?.resume&&current?.id===session.book&&page===session.page&&sentence===session.sentence&&!$('panel').open)startSpeech()}
let lookupController=null;
let lookupAudioGeneration=0;
async function openWordLookup(word,context='',stored=null){beginLookupPanel();lookupController?.abort();const controller=new AbortController();lookupController=controller;const generation=++lookupGeneration;const key=normalizedWord(word);showPanel(word,'WORD LOOKUP',`<div class="lookup-loading">Looking up meaning…</div><p class="lookup-note">Only the selected word is sent to the online dictionary.</p>`);const timer=setTimeout(()=>controller.abort(),10000);try{const entry=stored||await findDefinition(word,controller.signal);if(generation!==lookupGeneration||!$('panel').open)return;renderWordLookup(word,context,entry)}catch(e){if(generation!==lookupGeneration||!$('panel').open)return;showPanel(word,'WORD LOOKUP',`<p>${esc(controller.signal.aborted?'Dictionary request timed out. Please retry.':e.message)}</p><div class="option-row"><button id="wordPronounce" class="secondary">${icon('speaker')} Hear word</button><button id="wordRetry" class="secondary">Retry</button></div>${context?`<div class="word-context">${esc(context)}</div>`:''}`);bind('wordPronounce','click',()=>speakLookup(word));bind('wordRetry','click',()=>openWordLookup(word,context))}finally{clearTimeout(timer)}}
function renderWordLookup(word,context,entry){const key=normalizedWord(word);const saved=!!ownEntry(vocabularyData.saved,key);const rows=entry.definitions;const main=rows[0];showPanel(word,'WORD LOOKUP / MEANING',`<div class="lookup-headline"><div><b>${esc(entry.word===key?main.part:entry.word+' · '+main.part)}</b>${entry.phonetic?`<small>${esc(entry.phonetic)}</small>`:''}</div><button class="secondary" id="wordPronounce">${icon('speaker')} Hear word</button></div><div class="word-meaning"><small>${entry.source==='starter'?'SIMPLE MEANING':'DICTIONARY MEANING'}</small><p>${esc(main.meaning)}</p><button id="meaningSpeak" class="secondary">${icon('speaker')} Listen to meaning</button>${main.example?`<p class="word-example">Example: ${esc(main.example)}</p>`:''}</div>${main.fil?`<div class="word-meaning"><small>FILIPINO EXPLANATION</small><p>${esc(main.fil)}</p><button id="filSpeak" class="secondary">${icon('speaker')} Listen in Filipino</button></div>`:''}${rows.length>1?`<details class="word-other"><summary>Other meanings (${rows.length-1})</summary>${rows.slice(1).map((d,i)=>`<div class="word-other-row"><div><small>${esc(d.part)}</small><p>${esc(d.meaning)}</p>${d.example?`<small>${esc(d.example)}</small>`:''}</div><button class="icon" data-meaning-speak="${i+1}" title="Listen to meaning" aria-label="Listen to meaning">${icon('speaker')}</button></div>`).join('')}</details>`:''}${context?`<div class="word-context"><small>IN YOUR BOOK</small><p>${esc(context)}</p></div>`:''}<div class="option-row"><button id="wordSave" class="primary">${icon('mark')} ${saved?'Remove saved word':'Save word'}</button><button id="wordStop" class="secondary">${icon('pause')} Stop audio</button></div><small id="lookupAudioStatus" role="status"></small><p class="lookup-note">${entry.source==='starter'?'Readora offline dictionary.':'Source: Free Dictionary API / Wiktionary (CC BY-SA; see source). <a href="https://dictionaryapi.dev/" target="_blank" rel="noopener noreferrer">Dictionary API</a> · <a href="https://en.wiktionary.org/wiki/'+encodeURIComponent(entry.word)+'" target="_blank" rel="noopener noreferrer">Word source</a>'} ${rows.length>1?'Choose the sense that fits your sentence.':''} ${lookupSession?.resume?'Narration resumes from the current sentence when you close this panel.':''}</p>`);bind('wordPronounce','click',()=>speakLookup(word));bind('meaningSpeak','click',()=>speakLookup(word+'. '+main.meaning));bind('filSpeak','click',()=>speakLookup(main.fil,'fil'));bind('wordStop','click',stopLookupAudio);$$('[data-meaning-speak]').forEach(b=>b.onclick=()=>speakLookup(rows[+b.dataset.meaningSpeak].meaning));bind('wordSave','click',()=>{if(ownEntry(vocabularyData.saved,key)){delete vocabularyData.saved[key];saveVocabulary();$('wordSave').innerHTML=icon('mark')+' Save word';toast('Removed from vocabulary.')}else{storeVocabulary('saved',key,{...entry,context,book:current?.title||'',at:Date.now()});$('wordSave').innerHTML=icon('mark')+' Remove saved word';toast('Saved to vocabulary.')}})}
function vocabularyPanel(){beginLookupPanel();lookupController?.abort();lookupGeneration++;stopLookupAudio();const words=Object.entries(vocabularyData.saved).sort((a,b)=>b[1].at-a[1].at);showPanel('My vocabulary','YOUR SAVED WORDS',`<div class="vocab-search"><input id="vocabQuery" type="search" placeholder="Search or look up a word" aria-label="Search or look up a word"><button id="vocabFind" class="secondary">${icon('search')} Look up</button></div><div id="vocabList">${words.length?words.map(([k,v])=>`<div class="vocab-item" data-vocab-row="${esc(k)}"><button class="vocab-open" data-vocab-open="${esc(k)}"><b>${esc(k)}</b><small>${esc(v.definitions[0].meaning)}</small></button><button class="icon" data-vocab-hear="${esc(k)}" aria-label="Hear ${esc(k)}">${icon('speaker')}</button><button class="icon" data-vocab-remove="${esc(k)}" aria-label="Remove ${esc(k)}">${icon('x')}</button></div>`).join(''):'<p>No saved words yet. Enable lookup while reading, or search above.</p>'}</div><small id="lookupAudioStatus" role="status"></small><p class="lookup-note">Saved definitions can be read offline. Audio requires a compatible device voice.</p>`);bind('vocabQuery','input',e=>$$('[data-vocab-row]').forEach(x=>x.hidden=!x.dataset.vocabRow.includes(normalizedWord(e.target.value))));const find=()=>{const q=$('vocabQuery').value.trim();if(/^[\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*$/u.test(q))openWordLookup(q);else toast('Enter one word.')};bind('vocabFind','click',find);bind('vocabQuery','keydown',e=>{if(e.key==='Enter'){e.preventDefault();find()}});$$('[data-vocab-open]').forEach(b=>b.onclick=()=>{const v=ownEntry(vocabularyData.saved,b.dataset.vocabOpen);if(v)openWordLookup(b.dataset.vocabOpen,v.context,v)});$$('[data-vocab-hear]').forEach(b=>b.onclick=()=>speakLookup(b.dataset.vocabHear));$$('[data-vocab-remove]').forEach(b=>b.onclick=()=>{delete vocabularyData.saved[b.dataset.vocabRemove];saveVocabulary();vocabularyPanel()})}
function wireVocabulary(){bind('lookupBtn','click',toggleLookup);bind('vocabBtn','click',()=>{navClose();vocabularyPanel()});bind('readerVocab','click',vocabularyPanel);$('panel').addEventListener('close',()=>{if(lookupSession)closeLookupSession()});$('pageContent').addEventListener('click',e=>{const w=e.target.closest('[data-lookup-word]');if(!lookupEnabled||!w)return;e.preventDefault();e.stopPropagation();openWordLookup(w.dataset.lookupWord,w.closest('.sentence')?.textContent||'')});$('pageContent').addEventListener('keydown',e=>{const w=e.target.closest('[data-lookup-word]');if(!lookupEnabled||!w||!['Enter',' '].includes(e.key))return;e.preventDefault();e.stopPropagation();openWordLookup(w.dataset.lookupWord,w.closest('.sentence')?.textContent||'')});updateLookupButton()}
