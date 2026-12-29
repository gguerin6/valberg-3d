# Modèles d'Astra (modeles/livraison/*.glb) -> d/modeles.png + d/modeles.json + planches d/voit_*.webp, d/mob_*.webp. À lancer depuis w/ ; les .glb ne sont jamais modifiés.
import json,struct,numpy as np
from PIL import Image
L='../modeles/livraison/';T='../modeles/textures/';S='v8/site/d/'
VOIT=['citadine','suv','break','fourgon'];MOB=['banc','corbeille'];PC={'lights_front':1,'lights_rear':2,'indicator_L':3,'indicator_R':4,'beacon':3}
# lot 11 : véhicules de la station, planche « service » (famille w) ; largeur enneigée du toit
SER={'compacte':.80,'navette':1.02,'tracteur':.6,'chasse_neige':1.05}
def lire(n):
    b=open(L+n+'.glb','rb').read();l=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+l]),b[28+l:]
def acc(j,B,i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];ty={5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1'}[a['componentType']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
    assert not v.get('byteStride') or v['byteStride']==np.dtype(ty).itemsize*n
    return np.frombuffer(B,ty,a['count']*n,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,n)
def tourne(p):return np.c_[-p[:,2],p[:,1],p[:,0]] # avant +X -> +z du jeu, gauche -> +x
O=[];J={}
def morceaux(P,I): # numéro de pièce de chaque sommet (surfaces qui se touchent)
    Q,q=np.unique(np.round(P,4),axis=0,return_inverse=True);q=q.ravel();u=np.arange(len(Q));t=q[I]
    while 1:
        m=u[t].min(1);w=u.copy()
        for c in range(3):np.minimum.at(w,t[:,c],m)
        if (w==u).all():return u[q]
        u=w
# compacte : ailettes du pare-chocs et plaques doublant les montants arrière, qui dépassaient ; retirées ici, le .glb reste intact
def depasse(a,b):
    lx,hx=sorted((abs(a[0]),abs(b[0])));return a[0]*b[0]>0 and (a[2]>1.68 and lx>.5 and hx<.73 and b[1]<.42 or a[2]>-1.78 and b[2]<-1.40 and lx>.58 and hx>.725 and a[1]>.85 and b[1]<1.30)
def neige(P,N,K,voit,rou,LX=.86):
    # épaisseur de neige : fonction de la position seule, pour que les pièces voisines montent ensemble
    st=lambda a,b,x:(lambda t:t*t*(3-2*t))(((x-a)/(b-a)).clip(0,1));w=np.where(K==5,st(.92,.975,N[:,1]),st(.74,.93,N[:,1]))
    if voit:w=w*(P[:,1]>.62)*(K<5.5)*(np.abs(P[:,0])<LX);w=w if not rou else w*0
    r=.10 if voit else .012;Q,inv=np.unique(np.round(P,3),axis=0,return_inverse=True);inv=inv.ravel();m=np.ones(len(Q));np.minimum.at(m,inv,w)
    if not voit:m=np.zeros(len(Q));np.maximum.at(m,inv,w)
    o=np.empty(len(Q))
    for a in range(0,len(Q),500):
        g=np.exp(-((Q[a:a+500,None]-Q[None])**2).sum(2)/(2*(r/2)**2));o[a:a+500]=(g*m).sum(1)/g.sum(1)
    return np.round((o if voit else w)[inv if voit else slice(None)]*255).astype(int)
def range_(nom,PA,R=0,fam=0,LX=.86):
    P,N,U,K,I=[],[],[],[],[];o=0
    for p,n,u,k,i in PA:P.append(p);N.append(n);U.append(u);K.append(np.full(len(p),k));I.append(i+o);o+=len(p)
    P,N,U,K,I=map(np.concatenate,(P,N,U,K,I));R=R and float(np.abs(P).max())*1.0005;q=np.round((P/R+1)*32767.5 if R else (P+4)*8000).astype(int);assert q.min()>=0 and q.max()<65536
    U=np.round(U.clip(0,1)*65535).astype(int);C=np.c_[q,np.round(N*127+128).astype(int),U,K,neige(P,N,K,nom.startswith((*VOIT,*SER,'dameuse')),any(k in nom for k in('_r','_q','_t')),LX)]
    C,inv=np.unique(C,axis=0,return_inverse=True);I=inv.ravel()[I].reshape(-1,3)
    I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])].ravel();assert len(C)<65536
    for c in(0,1,2,6,7):O.extend([(C[:,c]&255).astype('u1'),(C[:,c]>>8).astype('u1')])
    for c in(3,4,5,8,9):O.append(C[:,c].astype('u1'))
    O.extend([(I&255).astype('u1'),(I>>8).astype('u1')]);J[nom]=[len(C),len(I)]+([round(R,5),fam] if R else []);print(nom,len(C),'sommets',len(I)//3,'triangles',P.min(0).round(3),P.max(0).round(3))
for n in VOIT+MOB+list(SER):
    j,B=lire(n);nd=j['nodes'];by={x['name']:x for x in nd};z0=0
    if n in VOIT or n in SER:
        e=[by['wheel_'+k]['translation'] for k in('FL','RL','FR')];z0=(e[0][0]+e[1][0])/2 # origine ramenée au milieu des essieux
        J[n]=dict(e=round((e[0][0]-e[1][0])/2,4),v=round(-e[0][2],4),r=round(e[0][1],4))
        if n in SER:J[n]['s']=1
        if n=='tracteur':J[n].update(v2=round(-e[1][2],4),r2=round(e[1][1],4))
    for lod in range(3):
        dv=(lambda u:u) if n in VOIT or n in SER else (lambda u:np.c_[u[:,0],u[:,1]*2-1])
        cor,rou,tout,arr=[],[],[],[]
        for x in nd:
            if 'children' not in x:continue
            t=np.array(x.get('translation',[0,0,0]));qx,qy,qz,qw=x.get('rotation',[0,0,0,1]);RO=np.array([[1-2*(qy*qy+qz*qz),2*(qx*qy-qz*qw),2*(qx*qz+qy*qw)],[2*(qx*qy+qz*qw),1-2*(qx*qx+qz*qz),2*(qy*qz-qx*qw)],[2*(qx*qz-qy*qw),2*(qy*qz+qx*qw),1-2*(qx*qx+qy*qy)]]);assert not x.get('scale')
            for c in x['children']:
                m=nd[c]
                if not m['name'].endswith(f'LOD{lod}'):continue
                assert not any(m.get(k) for k in('rotation','scale','translation'))
                for p in j['meshes'][m['mesh']]['primitives']:
                    a=p['attributes'];v=acc(j,B,a['POSITION']).astype(float);r=x['name'].startswith('wheel');k=PC.get(x['name'],5 if j['materials'][p['material']]['name']=='vitres' else 6 if r else 0)
                    g=(v,tourne(acc(j,B,a['NORMAL'])),dv(acc(j,B,a['TEXCOORD_0']).astype(float)),k,acc(j,B,p['indices']).astype(int).reshape(-1,3))
                    w=(tourne(v@RO.T+t-[z0,0,0]),tourne(acc(j,B,a['NORMAL'])@RO.T),*g[2:])
                    if n=='compacte' and x['name']=='body':
                        co=morceaux(w[0],w[4]);ko=[c for c in np.unique(co) if depasse(w[0][co==c].min(0),w[0][co==c].max(0))];print('  compacte, retirées',len(ko));ga=~np.isin(co,ko);w=(*w[:4],w[4][ga[w[4][:,0]]])
                    tout.append(w)
                    if r:
                        if x['name']=='wheel_FL':rou.append((tourne(v),*g[1:]))
                        elif x['name']=='wheel_RL' and n=='tracteur':arr.append((tourne(v),*g[1:]))
                    else:cor.append(w)
        LX=SER.get(n,.86)
        if n not in SER or n=='compacte':range_(f'{n}{lod}',tout,LX=LX)
        if rou:range_(f'{n}_c{lod}',cor,LX=LX);range_(f'{n}_r{lod}',rou)
        if arr:range_(f'{n}_q{lod}',arr)
# dameuse : caisse (barrettes des chenilles : repère 9, le shader les fait tourner autour du train) et bandes (matière chenille, famille c)
def barrettes(P,I,k):
    co=morceaux(P,I);d=np.hypot(P[:,2]-P[:,2].clip(-2.09,2.09),P[:,1]-.519);b=[c for c in np.unique(co) if d[co==c].min()>.42 and np.abs(P[co==c][:,0]).min()>.79 and d[co==c].max()<.60 and np.ptp(P[co==c][:,0])>.9]
    print('  barrettes',len(b));return np.where(np.isin(co,b),9,k)
def deroule(P,U): # les U livrés avancent d'autant par facette, longue ou courte : ramenés à la vraie longueur le long de la bande
    k,iv=np.unique(U[:,0].round(4),return_inverse=True);iv=iv.ravel();c=np.array([P[iv==i][:,1:].mean(0) for i in range(len(k))]);l=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))];print('  bande',l[-1].round(2),'m');return np.c_[(l/l[-1])[iv],U[:,1]]
