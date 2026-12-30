"""Contrôle automatique d'un modèle livré. Python seul, aucun module à installer.
  python modeles/prompts/controle.py banc            un modèle
  python modeles/prompts/controle.py --lot 1         un lot
  python modeles/prompts/controle.py --surfaces      les images répétables du lot 10
  python modeles/prompts/controle.py --feuillages    les planches de feuillage du lot 14
  python modeles/prompts/controle.py --tout          tout ce qui est attendu
Code de sortie 0 si tout passe, 1 sinon. Les fichiers sont lus dans modeles/livraison/."""
import json,math,os,re,struct,sys
ICI=os.path.dirname(os.path.abspath(__file__));LIV=os.path.join(ICI,'..','livraison')
OS_=['hips','spine','chest','neck','head']+[f'{o}.{c}' for o in('upper_arm','forearm','hand','fingers','fingertips','thigh','shin','foot')for c in'LR']
ROUES=['wheel_FL','wheel_FR','wheel_RL','wheel_RR'];VOIT=['body','glass',*ROUES,'lights_front','lights_rear','indicator_L','indicator_R']
MOTO=['Chassis','Steering','Fork_Slider','Wheel_Front','Swingarm','Wheel_Rear','Shock']
VTT=['Frame','Fork','Wheel_Front','Wheel_Rear','Crank','Pedal_L','Pedal_R']
# lot, pièces, budgets LOD0/1/2, dimensions L (X) l (Y) h (Z) en mètres dans Blender (None : libre), options
F={}
def f(lot,nom,pieces,tris,dim=(None,)*3,**o):F[nom]=dict(lot=lot,pieces=pieces,tris=tris,dim=dim,**o)
K=(1500,400,60)
f(1,'banc',['banc'],K,(None,1.8,None));f(1,'corbeille',['corbeille'],K,(None,None,1.0));f(1,'lampadaire',['lampadaire'],K,(None,None,6.6))
f(1,'glissiere',['glissiere'],K,(4,None,.75),x0=0,tol=.02);f(1,'glissiere_embout',['glissiere_embout'],K,x0=0);f(1,'jalon',['jalon'],K,(None,None,2.0))
f(1,'balise_piste',['balise_piste'],K,(None,None,1.9));f(1,'filet',['filet'],K,(4,None,None),x0=0,tol=.02,alpha=1);f(1,'matelas_pylone',['matelas_pylone'],K,(None,None,2.0))
f(1,'perche_neige',['perche_neige'],K,(None,None,7.0));f(1,'ventilateur_neige',['ventilateur_neige'],K)
for i,h in enumerate((.4,.8,1.2,1.8,2.5),1):f(1,f'rocher_{i}',[f'rocher_{i}'],K,(h,None,None),bas=(-.35,-.25),tol=.1)
f(2,'siege',['chair','bar'],(3000,700,80),(None,2.1,None),bas=None,tol=.1)
f(2,'pylone',['pied','module','head'],(3500,900,120),bas=(-.35,0));f(2,'gare_basse',['station','bullwheel','hut'],(12000,3500,600));f(2,'gare_haute',['station','bullwheel','hut'],(12000,3500,600))
for n,l,h in(('citadine',4.05,1.46),('suv',4.40,1.63),('break',4.70,1.47),('fourgon',5.40,2.45)):f(3,n,VOIT,(8000,1600,300),(l,None,h),mats=2,tol=.04)
f(4,'skis',['ski_L','ski_R'],(1200,300),(1.70,None,None));f(4,'snowboard',['snowboard'],(1200,300),(1.56,None,None));f(4,'baton',['baton'],(300,60),(None,None,1.20),bas=None)
f(4,'luge',['luge','brake'],(2000,500),(1.05,None,None));f(4,'vtt',VTT,(16000,4000),entraxe=1.26)
for e in('epicea','meleze'):
    for h in(8,18,28):f(5,f'{e}_{h}',[f'{e}_{h}'],(1200,450,60,8),(None,None,h),bas=(-.5,-.3),haut=h,tol=.05,alpha=1)
