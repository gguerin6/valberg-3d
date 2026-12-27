// banc photo des motos : moto posée, vues tournantes
window.BM=(k,V=[['côté g',1.57,2.5,.9,.62],['côté d',-1.57,2.5,.9,.62],['avant',.55,2.3,1.2,.7],['arrière',2.6,2.4,1.2,.7]],pil=1,fov=36)=>{__v.joue('moto',k);S.att=0;S.mn=1;AV(12,.03);const m=S.man,vis=m.visible;m.visible=!!pil;for(const[n,a,d,h,t]of V){VU(a,d,h,t,fov);CL(n)}m.visible=vis};