j,B=lire('dameuse');nd=j['nodes']
for lod in range(3):
    cor,ch=[],[]
    for x in nd:
        if 'children' not in x:continue
        assert not x.get('rotation') and not x.get('scale');t=np.array(x.get('translation',[0,0,0]))
        for c in x['children']:
            m=nd[c]
            if not m['name'].endswith(f'LOD{lod}'):continue
            for p in j['meshes'][m['mesh']]['primitives']:
                a=p['attributes'];v=tourne(acc(j,B,a['POSITION']).astype(float)+t);I=acc(j,B,p['indices']).astype(int).reshape(-1,3);ma=j['materials'][p['material']]['name'];k=PC.get(x['name'],5 if ma=='vitres' else 0)
                if ma=='service' and x['name']=='body':k=barrettes(v,I,k)
                (ch if ma=='chenille' else cor).append((v,tourne(acc(j,B,a['NORMAL'])),acc(j,B,a['TEXCOORD_0']).astype(float),k,I))
                if ma=='chenille':ch[-1]=(*ch[-1][:2],deroule(v,ch[-1][2]),*ch[-1][3:])
    range_(f'dameuse_c{lod}',cor,1,14,1.0);range_(f'dameuse_t{lod}',ch,1,15)
# lots suivants : une planche par lot (famille), quantification à l'échelle du modèle ; J : [sommets, indices, demi-étendue, famille, niveaux]
def rot(q):
    qx,qy,qz,qw=q;return np.array([[1-2*(qy*qy+qz*qz),2*(qx*qy-qz*qw),2*(qx*qz+qy*qw)],[2*(qx*qy+qz*qw),1-2*(qx*qx+qz*qz),2*(qy*qz-qx*qw)],[2*(qx*qz-qy*qw),2*(qy*qz+qx*qw),1-2*(qx*qx+qy*qy)]])