f(5,'epicea_mort',['epicea_mort'],(1200,450,60,8),bas=(-.5,-.3),alpha=1)
f(6,'moto_cross',MOTO,(45000,8000,2000),mats=2,entraxe=1.48);f(6,'moto_trial',MOTO,(45000,8000,2000),mats=2,entraxe=1.32)
for t,p in(('ski',['casque','masque']),('moto',['casque']),('cross',['casque','masque']),('rando',['sac'])):f(7,'personnage_'+t,['corps',*p],(40000,8000,1200),(None,None,None),os=OS_,taille=1.78,mats=2)
# lot 8 : mobilier public (l'avant vers +X, la largeur selon Y)
M8=(2500,600,80)
for n,p,l,w,h in(('barriere_bois',[],None,2.66,1.05),('conteneur_grand',['teinte'],None,2.18,None),('conteneur_petit',['teinte'],None,1.50,None),('colonne_tri',['teinte'],None,1.64,None),
  ('jardiniere_bois',[],.95,1.71,.66),('bac_lavande',[],.70,1.77,.52),('tronc_creuse',[],None,1.90,.72),('corbeille_bois',[],None,None,None),('panneau_info',[],None,2.10,None),
  ('mat_directionnel',[],None,None,None),('poteau_incendie',[],None,None,None),('boite_lettres',[],None,None,None),('table_pique_nique',[],None,1.90,None),('abribus_bois',[],None,3.40,None)):f(8,n,[n,*p],(6000,1500,200)if n=='abribus_bois'else M8,(l,w,h),tol=.06)
# lot 9 : pièces de façade (dos à X = 0) et de toit
for n,w,h,m in(('volet_barres',.5,1.2,1),('volet_lames',.5,1.2,1),('porte_entree',1,2.1,1),('porte_garage',2.4,2.1,1),('fenetre',1,1.2,1),('porte_fenetre',1.4,2.1,1),('balcon_bois',1,1,0),('balcon_poteau',.12,1,0),('balcon_fer',1,1,0),
  ('console_bois',.14,.7,1),('cheminee_pierre',.7,1.4,0),('cheminee_enduite',.6,1.3,0),('conduit_inox',None,1.2,0),('fenetre_toit',.8,None,0),('arret_neige',1,None,0),('gouttiere',1,None,1),('descente',None,1,1),('parabole',None,None,1),('lanterne',None,None,1),('tas_bois',2,1.3,1)):
    f(9,n,[n],(1200,250,30)if n in('tas_bois','cheminee_pierre','cheminee_enduite','parabole','lanterne')else(600,150,16),(1.2 if n=='fenetre_toit'else None,w,h),tol=.01 if n in('balcon_bois','balcon_fer','arret_neige','gouttiere','descente')else .05,**({'x0':0}if m else{}),**({'bas':None}if n in('gouttiere','parabole','lanterne')else{}))
# lot 10 : ruelles du vieux Beuil
for n,w,h,t,o in(('rampe_bois_fer',1,1,(700,180,20),{'tol':.01}),('rampe_poteau',.14,1.1,(300,80,16),{}),('muret_pierre',1,.6,(1500,350,40),{'tol':.02}),('marche_pierre',1.2,.16,(500,120,16),{'tol':.08}),
  ('arc_pierre',3,3.2,(3000,700,80),{'x0':0}),('chaine_angle',None,1,(900,220,24),{'tol':.02}),('porte_ancienne',.95,1.9,(900,220,24),{'x0':0,'tol':.08}),('balcon_vieux',1,1.1,(1200,280,30),{'x0':0,'bas':(-.3,.02),'tol':.03}),
  ('debord_toit',1,None,(700,160,20),{'x0':0,'bas':None,'tol':.01}),('lanterne_potence',None,None,(1200,300,40),{'x0':0,'bas':None}),('applique_globe',None,None,(800,200,30),{'x0':0,'bas':None}),('croix_passion',None,3.6,(2500,600,70),{})):f(10,n,[n],t,(None,w,None if n=='balcon_vieux'else h),**o)
