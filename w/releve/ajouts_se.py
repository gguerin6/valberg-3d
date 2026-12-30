# Valberg, secteur E : contours et toits. NUM : numéros définitifs des bâtiments neufs N1, N2…
NUM={}
def neufs():return{}
def corrige(T):
    # 2659 : garage décalé de 1,25 m vers l'est (photo c675e0 et vue aérienne)
    import math
    b=T.get('2659')
    if b:
        dx,dz=1.25,.15;r=b['r'];b['r']=[round(v+(dx if i%2==0 else dz),2) for i,v in enumerate(r)] if not isinstance(r[0],(list,tuple)) else [[round(p[0]+dx,2),round(p[1]+dz,2)] for p in r]
        if 'T' in b:
            t=b['T'];c,s=math.cos(t[0]),math.sin(t[0]);t=list(t);t[1]=round(t[1]+dx*c+dz*s,3);t[2]=round(t[2]-dx*s+dz*c,3);b['T']=t
    # 1068 : la terrasse basse mordait d'une demi-case sur le toit au droit de la façade nord : un ressaut de tôle cachait portes et fenêtres
    b=T.get('1068')
    if b and 'T' in b:
        import base64
        t=list(b['T']);nu,nw=int(t[5]),int(t[6]);g=bytearray(base64.b64decode(t[7]))
        if len(g)==nu*nw and nw>1:
            for i in range(nu):
                if g[i]==1:g[i]=g[nu+i]
            t[7]=base64.b64encode(bytes(g)).decode();b['T']=t
        b['pc']=['#a8a297' if c=='#a9a49b' else c for c in b['pc']]
    # 1313 : le local technique bas (toit plat à 1685 m au laser) était compté dans l'immeuble : aile sud plus étroite de 2,5 m, loggias tournées vers la route (photo 971bc4)
    b=T.get('1313')
    if b:
        from ajouts import garde_pans
        r=[tuple(b['r'][i:i+2]) for i in range(0,len(b['r']),2)] if not isinstance(b['r'][0],(list,tuple)) else [tuple(p) for p in b['r']]
        if len(r)==8 and math.hypot(r[6][0]+1310.85,r[6][1]+1375.25)<.3:
            r[5]=(-1310.09,-1380.84);r[6]=(-1312.92,-1376.65);garde_pans(b,r)
