# Actes à annexe (DPR 180, codes, DPCM 159) : l'article est chargé par /atto/caricaArticolo (même session). Usage : python3 lire2.py
import re,html,subprocess,time,os
UA='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36'
def curl(u,jar): return subprocess.run(['curl','-sL','-A',UA,'-c',jar,'-b',jar,u],capture_output=True).stdout.decode('utf-8','replace')
def txt(s):
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',s,flags=re.S)
    return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',t))).strip()
ACTES={'dpr180':('urn:nir:presidente.repubblica:decreto:1950-01-05;180',[1,2,5,6,39,52,54,66,68,70],1),
 'cpc':('urn:nir:stato:regio.decreto:1940-10-28;1443',[545],1),'cc':('urn:nir:stato:regio.decreto:1942-03-16;262',[1269,1815],1),
 'cp':('urn:nir:stato:regio.decreto:1930-10-19;1398',[644],1),'dpcm159':('urn:nir:presidente.consiglio.ministri:decreto:2013-12-05;159',[],None)}
for nom,(urn,arts,flag) in ACTES.items():
    jar=nom+'.jar'; page=curl('https://www.normattiva.it/uri-res/N2Ls?'+urn,jar)
    liens=[html.unescape(l) for l in re.findall(r"caricaArticolo\?[^\"' ]*",page)]
    if nom=='dpcm159':
        print([l for l in liens if 'imUpdate' not in l][-8:]); cibles=[('all1',l) for l in liens if 'flagTipoArticolo=1' in l and 'imUpdate' not in l][:3]
    else:
        cibles=[]
        for a in arts:
            c=[l for l in liens if f'art.idArticolo={a}&' in l and f'flagTipoArticolo={flag}' in l and 'imUpdate' not in l]
            c.sort(key=lambda l:-int(re.search(r'versione=(\d+)',l).group(1)))
            if c: cibles.append((str(a),c[0]))
            else: print('ABSENT',nom,a)
    for k,(a,l) in enumerate(cibles):
        t=txt(curl('https://www.normattiva.it/atto/'+l,jar)); f=f'{nom}_{a}{"_"+str(k) if nom=="dpcm159" else ""}.txt'
        open(f,'w').write('https://www.normattiva.it/uri-res/N2Ls?'+urn+f'~art{a}\nlu le 2026-11-26 ({l})\n\n'+t+'\n'); print(f,len(t)); time.sleep(1)
    os.remove(jar)