# lot 11 : véhicules de la station et terrasses
_G=['body','glass','lights_front','lights_rear']
f(11,'compacte',VOIT,(8000,1600,300),(3.70,None,1.50),mats=2,tol=.04,roues=(2.40,.31,.31));f(11,'navette',VOIT,(10000,2000,350),(7.50,None,2.85),mats=2,tol=.04,roues=(4.30,.40,.40))
f(11,'tracteur',[*_G,*ROUES,'beacon'],(9000,1800,350),(3.90,1.96,2.75),mats=2,tol=.04,roues=(2.10,.42,.65));f(11,'chasse_neige',[*_G,*ROUES,'beacon','blade'],(12000,2400,450),(7.10,3.10,3.10),mats=2,tol=.04,roues=(3.90,.50,.50))
f(11,'dameuse',[*_G,'track_L','track_R','blade','tiller','beacon'],(14000,2800,500),(9.0,4.30,2.95),mats=3,tol=.04)
f(11,'table_terrasse',['table_terrasse'],(900,220,30),(None,.70,.74));f(11,'chaise_terrasse',['chaise_terrasse'],(1500,350,40),(None,.46,.84));f(11,'parasol',['parasol'],(1200,300,50),(None,3.0,2.60))
# lot 12 : façades et mobilier de Valberg
for n,w,h,t,o in(('devanture_alu',2.4,2.4,(800,200,24),{}),('devanture_bois',2.4,2.4,(1200,280,30),{}),('porte_commerce',1.5,2.2,(900,220,24),{}),('store_banne',1,None,(300,80,12),{'bas':None,'tol':.01}),('store_bras',.08,None,(250,60,12),{'bas':None,'tol':.3}),
  ('volet_z',.5,1.2,(500,130,16),{}),('balcon_lisses',1,1,(400,100,16),{'tol':.01}),('balcon_planches',1,1,(600,150,16),{'tol':.01}),('poteau_bois',.22,1,(200,50,12),{}),('jambe_force',.16,1.4,(400,100,16),{}),('arcade_pierre',2.6,2.7,(2500,600,70),{})):f(12,n,[n],t,(None,w,h),x0=0,**o)
for n,l,w,h,t in(('panneau_rando',None,2.2,2.2,(1200,280,30)),('panneau_toit',None,2.4,2.8,(1200,280,30)),('panneau_poteau',None,.95,1.55,(500,120,16)),('panneau_directions',None,1.55,2.75,(1200,280,30)),('panneau_cadre',None,3.4,3,(800,200,24)),('borne_toit',None,.95,2.1,(1000,240,30)),
  ('totem_bois',None,1.6,3.1,(900,220,24)),('totem_brun',None,1.1,3.35,(900,220,24)),('bac_pierre',1.05,1.85,.75,(1800,420,40)),('fontaine_auge',None,4.2,1.6,(2500,600,60)),('table_planches',1.9,1.8,.77,(1000,240,30)),('banc_rondins',None,1.8,.45,(700,170,20)),('banc_rustique',None,1.8,.85,(900,220,24)),
  ('corbeille_verte',None,.45,1.1,(900,220,30)),('conteneur_textile',None,1.12,2.05,(1200,280,30)),('abri_tri',1.25,1.95,1.8,(1500,350,40)),('sanitaires',3.7,6.7,3.4,(4000,900,100)),('cadre_photo',None,2.9,3.55,(1000,240,30)),('ecran_acier',None,1.3,1.9,(500,120,16))):f(12,n,[n],t,(l,w,h),tol=.01 if n=='ecran_acier'else .06)
