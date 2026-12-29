import subprocess,json,sys
from playwright.sync_api import sync_playwright
js='''global.window=global;global.R=String.raw;window.LESSONS={};const fs=require("fs");for(const f of ["ix-kit","ix-bio","ix-bio-organs","ix-bio-more"])eval(fs.readFileSync("/home/claude/revisionai/content/"+f+".js","utf8"));console.log(JSON.stringify(process.argv.slice(1).map(k=>{const D=IXD[k];return[k,D.w,D.h,typeof D.svg=="function"?D.svg((a,b)=>b):D.svg]})))'''
data=json.loads(subprocess.check_output(["node","-e",js,*sys.argv[1:]],text=True))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    for k,w,h,g in data:
        pg.set_content(f'<svg id="s" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="position:absolute;left:0;top:0">{g}</svg>')
        r=pg.evaluate('''()=>{const s=document.getElementById('s');let last='';const o=[];for(const e of s.querySelectorAll('path,circle,ellipse,rect,line')){if(e.closest('defs'))continue;const m=e.getCTM(),T=(x,y)=>[+(m.a*x+m.c*y+m.e).toFixed(2),+(m.b*x+m.d*y+m.f).toFixed(2)];const a=n=>e.getAttribute(n);const sc=Math.hypot(m.a,m.b);let f=a('fill')||(e.parentNode.getAttribute&&e.parentNode.getAttribute('fill'))||'',st=a('stroke')||'',sw=+(a('stroke-width')||0)*sc;const d=a('d')||'';if(d&&d===last&&f!='x')continue;last=d;const it={t:e.tagName,f:f.replace(/url\\(#|\\)/g,''),s:st,w:+sw.toFixed(2)};if(e.tagName=='circle'||e.tagName=='ellipse'){const c=T(+(a('cx')||0),+(a('cy')||0));it.c=c;it.r=[+(a('rx')||a('r'))*sc,+(a('ry')||a('r'))*sc];it.a=Math.atan2(m.b,m.a)*180/Math.PI}else{const L=e.getTotalLength(),n=Math.max(2,Math.min(260,Math.ceil(L/3)));it.p=[];for(let i=0;i<=n;i++){const q=e.getPointAtLength(L*i/n);it.p.push(T(q.x,q.y))}it.z=/z\\s*$/i.test(d)||e.tagName=='rect'}o.push(it)}return o}''')
        json.dump(r,open(f'/tmp/bl/{k}.json','w')); print('##',k,len(r))
        from collections import OrderedDict
        c=OrderedDict()
        for i,x in enumerate(r): q=(x['t'],x['f'],x['s'],x['w'] if x['t']!='line' else 0); c.setdefault(q,[]).append(i)
        for q,i in c.items(): print(q,len(i),i[:6])
    b.close()
