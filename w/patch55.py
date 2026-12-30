# Valberg : cours, parkings et allées goudronnés, lus sur la photo aérienne (releve/cours.py : transparence de photo0.webp, 1 rien, .5 goudron).
def rem(p,L):
    s=open(p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,a[:60],s.count(a));s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='').write(s)
rem('v8/gfx.js',[
 ("if(ete>.5){vec3 c=gPh;for(int i=0;i<3;i++){vec2 q=(vP.xz-uV[i].xy)/uV[i].zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){q.y=1.-q.y;c=i==0?texture2D(v0,q).rgb:i==1?texture2D(v1,q).rgb:texture2D(v2,q).rgb;","if(ete>.5){vec3 c=gPh;float cour=0.;for(int i=0;i<3;i++){vec2 q=(vP.xz-uV[i].xy)/uV[i].zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){q.y=1.-q.y;if(i==0){vec4 q0=texture2D(v0,q);c=q0.rgb;cour=(1.-q0.a)*2.;}else c=i==1?texture2D(v1,q).rgb:texture2D(v2,q).rgb;"),
 ("dalles(c,vP.xz,dd,n2);gE=vec2(0.);","""if(cour>.2){vec2 p=vP.xz;float e0=texture2D(no,p/1.3).g,e1=texture2D(no,p/.27).r,b0=cour+(e0-.5)*.22+(e1-.5)*.08,k=smoothstep(.47,.53,b0)*(1.-smoothstep(.13,.26,1.-gN.y));
    vec3 g0=texture2D(no,p/6.3).rgb,g1=texture2D(no,p.yx/37.).rgb,g2=texture2D(no,p/.17).rgb,g3=texture2D(no,p.yx/.061).rgb;float pr=1.-smoothstep(5.,30.,dd);
    vec3 as=mix(vec3(.140,.138,.134),vec3(.196,.191,.182),clamp(g1.g*.8+g0.r*.4-.12,0.,1.))*(1.+pr*((g2.g-.5)*.34+(g3.r-.5)*.30))*(.90+.20*g0.b);
    as*=1.-.10*smoothstep(.56,.76,g0.g*.6+g1.r*.4);
    vec3 fr=vec3(.205,.194,.172)*(.75+.5*e1);c=mix(c,fr,smoothstep(.33,.45,b0)*.55*(1.-k));c=mix(c,as,k);}
   dalles(c,vP.xz,dd,n2);gE=vec2(0.);"""),
])
