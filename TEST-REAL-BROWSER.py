from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,sys
r=Path(__file__).resolve().parent; data=json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
html=(r/'index.html').read_text();html=re.sub(r'<link[^>]*href="(?:manifest.webmanifest|icon.svg|style.css\?v=2.2)"[^>]*>','',html);html=html.replace('</head>','<style>'+ (r/'style.css').read_text()+'</style></head>');html=re.sub(r'<script defer src="(?:vocabulary|app).js\?v=2.2"></script>','',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);pg=b.new_page(viewport={'width':390,'height':844});errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_content(html)
 pg.evaluate('''()=>{let data={};Object.defineProperty(window,'localStorage',{value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v}});window.indexedDB={open:()=>{throw Error('isolated test')}}}''')
 for f in ['vocabulary.js','app.js']:pg.add_script_tag(content=(r/f).read_text())
 pg.evaluate('''d=>{const fake={numPages:d.length,getPage:async n=>({view:d[n-1].bounds,getTextContent:async()=>d[n-1].content,getStructTree:async()=>d[n-1].tree})};getPDF=async()=>fake;books.push({id:'real-test',title:'Local test PDF',pages:d.length,page:30,sentence:0,marks:[],history:[],created:Date.now(),updated:Date.now()});}''',data)
 pg.evaluate("openBook('real-test',30,0,'read')");pg.wait_for_function("document.querySelectorAll('.reading-text .reader-block').length===16");print('PASS actual PDF page 30: 16 separate paragraphs rendered')
 pg.evaluate('jumpPage(119)');pg.wait_for_function("document.querySelectorAll('.reader-list-title').length===4");assert pg.locator('.reader-list-body').count()==4;assert pg.evaluate("paragraphGroups.length===11 && paragraphStyles.filter(s=>s.kind==='page-label').length===0");assert pg.evaluate("paragraphGroups.filter((g,i)=>paragraphStyles[i].kind==='list-heading').every(g=>g.length===1 && paragraphPause(g[0])===prefs.pauseHeading)");print('PASS actual PDF page 119: four headings, four descriptions, correct pause, page number absent')
 pg.locator('#bookSearchBtn').click();pg.locator('#bookQuery').fill('accounting');pg.locator('#bookQuery').press('Enter');pg.wait_for_function("document.getElementById('bookSearchStatus').textContent.includes('241/241 pages searched')",timeout=30000);assert pg.locator('[data-search-result]').count()>0;pg.locator('[data-search-result]').first.click();pg.wait_for_function("document.querySelector('.sentence.current .search-match')!==null");print('PASS search across all 241 actual PDF pages and jump to match')
 for w,h in [(320,640),(390,844),(768,1024),(1366,768)]:
  pg.set_viewport_size({'width':w,'height':h});pg.evaluate('jumpPage(119)');pg.wait_for_function("document.querySelectorAll('.reader-list-title').length===4");assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1');
 print('PASS actual-page reader rendering at four viewport widths');assert not errors,errors;b.close()