# lot 13 : téléskis, éclairage, clôtures et murs de Valberg (mod : longueur exacte d'un module bout à bout, [X, Y, Z])
f(13,'teleski_pylone',['pied','module','head'],(2500,600,80),bas=(-.35,0));f(13,'teleski_motrice',['station','bullwheel','poulie','perches'],(6000,1500,200),(None,None,7.5),tol=.08)
f(13,'teleski_retour',['station','bullwheel'],(3000,700,100));f(13,'teleski_perche',['pince','tube','tige'],(700,160,24),bas=(-2.9,-2.6))
f(13,'lampadaire_crosse',['mat','crosse'],(1400,350,50),(None,None,8.5));f(13,'lampadaire_droit',['lampadaire_droit'],(1000,250,40),(None,None,8.35));f(13,'lampadaire_plat',['lampadaire_plat'],(700,180,30),(None,None,8.25))
f(13,'lampadaire_ancien',['lampadaire_ancien'],(800,200,30),(None,None,8.35));f(13,'lampadaire_bras',['lampadaire_bras'],(500,120,20),bas=None,x0=0);f(13,'lampadaire_lyre',['lampadaire_lyre'],(2000,450,60),(None,None,4.95))
for n,l,h,t in(('glissiere_rondins',4,.8,(900,200,24)),('cloture_lisses',2,1.1,(400,100,16)),('cloture_rondins',2,1,(500,120,16)),('cloture_barreaux',2,1.2,(900,200,24)),('cloture_palines',2,.95,(800,180,20)),('palissade_planches',2,1.8,(700,160,16)),('grillage_vert',2.5,1.5,(300,80,12))):f(13,n,[n],t,(None,None,h),mod=(l,None,None),x0=0,bas=(-.4,.02),tol=.1,**({'alpha':1}if n=='grillage_vert'else{}))
f(13,'mur_alveoles',['mur_alveoles'],(1500,350,40),mod=(None,2,1),x0=0)
for i,(l,w,h) in enumerate(((.8,1,.7),(.8,1.3,.8),(.9,1.6,.9),(.9,1.8,1)),1):f(13,f'bloc_{i}',[f'bloc_{i}'],(500,120,24),(l,w,h),tol=.1)
SURF=['pave_beuil','pierre_beuil','bardeaux_beuil','tole_rouillee']
FEUI=['feuillage14','fleurs14']
def feuillages():
    ko=0
    for n in FEUI:
        E=[]
        for k in('couleur','normales','relief'):
            p=os.path.join(LIV,'feuillages',f'{n}_{k}.png')
            if not os.path.exists(p):E.append('fichier absent : '+os.path.basename(p));continue
            b=open(p,'rb').read(64);t=taille_image(b)
            if t!=(2048,2048):E.append(f'{n}_{k} : {t}, attendu 2048 x 2048 en PNG');continue
            if b[24]!=8:E.append(f'{n}_{k} : {b[24]} bits par canal, attendu 8')
            if k=='couleur'and b[25]!=6:E.append(f'{n}_{k} : pas de transparence, attendu RVB + alpha')
            if k!='couleur'and b[25]not in(2,6):E.append(f'{n}_{k} : attendu une image en couleurs')
            if os.path.getsize(p)<300000:E.append(f'{n}_{k} : fichier très léger, image probablement vide')
        ko+=bool(E);print('REFUSÉ' if E else 'ACCEPTÉ',n)
        for e in E:print('   erreur :',e)
    return ko
def surfaces():
    ko=0
    for n in SURF:
        E=[]
        for k in('couleur','normales','ORM','hauteur'):
            p=os.path.join(LIV,'surfaces',f'{n}_{k}.png')
            if not os.path.exists(p):E.append('fichier absent : '+os.path.basename(p));continue
            t=taille_image(open(p,'rb').read(64))
            if t!=(2048,2048):E.append(f'{n}_{k} : {t}, attendu 2048 x 2048 en PNG')
        ko+=bool(E);print('REFUSÉ' if E else 'ACCEPTÉ',n)
        for e in E:print('   erreur :',e)
    return ko
def mul(a,b):return[[sum(a[i][k]*b[k][j]for k in range(4))for j in range(4)]for i in range(4)]
def mat(n):
    if'matrix'in n:m=n['matrix'];return[[m[j*4+i]for j in range(4)]for i in range(4)]
    x,y,z,w=n.get('rotation',(0,0,0,1));s=n.get('scale',(1,1,1));t=n.get('translation',(0,0,0))
    r=[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]
    return[[r[i][j]*s[j]for j in range(3)]+[t[i]]for i in range(3)]+[[0,0,0,1]]
def taille_image(b):
    if b[:8]==b'\x89PNG\r\n\x1a\n':return struct.unpack('>II',b[16:24])
    if b[:2]==b'\xff\xd8':
        i=2
        while i<len(b)-9:
            if b[i]!=255:i+=1;continue
            m=b[i+1]
            if 0xC0<=m<=0xCF and m not in(0xC4,0xC8,0xCC):h,w=struct.unpack('>HH',b[i+5:i+9]);return w,h
            i+=2+struct.unpack('>H',b[i+2:i+4])[0]
    return None
