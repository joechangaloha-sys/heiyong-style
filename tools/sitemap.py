# Regenerate docs/sitemap.xml: python3 tools/sitemap.py
# Weekly issues are added up to the current week (issue 01 = Monday 2026-12-14).
import datetime,os
D=os.path.join(os.path.dirname(__file__),'..','docs')
SITE='https://heiyongstyle.com/'
today=datetime.date.today()
start=datetime.date(2026,12,14)
weeks=max(0,(today-start).days//7)
pages=[('',1.0,'daily'),('?p=picks',.9,'weekly'),('?p=fabric&n=0',.9,'monthly')]
pages+=[(f'?p=fabric&n={n}',.8,'monthly') for n in range(1,8)]
pages+=[(f'?p=weekly&k={k}',.8 if k==weeks else .6,'weekly' if k==weeks else 'monthly') for k in range(weeks,-1,-1)]
pages+=[('?p=fitting',.8,'monthly'),('?p=myclothes',.7,'monthly'),('?p=weather',.7,'daily'),('?p=challenge',.7,'daily'),('?p=about',.8,'monthly'),('?p=topic',.6,'monthly')]
x=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for u,pr,cf in pages:
    x.append(f'  <url><loc>{SITE}{u.replace("&","&amp;")}</loc><lastmod>{today.isoformat()}</lastmod><changefreq>{cf}</changefreq><priority>{pr:.1f}</priority></url>')
x.append('</urlset>')
open(os.path.join(D,'sitemap.xml'),'w').write('\n'.join(x)+'\n')
print(len(pages),'urls')
