import json,sys,itertools
from pypdf import PdfReader
import pdfplumber
path=sys.argv[1]; r=PdfReader(path); root=r.trailer['/Root']['/StructTreeRoot']; pt=root['/ParentTree']; rolemap=root['/RoleMap'];
def lookup(d,k):
 if '/Nums' in d:
  a=d['/Nums'];return next((a[i+1].get_object() for i in range(0,len(a),2) if a[i]==k),[])
 for kid in d.get('/Kids',[]):
  x=kid.get_object();lo,hi=x['/Limits'];
  if lo<=k<=hi:return lookup(x,k)
 return []
def group(q):
 for _ in range(16):
  o=q.get_object()
  if not hasattr(o,'get'):break
  role=str(o.get('/S','')); mapped=str(rolemap.get(role,role));
  if mapped in ['/P','/H','/H1','/H2','/H3','/H4','/H5','/H6','/LI','/LBody','/Lbl','/Title','/Caption','/BlockQuote']:
   if mapped in ['/Lbl','/LBody']:q=o.raw_get('/P');mapped='/LI'
   return (q.idnum,mapped[1:])
  q=o.raw_get('/P') if '/P' in o else None
  if q is None:break
 return None
out=[]
with pdfplumber.open(path) as pdf:
 for i,pg in enumerate(pdf.pages):
  key=r.pages[i].get('/StructParents'); parents=lookup(pt,key) if key is not None else []; items=[]; groups={}; tree=[]
  for (mcid,font,y,tag),chars in itertools.groupby(pg.chars,key=lambda c:(c.get('mcid'),c['fontname'],round(c['matrix'][5],1),c.get('tag'))):
   a=list(chars); text='';end=None
   for c in a:
    if end is not None and c['x0']-end>max(.7,c['size']*.12) and not text.endswith(' ') and not c['text'].startswith(' '):text+=' '
    text+=c['text'];end=c['x1']
   if not text.strip():continue
   gid=group(parents[mcid]) if isinstance(mcid,int) and mcid<len(parents) else None
   if gid:
    ident=f'p{i+1}_mcid{mcid}';items.append({'type':'beginMarkedContentProps','id':ident});
    if gid not in groups:groups[gid]={'role':gid[1],'children':[]};tree.append(groups[gid]);
    if not any(c['id']==ident for c in groups[gid]['children']):groups[gid]['children'].append({'type':'content','id':ident})
   items.append({'str':text,'transform':[a[0]['size'],0,0,a[0]['size'],a[0]['x0'],y],'height':a[0]['size'],'width':max(c['x1'] for c in a)-a[0]['x0'],'fontName':font,'hasEOL':True})
   if gid:items.append({'type':'endMarkedContent'})
  out.append({'page':i+1,'content':{'items':items},'bounds':[0,0,pg.width,pg.height],'tree':{'role':'Root','children':tree},'expected':len(groups)})
  pg.close()
  if (i+1)%40==0: print('extracted',i+1,flush=True)
json.dump(out,open(sys.argv[2],'w',encoding='utf-8'));print('total',len(out))