def controle(nom):
    E,A=[],[];s=F[nom];p=os.path.join(LIV,nom+'.glb')
    if not os.path.exists(p):return['fichier absent : modeles/livraison/'+nom+'.glb'],[],''
    b=open(p,'rb').read()
    if b[:4]!=b'glTF':return['ce n\'est pas un .glb'],[],''
    n=struct.unpack('<I',b[12:16])[0];J=json.loads(b[20:20+n]);B=b[28+n:]
    if not os.path.exists(p[:-4]+'.blend'):E.append('fichier .blend absent')
    for x in J.get('extensionsRequired',[]):E.append('extension interdite (pas de compression) : '+x)
    if E and J.get('extensionsRequired'):return E,A,''
    N=J.get('nodes',[]);par={c:i for i,q in enumerate(N)for c in q.get('children',[])};W={}
    def monde(i):
        if i not in W:W[i]=mul(monde(par[i]),mat(N[i]))if i in par else mat(N[i])
        return W[i]
    CT={5120:('b',1),5121:('B',1),5122:('h',2),5123:('H',2),5125:('I',4),5126:('f',4)};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
    def lire(k):
        a=J['accessors'][k];c,t=CT[a['componentType']];m=NC[a['type']]
        if'bufferView'not in a:return[(0,)*m]*a['count']
        v=J['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride')or t*m;return[struct.unpack_from('<%d%s'%(m,c),B,o+i*st)for i in range(a['count'])]
    noms=[q.get('name','')for q in N]
    for x in s['pieces']:
        if noms.count(x)!=1:E.append(f'objet vide « {x} » attendu une fois, trouvé {noms.count(x)}')
    anc=lambda i:[i]+(anc(par[i])if i in par else[])
    L=[dict(t=0,m=set(),lo=[1e9]*3,hi=[-1e9]*3,deg=0,vol=0)for _ in s['tris']];skin=0
    for i,q in enumerate(N):
        if'mesh'not in q:continue
        r=re.fullmatch(r'(.+)_LOD(\d)',q.get('name',''))
        if not r or int(r[2])>=len(L):E.append('nom de maillage inattendu : '+q.get('name','?'));continue
        if r[1]not in s['pieces']:E.append('pièce inconnue : '+r[1])
        elif r[1]not in[noms[k]for k in anc(i)[1:]]and'skin'not in q:E.append(f"{q['name']} doit être enfant de l'objet vide {r[1]}")
        l=L[int(r[2])];M=monde(i)
        if'skin'in q:skin=1
        for j in range(3):
            e=math.sqrt(sum(M[k][j]**2 for k in range(3)))
            if abs(e-1)>.001:E.append(f"échelle non appliquée sur {q['name']} ({e:.3f})");break
        for g in J['meshes'][q['mesh']]['primitives']:
            a=g['attributes']
            if g.get('mode',4)!=4:E.append('primitive qui n\'est pas en triangles : '+q['name']);continue
            for k in('NORMAL','TEXCOORD_0'):
                if k not in a:E.append(f"{q['name']} : {k} manquant")
            if'JOINTS_1'in a:E.append(q['name']+' : plus de 4 influences par sommet')
            if'material'in g:l['m'].add(g['material'])
            else:E.append(q['name']+' : sans matériau')
            P=[[sum(M[k][c]*v[c]for c in range(3))+M[k][3]for k in range(3)]for v in lire(a['POSITION'])];I=[v[0]for v in lire(g['indices'])]if'indices'in g else range(len(P))
            if any(not math.isfinite(c)for v in P for c in v):E.append('positions invalides : '+q['name']);continue
            l['t']+=len(I)//3
            for v in P:
                for c in range(3):l['lo'][c]=min(l['lo'][c],v[c]);l['hi'][c]=max(l['hi'][c],v[c])
            for t in range(0,len(I),3):
                x,y,z=P[I[t]],P[I[t+1]],P[I[t+2]];u=[y[c]-x[c]for c in range(3)];w=[z[c]-x[c]for c in range(3)];n_=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]
                if sum(c*c for c in n_)<1e-16:l['deg']+=1
                l['vol']+=sum(x[c]*n_[c]for c in range(3))
    R=[]
    for k,(l,m)in enumerate(zip(L,s['tris'])):
        if not l['t']:E.append(f'LOD{k} absent');continue
        D=(l['hi'][0]-l['lo'][0],l['hi'][2]-l['lo'][2],l['hi'][1]-l['lo'][1]);l['D']=D;R.append(f"LOD{k} {l['t']} tri, {D[0]:.2f} x {D[1]:.2f} x {D[2]:.2f} m, {len(l['m'])} mat")
        if l['t']>m*1.05:E.append(f"LOD{k} : {l['t']} triangles, maximum {m}")
        elif k==0 and l['t']<m*.15:E.append(f"LOD0 : {l['t']} triangles sur {m} possibles, modèle trop grossier")
        elif k==0 and l['t']<m*.35:A.append(f'LOD0 très en dessous du budget ({l["t"]} sur {m}) : ajouter du détail si la silhouette y gagne')
        if len(l['m'])>s.get('mats',1):E.append(f"LOD{k} : {len(l['m'])} matériaux, maximum {s.get('mats',1)}")
        if l['deg']>l['t']*.01:E.append(f"LOD{k} : {l['deg']} triangles sans surface")
        if l['vol']<0 and not s.get('alpha'):A.append(f'LOD{k} : normales peut-être retournées, à regarder')
        for c,d in enumerate(s['dim']):
            if d and'haut'not in s and abs(D[c]-d)>max(d*s.get('tol',.05),.01):E.append(f"LOD{k} : {'longueur X largeur Y hauteur Z'.split()[c*2]} {D[c]:.3f} m, attendu {d}")
        if'haut'in s and abs(l['hi'][1]-s['haut'])>s['haut']*s['tol']:E.append(f"LOD{k} : cime à {l['hi'][1]:.2f} m, attendu {s['haut']}")
        if'taille'in s and not 1.74<l['hi'][1]-l['lo'][1]<2.0:E.append(f"LOD{k} : hauteur {D[2]:.2f} m, attendu 1,78 (1,74 à 2,0 avec casque et semelles)")
        bas=s.get('bas',(-.02,.02))
        if bas and not bas[0]-.001<=l['lo'][1]<=bas[1]+.001:E.append(f"LOD{k} : point bas à {l['lo'][1]:.3f} m, attendu entre {bas[0]} et {bas[1]}")
        for c_,d_ in enumerate(s.get('mod',())):
            if d_ and abs(D[c_]-d_)>.005:E.append(f"LOD{k} : module de {D[c_]:.3f} m en {'XYZ'[c_]}, attendu exactement {d_}")
        if'x0'in s and abs(l['lo'][0]-s['x0'])>.01:E.append(f"LOD{k} : l'origine doit être à l'extrémité (X minimum {l['lo'][0]:.3f})")
        if k and k<3 and L[0]['t']:
            for c in range(3):
                d0=L[0]['D'][c]
                if d0>.2 and abs(D[c]-d0)>max(.05*d0,.03):E.append(f"LOD{k} : silhouette différente du LOD0 en {'XYZ'[c]} ({D[c]:.2f} contre {d0:.2f} m)")
    if'roues'in s and all(x in noms for x in ROUES):
        e,*r=s['roues'];O={x:[monde(noms.index(x))[k][3]for k in range(3)]for x in ROUES}
        for c in'LR':
            v,w=O['wheel_F'+c],O['wheel_R'+c]
            if abs(v[0]-w[0]-e)>.02:E.append(f"empattement {v[0]-w[0]:.3f} m, attendu {e} (roue avant côté +X)")
            if abs(v[0]+w[0])>.02:E.append('essieux à égale distance de l\'origine attendus')
            for q,z in zip((v,w),r):
                if abs(q[1]-z)>.02:E.append(f"centre de roue à {q[1]:.3f} m du sol, attendu {z}")
        if O['wheel_FL'][2]>0:E.append('wheel_FL doit être à gauche (+Y dans Blender)')
    if'entraxe'in s and'Wheel_Front'in noms and'Wheel_Rear'in noms:
        a,c=[monde(noms.index(k))for k in('Wheel_Front','Wheel_Rear')];d=a[0][3]-c[0][3]
        if abs(d-s['entraxe'])>.02:E.append(f"empattement {d:.3f} m, attendu {s['entraxe']} (roue avant côté +X)")
        for k,m in(('Wheel_Front',a),('Wheel_Rear',c)):
            if m[1][3]<.2:E.append(f"origine de {k} : pas au centre de la roue")
    if ROUES[0]in s['pieces']and all(r in noms for r in ROUES):
        q={r:monde(noms.index(r))for r in ROUES}
        if not(q['wheel_FL'][0][3]>q['wheel_RL'][0][3]+1.5 and q['wheel_FL'][2][3]<q['wheel_FR'][2][3]-1):E.append('roues mal placées : avant vers +X, gauche vers +Y dans Blender, origine au centre de chaque roue')
        for r in ROUES:
            if not .2<q[r][1][3]<(.45 if'roues'not in s else max(s['roues'][1:])+.02):E.append(f'{r} : origine pas au centre de la roue (hauteur {q[r][1][3]:.2f} m)')
    if'os'in s:
        if not skin or not J.get('skins'):E.append('squelette absent')
        else:
            v=[noms[j]for j in J['skins'][0]['joints']];mq=[o for o in s['os']if o not in v]
            if mq:E.append('os manquants : '+', '.join(mq))
            if len(J['skins'])>1:A.append('plusieurs squelettes : un seul est attendu')
    if J.get('animations'):A.append('animations présentes : à retirer')
    for g in J.get('images',[]):
        if'bufferView'not in g:E.append('texture non incluse dans le .glb');continue
        v=J['bufferViews'][g['bufferView']];o=v.get('byteOffset',0);t=taille_image(B[o:o+v['byteLength']])
        if not t:E.append('texture ni PNG ni JPEG : '+g.get('name','?'))
        elif max(t)>2048 or t[0]!=t[1]or t[0]&(t[0]-1):E.append(f"texture {g.get('name','?')} : {t[0]}x{t[1]}, attendu carré, puissance de 2, 2048 au plus")
    ut={m for l in L for m in l['m']}
    for m in ut:
        m=J['materials'][m];q=m.get('pbrMetallicRoughness',{})
        if m.get('alphaMode')=='BLEND':E.append(f"matériau {m.get('name')} : transparence mélangée interdite")
        if s.get('alpha')and m.get('alphaMode')!='MASK':E.append(f"matériau {m.get('name')} : découpe (alpha clip) attendue")
        if re.search('vitr|glass',m.get('name','').lower()):continue
        for k,x in(('couleur',q.get('baseColorTexture')),('rugosité/métal',q.get('metallicRoughnessTexture')),('normales',m.get('normalTexture'))):
            if not x:E.append(f"matériau {m.get('name')} : texture de {k} absente")
    return E,A,' | '.join(R)
if __name__=='__main__':
    sys.stdout.reconfigure(encoding='utf-8');a=sys.argv[1:]
    if not a:sys.exit(__doc__)
    if a[0]=='--surfaces':sys.exit(surfaces()>0)
    if a[0]=='--feuillages':sys.exit(feuillages()>0)
    if a[0]=='--tout':l=list(F)
    elif a[0]=='--lot':l=[k for k in F if F[k]['lot']==int(a[1])]
    else:l=[os.path.basename(x).removesuffix('.glb')for x in a]
    ko=0
    for n in l:
        if n not in F:print('INCONNU',n,'; noms attendus :',', '.join(F));ko+=1;continue
        try:E,A,R=controle(n)
        except Exception as e:E,A,R=[f'fichier illisible : {type(e).__name__} {e}'],[],''
        E=list(dict.fromkeys(E));ko+=bool(E);print('REFUSÉ' if E else 'ACCEPTÉ',n,'—',R)
        for e in E:print('   erreur :',e)
        for e in A:print('   à voir :',e)
    print(f'{len(l)-ko} sur {len(l)} acceptés');sys.exit(ko>0)
