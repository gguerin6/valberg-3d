# lumière moins dure, verts d'été plus justes, prairie et pierriers détaillés à moyenne distance, silhouettes d'arbres non coupées
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/gfx.js';s=open(p,encoding='utf8').read()
# image finale : ombres débouchées de jour, contraste final adouci
R("c+=texture2D(b,v).rgb*.16;c=film(c*ex);","c+=texture2D(b,v).rgb*.16;c*=ex;{float L=dot(c,vec3(.2126,.7152,.0722));c*=1.06+.30*(1.-nt)*exp(-L*9.);vec3 f1=film(c);float L2=dot(c,vec3(.2126,.7152,.0722)),fl=film(vec3(L2)).r;c=mix(f1,min(c*fl/max(L2,1e-4),1.),.22);}")
R("c=mix(c,c*c*(3.-2.*c),.22)","c=mix(c,c*c*(3.-2.*c),mix(.20,.22,nt))")
# prairie
R("vec3 a=ph*vec3(1.17,1.19,.73);","mi*=smoothstep(.30,.52,texture2D(no,p/9.7).r*.45+texture2D(no,p/2.3).g*.35+.5*mi);vec3 a=ph*vec3(1.10,1.14,.80);")
R("a*=.86+.28*k2.b;\n","""a*=.86+.28*k2.b;
 {vec2 pa=mat2(.80,.60,-.60,.80)*p,pb=mat2(.36,.93,-.93,.36)*p;vec3 t1=texture2D(no,pa/11.3).rgb,t2=texture2D(no,pb/37.).rgb,t3=texture2D(no,pa/83.).rgb,t4=texture2D(no,pb/211.).rgb;float md=smoothstep(8.,40.,dd)*gr,lo=1.-smoothstep(240.,900.,dd);
  // touffes : creux sombres et têtes claires, à deux tailles
  a*=1.+md*((t1.g-.5)*.75+(t2.r-.5)*.70*lo+(k2.g-.5)*.22);
  // herbe rase et sèche sur les bombés, plus verte et plus haute dans les plis
  float se=smoothstep(.40,.66,mix(.5,t3.r,.35+.65*lo)*.45+t4.g*.40+mix(.5,t2.b,lo)*.15);a=mix(a*vec3(.95,1.,.84),a*vec3(1.16,1.05,.90),mix(.5,se,gr));
  // genévriers et myrtilles : taches basses, sombres, en groupes
  float bu=smoothstep(.61,.70,t2.g*.45+t1.r*.20+t3.b*.30+t4.r*.17)*gr*smoothstep(6.,26.,dd);a=mix(a,vec3(.030,.043,.020)*(.7+.8*t1.b),bu*.60*(.25+.75*lo));}
""")
R("go*=1.-.22*smoothstep(.56,.66,k1.r*.5+k2.g*.5);a=mix(a,go,mi);","go*=1.-.22*smoothstep(.56,.66,k1.r*.5+k2.g*.5);{vec3 s1=texture2D(no,p.yx/7.7).rgb,s2=texture2D(no,mat2(.6,.8,-.8,.6)*p/27.).rgb;go*=.55+.55*s1.g+.38*s2.r;go=mix(go,go*vec3(1.10,1.,.86),s2.b);mi*=1.-.75*smoothstep(.54,.68,s2.g*.6+s1.r*.4);}a=mix(a,go,mi);")
# sentes des troupeaux sur les pentes, herbe plus claire à contre-jour et en vue rasante
R("c=solEte(c,vP.xz,dd,no);","""c=solEte(c,vP.xz,dd,no);{float gv=smoothstep(.0,.05,c.g*1.05-c.r*.72-c.b*.4),ss=1.-gN.y,pt=smoothstep(.035,.09,ss)*(1.-smoothstep(.20,.34,ss));if(pt*gv>.01){float yy=vP.y/1.35+n2.r*3.2+fn*.9,w=fwidth(yy),li=smoothstep(.62,.95,abs(fract(yy)-.5)*2.)*(1.-smoothstep(.25,.8,w));c*=1.-.30*li*pt*gv*smoothstep(.35,.6,n1.g*.6+n2.b*.5);}
   vec3 Vg=normalize(cameraPosition-vP);c*=1.+gv*(.22*pow(1.-max(dot(Vg,gN),0.),3.)+.20*pow(max(dot(-Vg.xz,normalize(sunD.xz+1e-5)),0.),3.)*(1.-Vg.y));}""")
R("+h2.yx*.55*(1.-smoothstep(60.,420.,dd))+c*.25-gE","+h2.yx*.75*(1.-smoothstep(90.,700.,dd))+(texture2D(sn,vP.xz/23.).rg-.5)*.38+c*.25-gE")
# mélèzes d'été : vert tendre, plus clair que les épicéas ; de près et de loin
R("(sai<.5?vec3(.047,.064,.022)","(sai<.5?vec3(.058,.074,.025)")
R("mix(vec3(.010,.020,.006),sai>.5&&sai<1.5?vec3(.230,.135,.026):vec3(.080,.108,.036),smoothstep(0.,.34,l))","mix(vec3(.013,.023,.007),sai>.5&&sai<1.5?vec3(.230,.135,.026):vec3(.100,.126,.042),smoothstep(0.,.34,l))")
open(p,'w',encoding='utf8').write(s)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("hl.color.set(v?'#cbd8ea':'#9db8e6');hl.groundColor.set(v?'#8a8a58':'#c2c6cf');hl.intensity=v?1.7:.95;","hl.color.set(v?'#c4d6f0':'#9db8e6');hl.groundColor.set(v?'#8b8b66':'#c2c6cf');hl.intensity=v?1.80:1.0;")
open(p,'w',encoding='utf8').write(s)