CA={}
def piece(n,pc,nom,fam,nl=3,ne=1,te=None,uv=None,teinte=None,sans=None):
    j,B=CA.setdefault(n,None) or CA.__setitem__(n,lire(n)) or CA[n];nd=j['nodes'];x=next(x for x in nd if x['name']==pc)
    for lod in range(nl):
        P,N,U,I,Z=[],[],[],[],[];o=0
        for c in x['children']+(next(q for q in nd if q['name']==teinte)['children'] if teinte else []):
            m=nd[c]
            if m['name'] not in(f'{pc}_LOD{lod}',f'{teinte}_LOD{lod}'):continue
            assert not any(m.get(k) for k in('rotation','scale','translation'))
            for p in j['meshes'][m['mesh']]['primitives']:
                a=p['attributes'];v=tourne(acc(j,B,a['POSITION']).astype(float));P.append(v);N.append(tourne(acc(j,B,a['NORMAL'])));U.append(acc(j,B,a['TEXCOORD_0']).astype(float));I.append(acc(j,B,p['indices']).astype(int).ravel()+o);o+=len(v);Z.append(np.full(len(v),0 if m['name'].startswith(pc) else 7))
        P,N,U,I=map(np.concatenate,(P,N,U,I))
        if sans: # retire des pièces entières (reconnues à leur boîte) sans toucher au .glb
            _,q=np.unique(np.round(P,4),axis=0,return_inverse=True);q=q.ravel();u=np.arange(q.max()+1);T_=I.reshape(-1,3)
            while 1:
                m=u[q[T_]].min(1);w_=u.copy()
                for c in range(3):np.minimum.at(w_,q[T_[:,c]],m)
                if (w_==u).all():break
                u=w_
            co=u[q];ko=[c for c in np.unique(co) if sans(P[co==c].min(0),P[co==c].max(0))];ga=~np.isin(co,ko);print('  pièces retirées',nom,lod,len(ko));T_=T_[ga[T_[:,0]]];av=np.cumsum(ga)-1;I=av[T_].ravel();P,N,U=P[ga],N[ga],U[ga];Z=[np.concatenate(Z)[ga]]
        R=float(np.abs(P).max())*1.0005;UV.setdefault(nom,[]).append((U.min(0).round(4).tolist(),U.max(0).round(4).tolist()))
        if uv:U=(U-[uv[0],uv[1]])/[uv[2]-uv[0],uv[3]-uv[1]]
        assert U.min()>-.002 and U.max()<1.002,(nom,U.min(0),U.max(0))
        K=np.where(P[:,1]>te,7,0) if te else np.concatenate(Z);w=neige(P,N,K,False,False) if ne else np.zeros(len(P),int)
        if ne==2: # rocher : manteau continu, d'après la forme générale
            Q,iv=np.unique(np.round(P,3),axis=0,return_inverse=True);iv=iv.ravel();S_=np.zeros((len(Q),3));np.add.at(S_,iv,N);S_/=np.linalg.norm(S_,axis=1)[:,None]+1e-9;r_=R*.22;g=np.stack([(np.exp(-((Q-q_)**2).sum(1)/(2*r_*r_))[:,None]*S_).sum(0) for q_ in Q]);g/=np.linalg.norm(g,axis=1)[:,None];t=((g[:,1]-.42)/.45).clip(0,1);w=np.round(t*t*(3-2*t)*255).astype(int)[iv]
        C=np.c_[np.round((P/R+1)*32767.5).astype(int),np.round(N*127+128).astype(int).clip(0,255),np.round(U.clip(0,1)*65535).astype(int),K,w];C,inv=np.unique(C,axis=0,return_inverse=True);I=inv.ravel()[I].reshape(-1,3)
        I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])].ravel();assert len(C)<65536
        for c in(0,1,2,6,7):O.extend([(C[:,c]&255).astype('u1'),(C[:,c]>>8).astype('u1')])
        for c in(3,4,5,8,9):O.append(C[:,c].astype('u1'))
        O.extend([(I&255).astype('u1'),(I>>8).astype('u1')]);J[f'{nom}{lod}']=[len(C),len(I),round(R,5),fam];print(nom,lod,len(C),len(I)//3,P.min(0).round(2),P.max(0).round(2))
UV={};MORT=(.75,0,1,1)
for n in['glissiere','glissiere_embout','jalon','balise_piste','filet','matelas_pylone','perche_neige','ventilateur_neige']+[f'rocher_{i}' for i in range(1,6)]:piece(n,n,n.replace('rocher_','rocher'),2,ne=2 if 'rocher' in n else 1,te=-1 if n=='balise_piste' else None)
for n,p,q,ne in[('siege','chair','siege',0),('siege','bar','siege_b',0),('pylone','pied','py_pied',1),('pylone','module','py_mod',0),('pylone','head','py_tete',1),('gare_basse','station','gare_b',1),('gare_haute','station','gare_h',1),('gare_basse','bullwheel','gare_r',0),('gare_basse','hut','gare_c',1)]:piece(n,p,q,3,ne=ne)
for n,p,q in[('skis','ski_L','ski'),('snowboard','snowboard','surf'),('baton','baton','baton'),('luge','luge','luge'),('luge','brake','luge_f'),('vtt','Frame','v_cad'),('vtt','Fork','v_fou'),('vtt','Wheel_Front','v_rav'),('vtt','Wheel_Rear','v_rar'),('vtt','Crank','v_man'),('vtt','Pedal_L','v_ped')]:piece(n,p,q,4,2,0)
# lot 8, mobilier public : les modèles pas encore livrés sont ignorés, urbain.js garde alors ses propres formes
import os
MOB8=[(n,f,t) for n,f,t in[('barriere_bois',6,0),('jardiniere_bois',6,0),('bac_lavande',6,0),('tronc_creuse',6,0),('corbeille_bois',6,0),('panneau_info',6,0),('mat_directionnel',6,0),('table_pique_nique',6,0),('abribus_bois',6,0),('conteneur_grand',7,1),('conteneur_petit',7,1),('colonne_tri',7,1),('poteau_incendie',7,0),('boite_lettres',7,0)] if os.path.exists(L+n+'.glb')]
for n,f,t in MOB8:
    x=next(q for q in lire(n)[0]['nodes'] if q['name']=='teinte') if t else {}
    assert not any(x.get(k) for k in('translation','rotation','scale')),(n,x)
    piece(n,n,n,f,teinte='teinte' if t and n!='conteneur_grand' else None,sans=(lambda a,b:b[1]<.24 and b[2]-a[2]>.5) if n=='barriere_bois' else None) # rondins : le long de la barrière en vrai ; grand conteneur : tambour en acier à la place de la trappe (urbain.js)
piece('epicea_mort','epicea_mort','mort',5,3,0,uv=MORT)
# lot 9, façades et toits (chalet.js, pieces.js) : h bois, k toit et métal ; fenêtre de toit et parabole non posées, rien ne dit où
for n in'volet_barres volet_lames fenetre porte_fenetre porte_entree porte_garage balcon_bois balcon_poteau console_bois tas_bois'.split():piece(n,n,n,8,ne=1 if n in('balcon_bois','balcon_poteau','tas_bois') else 0)
for n in'balcon_fer cheminee_pierre cheminee_enduite conduit_inox arret_neige gouttiere descente lanterne'.split():piece(n,n,n,9,ne=0 if n=='descente' else 1)
# lot 10, ruelles du vieux Beuil (ruelles.js, chalet.js, bords.js) : famille l ; balcon_vieux_g : garde-corps seul, pour les retours
for n in'rampe_bois_fer rampe_poteau muret_pierre marche_pierre arc_pierre chaine_angle porte_ancienne balcon_vieux debord_toit lanterne_potence applique_globe croix_passion'.split():piece(n,n,n,10,ne=1 if n in('rampe_bois_fer','rampe_poteau','muret_pierre','balcon_vieux','croix_passion') else 0)
piece('balcon_vieux','balcon_vieux','balcon_vieux_g',10,sans=lambda a,b:a[2]<.6)
# lot 12, façades (f, 11 : chalet.js, pieces.js) et mobilier (u, 12 : urbain.js) de Valberg
for n in'devanture_alu devanture_bois porte_commerce store_banne store_bras volet_z balcon_lisses balcon_planches poteau_bois jambe_force arcade_pierre'.split():piece(n,n,n,11,ne=1 if n in('store_banne','balcon_lisses','balcon_planches') else 0)
for n in'panneau_rando panneau_toit panneau_poteau panneau_directions panneau_cadre borne_toit totem_bois totem_brun bac_pierre fontaine_auge table_planches banc_rondins banc_rustique corbeille_verte conteneur_textile abri_tri sanitaires cadre_photo ecran_acier'.split():piece(n,n,n,12)
# lot 11, terrasses (vie.js)
for n in'table_terrasse chaise_terrasse parasol'.split():piece(n,n,n,13,ne=1 if n=='parasol' else 0)
print({k:v[0] for k,v in UV.items() if k=='mort'},UV['mort'])
b=np.concatenate(O);W=2048;b=np.pad(b,(0,-len(b)%W)).reshape(-1,W);Image.fromarray(b,'L').save(S+'modeles.png',optimize=True);json.dump(J,open(S+'modeles.json','w'),separators=(',',':'))
# planche du dernier modèle livré : elle contient les précédents ; masque : copie de modeles/textures/voitures_masque.png faite au même moment
# planches prises dans les .glb livrés (celles de textures/ changent quand Astra ajoute un modèle) ; couleur, normales, et (occlusion, rugosité, teinte 1 / métal .5)
import io
def pl(glb,dst,masque=None,y0=0,y1=2048):
    j,B=lire(glb);I={}
    for i in j['images']:
        v=j['bufferViews'][i['bufferView']];o=v.get('byteOffset',0);I[i['name'].split('_')[-1]]=Image.open(io.BytesIO(B[o:o+v['byteLength']])).convert('RGB').crop((0,y0,2048,y1))
    I['couleur'].save(S+dst+'_c.webp',quality=90,method=6);I['normales'].save(S+dst+'_n.webp',quality=92,method=6)
    o=np.array(I['ORM']);b=o[...,2]//2
    if masque:
        from PIL import ImageFilter as F
        m=np.array(Image.open(masque).convert('L').filter(F.MaxFilter(11)).filter(F.MinFilter(11)));b=np.where(m>127,255,0) # joints de portières teintés avec la tôle
        o[...,0]=np.where((o[...,2]>90)&(m<128),255,0) # occlusion des voitures bruitée : le rouge porte le métal
    Image.fromarray(np.dstack([o[...,0],o[...,1],b]).astype('u1')).resize((1024,(y1-y0)//2),Image.BOX).save(S+dst+'_m.webp',quality=90,method=6)
pl(VOIT[-1],'voit','voit_masque.png');pl('compacte','as_w',T+'service_masque.png');pl('corbeille','mob',None,1024,2048)
def plf(glb,dst,al=0,bo=(0,0,2048,2048),re=()):
    j,B=lire(glb)
    for i in j['images']:
        if glb=='dameuse' and not i['name'].startswith('chenille'):continue
        v=j['bufferViews'][i['bufferView']];o=v.get('byteOffset',0);m=Image.open(io.BytesIO(B[o:o+v['byteLength']])).crop(bo);k={'normales':'n','ORM':'m'}.get(i['name'].split('_')[-1],'c')
        if k=='c':
            for y0,y1,cible in re: # bande de bois ramenée à la couleur lue sur les photos
                a=np.array(m.convert('RGB')).astype(float);z=a[y0:y1,:1530];z*=np.array(cible)/z.reshape(-1,3).mean(0);m=Image.fromarray(a.clip(0,255).round().astype('u1'))
            m.convert('RGBA' if al else 'RGB').save(S+dst+'_c.webp',quality=90,method=6)
        else:
            m=m.convert('RGB')
            if k=='m':a=np.array(m);a[...,2]//=2;m=Image.fromarray(a)
            m.resize((m.width//2,m.height//2),Image.BOX).save(S+dst+f'_{k}.webp',quality=92,method=6)
plf('filet','as_s',1);plf('siege','as_r');plf('vtt','as_g');plf('epicea_mort','as_a',1,tuple(int(v*2048) for v in MORT))
plf(next(n for n,f,t in MOB8 if f==6),'as_b',re=[(1709,2048,(156,109,72))]);plf(next(n for n,f,t in MOB8 if f==7),'as_e')
plf('table_terrasse','as_t',bo=(0,0,1024,1024));plf('dameuse','as_c',bo=(0,0,1024,1024));plf('store_banne','as_f');plf('panneau_rando','as_u',re=[(1792,2048,(166,108,62))]);plf('rampe_bois_fer','as_l');plf('volet_barres','as_h');plf('balcon_fer','as_k')
for f in sorted(os.listdir(S)):
    if f.startswith(('modeles','voit_','mob_','as_')):print(f,os.path.getsize(S+f)//1000,'Ko')
