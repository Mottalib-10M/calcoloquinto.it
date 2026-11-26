# Télécharge le texte des sources Normattiva des paramètres (relecture 2026-11-26). Usage : python3 lire.py
import json,re,html,subprocess,time,sys,os
P=json.load(open(os.path.join(os.path.dirname(__file__),'../../src/data/params-2026.json')))
extra={'ccii77':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art77','dl394_1':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2000-12-29;394~art1','ccii271':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art271','tub125b':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1993-09-01;385~art125bis','tub121':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1993-09-01;385~art121','tub128b':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1993-09-01;385~art128bis','ccii74':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art74','ccii2':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art2','ccii279':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art279','ccii280':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art280','ccii278':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art278','ccii68':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art68','ccii70':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art70','ccii269':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art269','ccii270':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art270','ccii272':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art272','cp644':'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1930-10-19;1398~art644'}
src={k:v['url'] for k,v in P['sources'].items() if 'normattiva' in v['url'] and not any(x in k for x in ('dpr180','cpc','cc1','dpcm'))}; src.update(extra)
for k,u in src.items():
    f=k+'.txt'
    if os.path.exists(f) and os.path.getsize(f)>300: continue
    s=subprocess.run(['curl','-sL','-A','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36','-c',f+'.jar','-b',f+'.jar',u],capture_output=True).stdout.decode('utf-8','replace')
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',s,flags=re.S)
    t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',t)))
    mm=list(re.finditer(r'Art\. \d',t)); i=mm[0].start() if mm else -1; j=t.find('articolo precedente',max(i,0))
    body=t[i:j] if i>=0 and j>i else 'ECHEC '+t[-3000:]
    m=re.search(r'Entrata in vigore[^.]{0,80}|Vigente al[^.]{0,40}',t)
    os.path.exists(f+'.jar') and os.remove(f+'.jar'); open(f,'w').write(u+'\nlu le 2026-11-26\n'+(m.group(0) if m else '')+'\n\n'+body+'\n')
    print(k,len(body)); time.sleep(1.5)
