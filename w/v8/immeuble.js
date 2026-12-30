// Place des Combattants en AFN, Beuil : murs et menuiseries propres aux trois maisons 310, 2389 et 2437.
// Tout est dessiné ici d'après ce qui se voit sur les vues de rue (2024, regard seulement) : aucune image n'en est reprise.
// Un mur est une « peau » percée de ses ouvertures : couleur peinte en mètres dans une planche commune, grain donné par des tuiles.
import*as T from'three';import{sun,SKY,ETE}from'./gfx.js';import{Tas}from'./tas.js';import{SE,SOLFN}from'./solete.js';import{TP,appareils,APPA}from'./matieres.js';import{COT}from'./va_s_d.js';
export const COTES={ug_ecole:[],ug_cour:[],ug_abri:[],ug_672:[],ug_2000:[],ug_770:[],ug_2190:[],ug_1302:[],ug_1236:[],ug_1999:[],ug_1328:[],uc_rangee:[],uc_cheminees:[],uc_grange:[],uh_560:[],uh_2121:[],uh_539:[],uh_1933:[],uh_687:[],uh_685:[],uh_704:[],uh_724:[],uh_2661:[],ub_767:[],ub_683:[],ub_561:[],ub_674:[],ub_713:[],ub_1689:[],ub_1962:[],ub_1952:[],ub_680:[],ua_2214:[],ua_731:[],ua_1047:[],ua_1645:[],ud_sapet:[],ud_tour:[],ud_abri:[],ud_rond:[],ud_rondins:[],ud_arches:[],ud_balustres:[],ud_terrasse:[],ud_balcon:[],ud_cabane:[],ud_hotel:[],ud_enseigne:[],uf_2061:[],uf_2064:[],uf_2015:[],uf_1321:[],uf_1156:[],uf_1271:[],uf_986:[],uf_2205:[],uf_2200:[],uf_1301:[],uf_2027:[],uf_1199:[],uf_1313:[],uf_2660:[],ue_2068:[],ue_1268:[],ue_1267:[],ue_1278:[],ue_1285:[],ue_2013:[],ue_1053:[],ue_2009:[],ue_2020:[],ue_ter:[],yb_melezes:[],yb_esf:[],yb_bouquet:[],yb_brun:[],yb_734:[],yb_garage:[],yc_haut:[],yc_bas:[],yc_tour:[],yc_abri:[],yd_beton:[],yd_remise:[],yd_caisse:[],yd_soleil:[],ya_2226:[],ya_2014:[],ya_2059:[],ya_1655:[],ya_2063:[],ya_1647:[],ya_1049:[],ya_2214:[],ya_2208:[],xa_casino:[],xe_766:[],xe_2115:[],xb_556:[],xb_veranda:[],xb_bardeaux:[],xb_terrasse:[],xc_lames:[],xc_escalier:[],xc_creme:[],xd_jaune:[],afn:[1,3],voisine:[1,3],pomme:[0,1,3],orange:[1,2],tour:[0],ginette:[0],mairie:[1],ginouest:[0,2],ginest:[0,2],escapade:[0,1,3],grise:[1,2],
 e818:[1,2,6],e818g:[2],e818a:[1,2],e317:[1,2],e317o:[2,3],e1398:[2],
 f2306:[0,1],f2305:[0,3],f2303:[0,1,2,3],f1397:[0,1,2,3],f822:[0,3],f321:[0,1],
 g_creme:[0,1,2,3,4,5],g_cabanon:[1,2,3],g_resto:[0,1,2,3],g_rouge:[0,1],
 c305:[0,3],ctour:[0,1],c811:[0],c2380:[0,2],c2379:[1],c2394:[0,1,3],c784:[0],c2367:[1],c2365:[0],c787:[0,2,5],
 n2424:[1,2,4],n1403:[1,2,3,5],n315:[8],n2409:[2,3],n2406:[4],n1404:[1,2,4,6],n2403:[1,2],n824:[3],n2418:[3,4],n325:[0],n318:[2,3],n323:[2],
 kmerc:[1,4],kcoin:[1,2],kgarage:[9],koffice:[3,4],kterrasse:[7],kpost:[3],kpierre:[2,3],kroute:[0,1],kbleue:[0,1,2],
 ze_placette:[0],ze_bordeaux:[1],ze_demilune:[2],ze_troisbaies:[2],ze_perron:[2],ze_volutes:[2],ze_soleiaire:[2],ze_vert:[2],ze_pignon:[0,1],ze_grise:[2,3],ze_conduit:[1],ze_arc:[0],ze_moellons:[2],
 zj_fresque:[0,1],zj_aile:[],zj_blanche:[0],zj_rugueuse:[0],zj_quoins:[2],zj_ocre:[0,3],zk_2400:[3,4],zk_316:[2],zk_816:[4],zk_2402:[1,2],zk_793:[0,1,3],zk_791:[0],zk_790:[0,1],zk_2312:[0],
 zc_788:[0,1,2,3],zc_pignon:[2],zc_blanche:[4,6],zc_brune:[1,2],
 vb_568:[1,2],vb_1934:[1,2],vb_1935:[0,1],vb_538:[0,3],vb_545:[],vb_1653:[],vb_698:[1,2],vb_696:[2],vb_729:[2],vb_1646:[4],vb_1042:[0,1],vb_1670:[],
 vd_valbergane:[],va_hotel:[],va_clos:[],va_2212:[],
 vc_menthe:[0,1],vc_bois:[1,2,3,4,5],vc_rouge:[0,1,3],vc_ubagon:[1,2],vc_sapin:[0,1,2],vc_balcons:[3,4,5],vc_gentianes:[0],
 vf_gite:[],vf_gites3:[],vf_brun:[1],vf_arches:[3],vf_garage:[],vf_miel:[3],vf_garages:[2],vf_villa:[7],vf_cubes:[],
 ve_porche:[],ve_galeries:[],ve_blanc:[],ve_balcons:[],ve_piliers:[],ve_garage:[],ve_sapins:[],ve_rustique:[],ve_miel:[],
 vj_residence:[],vj_annexe:[],vj_annexe2:[],vj_schuss:[],vj_vitrines:[],vj_pente:[],vj_parking:[],vj_miel:[],vj_blanc:[],vj_rouge:[],vj_noir:[],
 vl_chalet7:[1,4,5],vl_auvent:[2,3],vl_sombre:[3],vl_miel:[1,2],vl_porche:[3],vl_noir:[2,3],vl_chantier:[3],vl_bleu:[3],vl_garages:[1],vl_verre:[1],vl_plate:[],
 vp_lagas:[],vp_mono:[],vp_veranda:[],vp_grange:[],vp_turquoise:[],vp_miel:[],vp_ferme_a:[],vp_ferme_b:[],vp_1211:[],vp_pentu:[],vp_rouge_a:[],vp_rouge_b:[],vp_1169:[],vp_955:[],vp_1309:[],vp_2174:[],vp_962:[],
 vi_chapelle:[],vi_garage:[],vi_carport:[],vi_rampe:[],vi_residence:[],vi_mur:[],vi_neuf:[],
 vn_arcades:[],vn_grand:[],vn_ocre:[],vn_jaune:[],vn_boxes:[],vn_dalles:[],vn_terrasse:[],vn_brun:[],vn_prune:[],vn_loges:[],vn_pierres:[],vn_auvent:[],vn_tole:[],vn_vitrages:[],vn_beton:[],vn_cadre:[],vn_miel:[],
 vo_979:[0,1,2,3],vo_2580:[0,1],vo_1215:[1],vo_2184:[1],vo_2185:[1],
 vq_escalier:[],vq_blanc:[],vq_abri:[],vq_lagopede:[],vq_garages:[],vq_remise:[],vq_caserne:[],vq_eau:[],vq_blanc2:[],vq_planche:[],vq_tole:[],vq_poste:[],
 vk_blanche:[],vk_pente:[],vk_coursive:[],vk_rondins:[],vk_etages:[],vk_mosaique:[],vk_azur:[],vk_terrasse:[],vk_miel:[],vk_porche:[],vk_loggia:[],vk_sombre:[],vk_petit:[],vk_bas:[],vk_paliers:[],vk_tour:[],
 vh_verts:[],vh_station:[],vh_balcons:[],vh_lien:[],vh_galerie:[],vh_utile:[],vh_brun:[],vh_sapet:[],vh_sporting:[],vh_suisse:[],
 vm_coeurs:[],vm_lisses:[],vm_grilles:[],vm_orange:[],vm_loggia:[],vm_arcades:[],vm_skis:[],vm_refends:[],vm_passerelle:[],vm_balustres:[],vm_quatre:[],vm_miel:[],vm_brun:[],vm_brun2:[],vm_verre:[],vm_petit:[],vm_palis:[],vm_madriers:[],vm_mur:[],vm_poteaux:[],vm_barre:[],vm_coursives:[],vm_rouge:[],
 vt_genhome:[],vt_galeries:[],vt_panneaux:[],vt_schiste:[],vt_passerelle:[],vt_fit:[],vt_refuge:[],vt_bains:[],
 vw_salle:[],vw_piscine:[],vw_rond:[],vw_passage:[],vw_annexe:[],vw_pelouse:[],
 vu_arc:[],vu_atelier:[],vu_azur:[],vu_coursive:[],vu_etages:[],vu_terrasses:[],vu_soubassement:[],vu_gypaete:[],
 vr_tour:[],vr_barre:[],vr_angle:[],vr_residence:[],
 vs_long:[],vs_poteaux:[],vs_authentique:[],vs_chapelle:[],vs_neige:[],vs_precision:[],vs_sport:[],
 vx_pied:[],vx_lien:[],vx_voiles:[],vx_lauze:[],vx_valbergan:[],
 vz_neuve:[],wc_ruche:[],wa_bois:[],wa_terrasse:[],wa_cadre:[],wa_abri:[],wa_poste:[],wb_brun:[],wb_miel:[],wb_garage:[],wb_grad20:[],wb_grad29:[],wb_2006:[],wb_574:[],vz_parking:[],
 vy_long:[],vy_chalet:[],vy_dore:[],vy_eden:[],vy_loges:[],vy_creme:[],vy_brun:[],
 vv_oculus:[],vv_socle:[],vv_terrasse:[],vv_moellons:[],vv_hotel:[],vv_aiglon:[],vv_filants:[],vv_garages:[],vv_gradins:[],vv_pans:[],vv_clins:[],vv_rondins:[],vv_garage:[],vv_pavillon:[],vv_claustra:[],
 zi_2276:[0,3],zi_2293:[0,3],
 zb_313:[1,2,3],zb_312:[1],zb_2393:[3],zb_2275:[3],zb_2429:[0,2,3],zb_2436:[1,2],zb_1393:[],
 zg_creme:[4],zg_brise:[2],zg_galeries:[2],zg_parapet:[4,5],zg_recoin:[2],zg_loge:[3,4],zg_planches:[2],zg_vitree:[2],zg_cabane:[2,3],
 zd_2390:[0,1,2],zd_2391:[2,3],zd_324:[0,1],zd_327:[4],zd_2434:[1,2,3],zd_2433:[0,2,3],zd_819:[0,1,2,3],zd_2648:[2,3],zd_270:[1,2],
 za_madrier:[],za_loggia:[],za_chalet:[],za_blanche:[0,1],za_grange:[1,2],za_escalier:[0,1,2],za_pompiers:[3],za_garages:[3,4],za_residence:[2,4],za_creme:[0,3],za_pignon:[1,2,3],za_parpaing:[1]},RET=.18;Object.assign(COTES,COT); // côtés habillés : le mur du chalet y recule de RET, la peau prend sa place
const CREPI=0,CIMENT=1,BOIS=2,METAL=3,PIERRE=4,PEAU=5,MOEL=6,GL=8,lin=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]},sc=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
let gr=1;const rn=()=>(gr=gr*16807%2147483647)/2147483647,graine=n=>{gr=n*7919+13};
const A={P:new Tas(Float32Array),N:new Tas(Int8Array),D:new Tas(Int8Array),C:new Tas(Uint8Array),U:new Tas(Float32Array),V:new Tas(Float32Array),L:new Tas(Uint8Array)},REG=[];let n0=0;
const oc=v=>Math.min(255,Math.round(Math.sqrt(Math.max(0,v))*255));
// quadrilatère a b c d, matière l, couleur k ; uv en mètres (v suit le fil du bois), at : place dans la planche
export const QUI={mb:''};
// murs de moellons des modules de Beuil : [appareil, finesse, clarté] par maison, lus sur les photos ; l'appareil couvre tout le mur, posé en mètres d'un pan à l'autre
const APM={f1397:[4,.9,.55],n1404:[4,.95,.55]},MO=new Set();
const Q=(a,b,c,d,l,k,uv,at,k2,nn)=>{if(l===MOEL&&!uv&&!outil.ete){MO.add(QUI.mb);const x=b[0]-a[0],z=b[2]-a[2],h=Math.hypot(x,z);if(h>1e-3){const m=APM[QUI.mb]??[0,1.05,.55];uv=[a,b,c,d].map(p=>[((p[0]-2944)*x+(p[2]+1408)*z)/h*m[1],(p[1]-1400)*m[1]]);l=10+m[0];k=sc(k,m[2])}}if(!outil.ete&&!brute){if(l===PIERRE&&!uv&&!at&&!k2&&!nn){if(taille(a,b,c,d,k))return}else if(AN.length||RU)rompt()}if(!isFinite(a[0]+a[1]+a[2]+b[0]+b[1]+b[2]+c[0]+c[1]+c[2]+d[0]+d[1]+d[2])){if(window.__verif)(window.__nan??={})[QUI.mb]=[(window.__nan[QUI.mb]?.[0]??0)+1,new Error().stack.split('\n').slice(2,6).join(' ')];return}if(outil.ete){outil.ete.push([a,b,c,d,k]);return}const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],X=d[0]-a[0],Y=d[1]-a[1],Z=d[2]-a[2],lx=Math.hypot(x,y,z)||1e-6,ly=Math.hypot(X,Y,Z)||1e-6;let i=y*(c[2]-a[2])-z*(c[1]-a[1]),j=z*(c[0]-a[0])-x*(c[2]-a[2]),e=x*(c[1]-a[1])-y*(c[0]-a[0]);const m=Math.hypot(i,j,e)||1;i/=m;j/=m;e/=m;
 let t=[x/lx,y/lx,z/lx];if(!uv){const o=l===BOIS?rn()*9:0;if(l===BOIS&&lx>ly){uv=[[o,o],[o,o+lx],[o+ly,o+lx],[o+ly,o]];t=[X/ly,Y/ly,Z/ly]}else{const h=Math.abs(y)<.5*lx&&Math.abs(Y)>.5*ly,p=h?a[0]*t[0]+a[2]*t[2]:(a[0]*x+a[2]*z)/lx+o,q=h?a[1]:o+(a[0]*X+a[2]*Z)/ly;uv=[[p,q],[p+lx,q],[p+lx,q+ly],[p,q+ly]]}}
 at??=[[0,0],[0,0],[0,0],[0,0]];k2??=k;const p=[a,b,c,d];for(const s of c===d?[0,1,2]:[0,1,2,0,2,3]){const g=k2[0].length?k2[s]:s<2?k:k2;A.P.p3(...p[s]);if(nn)A.N.p3(...nn[s].map(v=>Math.round(v*127)));else A.N.p3(Math.round(i*127),Math.round(j*127),Math.round(e*127));A.D.p3(Math.round(t[0]*127),Math.round(t[1]*127),Math.round(t[2]*127));A.C.p3(oc(g[0]),oc(g[1]),oc(g[2]));A.U.p2(...uv[s]);A.V.p2(...at[s]);A.L.p1(l);n0++}};
// --- moellons : les maisons taillent leurs pierres une à une (un anneau de biseaux, puis la face) ; ici chaque mur est remis à plat, à fleur de joint, et son appareil (tailles mêlées, joints, relief) vient des tuiles de matieres.js ---
// arcs, piédroits et gros blocs gardent leur volume
let AN=[],FS=null,CA=null,RU=null,brute=0;const RUNS=[],VOL=[[0,0],[0,0],[0,0],[0,0]],meme=(p,q)=>p[0]===q[0]&&p[1]===q[1]&&p[2]===q[2];
const rend=t=>{brute++;for(const q of t)Q(q[0],q[1],q[2],q[3],PIERRE,q[4],null,VOL);brute--},
 // un anneau que ne suit aucune face n'est pas une pierre (rocher, pilier) : rendu tel quel
 juge=()=>{if(CA&&!CA.f){RU.l.pop();rend(CA.q)}if(CA)CA.q=null;CA=FS=null},rompt=()=>{juge();if(AN.length){const t=AN;AN=[];rend(t)}RU=null};
const taille=(a,b,c,d,k)=>{if(!isFinite(a[0]+a[1]+a[2]+c[0]+c[1]+c[2]))return false;
 if(FS){let n=0,o=null,x=0;for(const p of[a,b,c,d])if(FS.some(q=>meme(p,q)))n++;else if(o&&!meme(o,p))x=1;else o=p;if(n>1&&!x&&(!o||!FS.c||meme(o,FS.c))){if(o)FS.c=o;CA.f=1;return true}juge()}
 if(AN.length&&!meme(a,AN.at(-1)[1])){const t=AN;AN=[];rend(t)}AN.push([a,b,c,d,k]);
 if(AN.length>2&&meme(b,AN[0][0])){if(!RU||RU.mb!==QUI.mb)RUNS.push(RU={mb:QUI.mb,l:[]});CA={p:AN.map(q=>q[0]),g:AN.map(q=>q[3]),k:sc(AN[0][4],1.24),q:AN};RU.l.push(CA);FS=CA.g.slice();AN=[]}return true};
// appareil de chaque mur : 0 noyés au nu, 1 polygones serrés, 2 équarris, 3 larges joints de ciment, 4 moellons bruts arrondis ; [appareil, finesse (2 : pierres deux fois plus petites), clarté] ; lus sur les photos
const APP={vv_moellons:[4,1.05,1],ve_galeries:[4,.85,.95],vq_eau:[0,1,.52],vt_schiste:[0,1,.62],vu_soubassement:[0,1.1,.7],vh_lien:[2,1.4,.85],vh_galerie:[2,1.6,1.4],vh_utile:[2,1.6,1.4],vs_long:[2,1,.75],vs_chapelle:[2,1,.75],vs_neige:[2,1,.75],vs_sport:[2,1,.75],
 vt_passerelle:[0,.95,1.05],ud_terrasse:[2,1.15,.95],vl_miel:[0,.9,1],ve_sapins:[1,1.5,.8],ve_piliers:[4,1.05,1.05],wa_terrasse:[0,1.05,1.1],wc_talus:[1,.72,.8],
 // Beuil : une même maison peut porter plusieurs murs, départagés par la taille ou la teinte relevées
 g_creme:c=>c.s>.11?[2,.8,1]:[0,.9,1],grise:c=>c.k[0]/c.k[2]<1.5?[2,.9,1]:[4,1.1,1],g_resto:c=>c.k[0]/c.k[2]<1.15?[2,.75,.85]:[4,.9,1.05],kpierre:c=>c.s>.2?[2,.7,1]:[0,.9,1],zc_788:[3,1.15,1.05],f2305:[2,.85,.95],f2306:[0,.95,1],zc_pignon:[0,1,.75],
 c2367:[0,.8,1],c2365:[0,1.1,1],c305:[0,1,1],e317:[0,.9,1.2],za_escalier:[3,.9,.95],kgarage:[0,1,.8],koffice:[0,.95,1],kcoin:[2,.95,1]};
// ailleurs : petites pierres en rangs, très grosses en polygones, sinon tirage par maison (moellons bruts pour la moitié, puis noyés, puis équarris) à la taille relevée
const appareil=c=>{const q=APP[c.mb];if(q)return q.call?q(c):q;if(c.s<.055)return[2,1,1];if(c.s>.3)return[1,Math.max(.5,Math.sqrt(.16/c.s)),1];let h=7;for(const q of c.mb||'')h=Math.imul(h^q.charCodeAt(0),2654435761);h=(h>>>0)/2**32;const e=Math.sqrt(.08/c.s),b=(a,z)=>Math.max(a,Math.min(z,e));return h<.5?[4,b(.75,1.1),1]:h<.82?[0,b(.78,1.1),1]:[2,b(.65,1),1]};
const pose3=(P,uv,N,t,k,l)=>{for(let i=1;i<P.length-1;i++)for(const j of[0,i,i+1]){A.P.p3(...P[j]);A.N.p3(Math.round(N[0]*127),Math.round(N[1]*127),Math.round(N[2]*127));A.D.p3(Math.round(t[0]*127),Math.round(t[1]*127),Math.round(t[2]*127));A.C.p3(oc(k[0]),oc(k[1]),oc(k[2]));A.U.p2(...uv[j]);A.V.p2(0,0);A.L.p1(l);n0++}};
const murs=()=>{rompt();const S=[],CL=new Map(),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},moy=l=>[0,1,2].map(i=>l.reduce((s,p)=>s+p[i],0)/l.length);
 for(const r of RUNS){for(const o of r.l){const n=o.p.length;let N=[0,0,0];
   // l'aire de Newell se calcule près de l'origine, sinon les kilomètres mangent les centimètres
   const c=moy(o.p);for(let i=0;i<n;i++){const a=o.p[i],b=o.p[(i+1)%n],e=cr([a[0]-c[0],a[1]-c[1],a[2]-c[2]],[b[0]-c[0],b[1]-c[1],b[2]-c[2]]);N=[N[0]+e[0],N[1]+e[1],N[2]+e[2]]}o.s=Math.hypot(...N)/2;o.N=un(N);o.c=c;const g=moy(o.g);let e=dot([g[0]-c[0],g[1]-c[1],g[2]-c[2]],o.N);if(e<0){e=-e;o.N=o.N.map(v=>-v);o.p.reverse();o.g.reverse()}o.e=e;o.h=[o.k[0]/o.k[1],o.k[2]/o.k[1]].map(v=>Math.round(v*60)).join()}
  // deux murs de teintes différentes à la suite : séparés là où aucune teinte n'est commune
  const fin=new Map();r.l.forEach((o,i)=>fin.set(o.h,i));let a=0,m=0;r.l.forEach((o,i)=>{m=Math.max(m,fin.get(o.h));if(i===m){S.push({mb:r.mb,l:r.l.slice(a,i+1)});a=i+1}})}
 const T_=new Map();for(const s of S){let L=T_.get(s.mb);L||T_.set(s.mb,L=[]);const H=new Set(s.l.map(o=>o.h));let c=L.find(c=>[...H].some(h=>c.H.has(h)));if(!c)L.push(c={H:new Set(),n:0,k:[0,0,0],s:0,mb:s.mb,e:[]});H.forEach(h=>c.H.add(h));for(const o of s.l){c.n++;c.s+=o.s;c.k=c.k.map((v,i)=>v+o.k[i]);c.e.push(o.e)}s.c=c}
 for(const L of T_.values())for(const c of L){c.k=sc(c.k,1/c.n);c.s/=c.n;c.e.sort((a,b)=>a-b);c.m=c.e[c.n>>1]}
 const dbg=window.__verif?window.__pierres=[]:null;
 for(const s of S){const c=s.c,gros=c.s>.30&&c.n<16||c.s>1.3,vol=[],L=[];if(c.s<.055&&MO.has(s.mb))continue;
  const sail=o=>o.p.length===4&&o.e>c.m*1.55&&c.n>12,biais=o=>o.p.some((p,i)=>{const q=o.p[(i+1)%4],h=Math.hypot(q[0]-p[0],q[2]-p[2]),v=Math.abs(q[1]-p[1]);return Math.min(h,v)>.3*Math.hypot(h,v)}),arcs=s.l[0].c[0]>0?s.l.filter(o=>sail(o)&&biais(o)):null;
  for(const o of s.l)(gros||sail(o)&&(!arcs||arcs.some(q=>Math.hypot(q.c[0]-o.c[0],q.c[1]-o.c[1],q.c[2]-o.c[2])<.42))||Math.abs(o.N[1])>.6?vol:L).push(o);
  brute++;for(const o of vol){const n=o.p.length;for(let i=0;i<n;i++){const j=(i+1)%n;Q(o.p[i],o.p[j],o.g[j],o.g[i],PIERRE,sc(o.k,.82))}for(let i=1;i<n-1;i+=2)Q(o.g[0],o.g[i],o.g[i+1],o.g[Math.min(i+2,n-1)],PIERRE,o.k)}brute--;
  if(!L.length)continue;const lu=c.k[0]*.3+c.k[1]*.59+c.k[2]*.11,[ap,ec,cl]=appareil(c),K=sc(c.k,L[0].c[0]<0?cl*.8:cl*.75);
  if(dbg){const q=moy(L.map(o=>o.c));dbg.push([s.mb,...q.map(v=>Math.round(v)),L.length,vol.length,+c.s.toFixed(3),+c.m.toFixed(3),'#'+new T.Color(...c.k).getHexString(),ap,+(Math.atan2(moy(L.map(o=>o.N))[0],-moy(L.map(o=>o.N))[2])*180/Math.PI).toFixed(0)])}
  // repère du mur : azimut commun, ou par secteurs de 30 degrés si le mur tourne
  const M=moy(L.map(o=>o.N)),az0=Math.round(Math.atan2(M[0],M[2])*180/Math.PI),az=o=>Math.atan2(o.N[0],o.N[2])*180/Math.PI,ec_=(a,b)=>{let d=(a-b)%360;if(d>180)d-=360;if(d<-180)d+=360;return d},droit=L.every(o=>Math.abs(ec_(az(o),az0))<5);
  const O=[Math.round(L[0].c[0]/64)*64,Math.round(L[0].c[2]/64)*64],G=new Map();
  for(const o of L){o.q=droit?0:Math.round(ec_(az(o),az0)/30);const a=(az0+o.q*30)*Math.PI/180;o.t=[Math.cos(a),0,-Math.sin(a)];o.w=o.p.map(p=>[(p[0]-O[0])*o.t[0]+(p[2]-O[1])*o.t[2],p[1]]);o.b=[Math.min(...o.w.map(p=>p[0])),Math.max(...o.w.map(p=>p[0])),Math.min(...o.w.map(p=>p[1])),Math.max(...o.w.map(p=>p[1]))];
   for(let i=Math.floor(o.b[0]/.6);i<=Math.floor(o.b[1]/.6);i++)for(let j=Math.floor(o.b[2]/.6);j<=Math.floor(o.b[3]/.6);j++){const h=i+'|'+j;(G.get(h)||G.set(h,[]).get(h)).push(o)}}
  const dedans=(o,x,y)=>{for(const r of G.get(Math.floor(x/.6)+'|'+Math.floor(y/.6))||[]){if(r===o||r.q!==o.q||x<r.b[0]||x>r.b[1]||y<r.b[2]||y>r.b[3])continue;let k=false;for(let i=0,j=r.w.length-1;i<r.w.length;j=i++){const a=r.w[i],b=r.w[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])k=!k}if(k)return true}return false};
  for(const o of L){const n=o.w.length;let S2=0;o.w.forEach((a,i)=>{const b=o.w[(i+1)%n];S2+=a[0]*b[1]-b[0]*a[1]});const sg=S2>0?1:-1,E=o.w.map((a,i)=>{const b=o.w[(i+1)%n],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1e-6,N=[y/l*sg,-x/l*sg],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];let d=0;for(const t of[.02,.04,.06,.08,.11,.15])if(dedans(o,m[0]+N[0]*t,m[1]+N[1]*t)){d=t*.5+.014;break}return{N,d,l}});
   // chaque bord avance jusqu'au milieu du joint ; le sommet suit les deux bords
   const he=Math.max(.022,c.m*.75),V=o.w.map((a,i)=>{const e=E[(i+n-1)%n],f=E[i],D=e.N[0]*f.N[1]-e.N[1]*f.N[0];let x,y;if(Math.abs(D)<.15){const g=e.d>f.d?e:f;x=g.N[0]*g.d;y=g.N[1]*g.d}else{x=(e.d*f.N[1]-f.d*e.N[1])/D;y=(f.d*e.N[0]-e.d*f.N[0])/D}const l=Math.hypot(x,y);if(l>.13){x*=.13/l;y*=.13/l}return[x,y]}),
    B=o.p.map((p,i)=>[p[0]+o.t[0]*V[i][0],p[1]+V[i][1],p[2]+o.t[2]*V[i][0]]),F=B.map(p=>[p[0]+o.N[0]*he,p[1]+o.N[1]*he,p[2]+o.N[2]*he]),uv=o.w.map((p,i)=>[(p[0]+V[i][0])*ec,(p[1]+V[i][1])*ec]);
   pose3(F,uv,o.N,o.t,K,10+ap);
   for(let i=0;i<n;i++)if(!E[i].d&&E[i].l>.03){const j=(i+1)%n;pose3([B[i],B[j],F[j],F[i]],[uv[i],uv[j],uv[j],uv[i]],[E[i].N[0]*o.t[0],E[i].N[1],E[i].N[0]*o.t[2]],o.t,sc(K,.9),10+ap)}}}
 RUNS.length=0};
const boite=(o,u,w,L,D,y0,y1,l,k,y0b,y1b)=>{y0b??=y0;y1b??=y1;const p=(a,b,y)=>[o[0]+u[0]*a+w[0]*b,y,o[1]+u[1]*a+w[1]*b],B=p(L,0,y0b),C=p(L,D,y0b),E=p(0,D,y0),F=p(0,0,y0),a=p(0,0,y1),b=p(L,0,y1b),c=p(L,D,y1b),e=p(0,D,y1);Q(E,C,c,e,l,k);Q(B,F,a,b,l,k);Q(F,E,e,a,l,k);Q(C,B,b,c,l,k);Q(e,c,b,a,l,k);Q(F,B,C,E,l,sc(k,.8))};
// mêmes outils que ceux de chalet.js : bois, peinture et métal passent par les matières d'ici, la neige et les vitres restent là-bas
export const branche=K=>{let dt=0,f=null;const M=[CREPI,-1,BOIS,BOIS,METAL,-1,BOIS,-1,-1,CIMENT],r=l=>f!=null&&l===9?f:M[l]??-1;
 const quad=(a,b,c,d,l,k,...s)=>{const m=r(l);if(m<0)K.quad(a,b,c,d,l,k,...s);else if(dt!==2)Q(a,b,c,d,m,k)},b_=n=>(o,u,w,L,D,y0,y1,l,k,a,c)=>{const m=r(l);if(m<0)K[n](o,u,w,L,D,y0,y1,l,k,a,c);else if(dt!==2)boite(o,u,w,L,D,y0,y1,m,k,a,c)};
 const R={...K,quad,box:b_('box'),box0:b_('box0'),rang:(n,g)=>{for(let j=0;j<n;j++)g(j)},dtx:v=>{dt=v;K.dtx(v)},force:Object.assign(v=>{f=v;R.force.v=v},{v:null}),K0:K};return R};
export const TUI={value:null}; // tuiles de grain, reprises par chalet.js pour les murs du vieux Beuil
const MU=[];// à dessiner dans la planche
// peau : ho = ouvertures {u,w,y,h,d profondeur,c teinte du tableau} ; ech : grain et pierres ech fois plus petits
const peau=(M,o)=>{const{u0,u1,y0,top,ho=[],s,dessin,ret,ech=1}=o,V=M.V,y1=Math.max(...[...Array(41)].map((_,i)=>top(u0+(u1-u0)*i/40)))+.05,W=Math.ceil((u1-u0)*s)+4,H=Math.ceil((y1-y0)*s)+4,mi=V((u0+u1)/2,y0),R={W,H,s,u0,y0,y1,dessin,x:mi[0],z:mi[2]};MU.push(R);const q=[];
 const us=new Set([u0,u1]);for(const h of ho){us.add(h.u);us.add(h.u+h.w)}for(let u=u0+.6;u<u1;u+=.6)us.add(u);{let m=u0;for(let i=0;i<=200;i++){const u=u0+(u1-u0)*i/200;if(top(u)>top(m))m=u}us.add(m)}const U=[...us].sort((a,b)=>a-b).filter((v,i,t)=>!i||v-t[i-1]>.004);
 for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],m=(a+b)/2,c=ho.filter(h=>h.u<m&&h.u+h.w>m).sort((x,y)=>x.y-y.y);let y=y0;for(const h of c){if(h.y>y)q.push([a,b,y,y,h.y,h.y]);y=h.y+h.h}q.push([a,b,y,y,Math.max(y,top(a)),Math.max(y,top(b))])}
 R.pose=(X,Y,TW,TH)=>{const p=(u,y)=>[(X+2+(u-u0)*s)/TW,1-(Y+2+(y1-y)*s)/TH];for(const[a,b,ya,yb,yd,yc]of q)Q(V(a,ya),V(b,yb),V(b,yc),V(a,yd),PEAU,[1,1,1],[[a,ya],[b,yb],[b,yc],[a,yd]].map(v=>[v[0]*ech,v[1]*ech]),[p(a,ya),p(b,yb),p(b,yc),p(a,yd)])};
 const k=lin(ret);for(const u of[u0,u1])Q(V(u,y0,-(o.dr??RET+.05)),V(u,y0),V(u,top(u)),V(u,top(u),-(o.dr??RET+.05)),CREPI,k);
 for(const h of ho){const e=h.d??.14,c=h.c?lin(h.c):k,g=sc(c,.72),l=h.u,r=h.u+h.w,b=h.y,t=h.y+h.h;Q(V(l,b,-e),V(l,b),V(l,t),V(l,t,-e),CREPI,c);Q(V(r,b),V(r,b,-e),V(r,t,-e),V(r,t),CREPI,c);Q(V(l,t,-e),V(l,t),V(r,t),V(r,t,-e),CREPI,g);Q(V(l,b),V(l,b,-e),V(r,b,-e),V(r,b),CREPI,c);if(h.fond)Q(V(l,b,-e),V(r,b,-e),V(r,t,-e),V(l,t,-e),CIMENT,lin(h.fond))}};
// --- pinceaux, en mètres ---
const pinceau=(g,m)=>{const col=(h,a)=>{const c=new T.Color(h);return`rgba(${c.r*0+parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`};const P={
 bo:(u,y,w,h,k,a=1)=>{g.fillStyle=col(k,a);g.fillRect(u,y,w,h)},
 tache:(u,y,ru,ry,k,a)=>{g.save();g.translate(u,y);g.scale(ru,ry);const d=g.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,col(k,a));d.addColorStop(.55,col(k,a*.55));d.addColorStop(1,col(k,0));g.fillStyle=d;g.fillRect(-1,-1,2,2);g.restore()},
 // coulure : part de y et descend de h
 coul:(u,y,w,h,k,a)=>{const d=g.createLinearGradient(0,y,0,y-h);d.addColorStop(0,col(k,a));d.addColorStop(.3,col(k,a*.7));d.addColorStop(1,col(k,0));g.fillStyle=d;const n=6;for(let i=0;i<n;i++){const v=w*(1-i/n);g.globalAlpha=.3;g.fillRect(u+w/2-v/2+(rn()-.5)*w*.15,y-h*(.75+.25*rn()),v,h)}g.globalAlpha=1},
 // contour déchiqueté passant par des points, rugosité r
 bord:(p,r)=>{const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/.035)),dx=-(b[1]-a[1])/l,dy=(b[0]-a[0])/l;let e=0;for(let j=0;j<n;j++){e=e*.72+(rn()-.5)*r*1.5;const f=j?e:0;o.push([a[0]+(b[0]-a[0])*j/n+dx*f,a[1]+(b[1]-a[1])*j/n+dy*f])}});return o},
 poly:(o,k,a=1,c=g)=>{c.beginPath();o.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=c===g?col(k,a):k;c.fill()},
 trait:(o,l,k,a)=>{g.beginPath();o.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.lineWidth=l;g.strokeStyle=col(k,a);g.lineJoin='round';g.stroke()},
 // grain du crépi : 1 projeté, 0 lissé
 grain:(o,v)=>P.poly(o,`rgb(${Math.round(v*255)},0,0)`,1,m),
 // pierre maçonnée : polygone o (m), appareil t de matieres.js (0 à 3), part v ; `grain` peint par-dessus remet du mortier
 pierre:(o,t=0,v=1)=>P.poly(o,`rgb(64,${Math.round(v*255)},${Math.round(t*63.75*v)})`,1,m),
 fend:(u,y,L,a0,e=.006,k='#4a3f33')=>{const o=[[u,y]];let a=a0;for(let i=0;i<L/.05;i++){a+=(rn()-.5)*.9;a+=(a0-a)*.3;u+=Math.cos(a)*.05;y+=Math.sin(a)*.05;o.push([u,y])}P.trait(o,e*2.4,k,.18);P.trait(o,e,k,.75);return o},
 // enduit tombé : bord éclairé en bas, ombre en haut, fond gris de chaux
 chute:(p,k='#a3978a',r=.05)=>{const o=P.bord(p,r);P.poly(o.map(q=>[q[0]-.006,q[1]+.012]),'#4c4035',.7);P.poly(o.map(q=>[q[0]+.006,q[1]-.01]),'#efe4cc',.75);P.poly(o,k);P.grain(o,.35);const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),a=Math.min(...X),b=Math.min(...Y),w=Math.max(...X)-a,h=Math.max(...Y)-b;g.save();g.beginPath();o.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.clip();for(let i=0;i<w*h*220;i++)P.bo(a+rn()*w,b+rn()*h,.01+rn()*.05,.008+rn()*.03,i%2?'#837667':'#bcb09c',.35);g.restore()},
 // usure générale d'un mur
 use:(u0,u1,y0,y1,f,s,n=1)=>{const S=(u1-u0)*(y1-y0);for(let i=0;i<S*2.2*n;i++)P.tache(u0+rn()*(u1-u0),y0+rn()*(y1-y0),.15+rn()*.8,.12+rn()*.7,i%2?f:s,.05+rn()*.13);for(let i=0;i<S*26*n;i++)P.tache(u0+rn()*(u1-u0),y0+rn()*(y1-y0),.015+rn()*.07,.012+rn()*.06,i%3?f:s,.10+rn()*.22);for(let i=0;i<S*.7*n;i++)P.coul(u0+rn()*(u1-u0),y1-rn()*(y1-y0)*.7,.04+rn()*.25,.4+rn()*1.6,i%2?f:s,.05+rn()*.10)}};return P};
// --- menuiseries (u,w,y,h : dans l'ouverture ; k : avancée de la face) ---
const outils=(K,M)=>{const b=(u,w,k0,k1,y0,y1,l,c,g0,g1)=>boite(M.at(u+w,k0),[-M.D[0],-M.D[1]],M.o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?lin(c):c,y0,y1),H=lin,
 va=(c,e=.22)=>sc(typeof c==='string'?H(c):c,1-e/2+e*rn());
 const ais=(u,w,y,h,k,c,p=.12,e=.03)=>{const n=Math.max(1,Math.round(w/p));for(let j=0;j<n;j++)b(u+w*j/n+.002,w/n-.004,k-e-rn()*.004,k-rn()*.004,y,y+h,BOIS,va(c))},
 // volet plein : ais, deux traverses, pentures plates
 volet=(u,w,y,h,k,c,o={})=>{ais(u,w,y,h,k,c,o.p??.11);if(o.bar!==0)for(const f of o.bar??[.14,.84])b(u+.01,w-.02,k,k+.022,y+h*f-.05,y+h*f+.05,BOIS,va(c,.1));if(o.pent)for(const f of[.14,.84]){const v=o.pent>0?u+w-.02-w*.62:u-.03;b(v,w*.62+.05,k+(o.bar!==0?.022:0),k+(o.bar!==0?.03:.009),y+h*f-.018,y+h*f+.018,METAL,o.kp??'#2a2522')}},
 // volet à lames : cadre et lames inclinées
 lames=(u,w,y,h,k,c,o={})=>{const e=.032,t=.055,C=()=>va(c,.12);b(u,t,k-e,k,y,y+h,BOIS,C());b(u+w-t,t,k-e,k,y,y+h,BOIS,C());for(const[v,g]of[[0,.09],[h-.07,.07],[o.mi??h*.5,.07]])b(u+t,w-2*t,k-e,k,y+v,y+v+g,BOIS,C());const p=.042;for(let v=.09;v<h-.09;v+=p){if(Math.abs(v+.02-(o.mi??h*.5)-.035)<.045)continue;Q(M.V(u+t,y+v,k-.002),M.V(u+w-t,y+v,k-.002),M.V(u+w-t,y+v+p*.95,k-e+.004),M.V(u+t,y+v+p*.95,k-e+.004),BOIS,C())}if(o.bas)b(u+t,w-2*t,k-e+.004,k-.006,y+.09,y+o.bas,BOIS,C());for(const f of[.12,.88])b(u+(o.g?0:w-.16),.16,k,k+.006,y+h*f-.012,y+h*f+.012,METAL,'#231d1a')},
 vitre=(u,w,y,h,k,sd)=>K.K0.quad(M.V(u+w,y,k),M.V(u,y,k),M.V(u,y+h,k),M.V(u+w,y+h,k),GL,[Math.min(1,w/8),Math.min(1,h/4),sd],[[0,0],[w,0],[w,h],[0,h]]),
 // fenêtre à la française : dormant, vantaux, petits bois, jet d'eau
 fen=(u,w,y,h,k,c,o={})=>{const d=.045,m=.055,v=o.v??2;vitre(u+.02,w-.04,y+.02,h-.04,k-.045,o.sd??.2);const C=()=>va(c,.12);b(u,d,k-.06,k-.012,y,y+h,BOIS,C());b(u+w-d,d,k-.06,k-.012,y,y+h,BOIS,C());b(u,w,k-.06,k-.012,y+h-d,y+h,BOIS,C());b(u,w,k-.06,k+.012,y,y+d,BOIS,C());const W=(w-2*d)/v;for(let i=0;i<v;i++){const x=u+d+W*i+.002,z=W-.004;b(x,m,k-.05,k,y+d,y+h-d,BOIS,C());b(x+z-m,m,k-.05,k,y+d,y+h-d,BOIS,C());b(x,z,k-.05,k,y+h-d-m,y+h-d,BOIS,C());b(x,z,k-.05,k+.004,y+d,y+d+m*(o.bas??1.4),BOIS,C());for(const f of o.pb??[])b(x+m,z-2*m,k-.042,k-.006,y+h*f-.014,y+h*f+.014,BOIS,C())}if(v===2)b(u+w/2-.018,.036,k,k+.012,y+d,y+h-d,BOIS,C())},
 appui=(u,w,y,p=.07,c='#b7ab95',e=.07)=>{roche(K,M,u,u+w,-.1,p,y-e,y,CIMENT,H(c),.012,.004)};return{b,ais,volet,lames,vitre,fen,appui,va}};
// bloc aux arêtes usées et aux faces bosselées ; faces f : matière de chalet.js (pierre appareillée) ou d'ici
// les huit coins d'une case, relus sans cesse par les points voisins, sont gardés
const BC=new Float64Array(8192*11).fill(NaN);
const bruit=(x,y,z,s)=>{const i=Math.floor(x/=s),j=Math.floor(y/=s),k=Math.floor(z/=s),o=((Math.imul(i,73856093)^Math.imul(j,19349663)^Math.imul(k,83492791))&8191)*11;
 if(BC[o]!==i||BC[o+1]!==j||BC[o+2]!==k){BC[o]=i;BC[o+1]=j;BC[o+2]=k;for(let n=0;n<8;n++){const v=Math.sin((i+(n&1))*127.1+(j+(n>>1&1))*311.7+(k+(n>>2))*74.7)*43758.5453;BC[o+3+n]=v-Math.floor(v)}}
 let t=x-i;const u=t*t*(3-2*t);t=y-j;const v=t*t*(3-2*t);t=z-k;const w=t*t*(3-2*t),a=BC[o+3],b=BC[o+5],c=BC[o+7],d=BC[o+9],e=a+(BC[o+4]-a)*u,f=b+(BC[o+6]-b)*u,g=c+(BC[o+8]-c)*u,h=d+(BC[o+10]-d)*u,p=e+(f-e)*v,q=g+(h-g)*v;return p+(q-p)*w-.5};
// finesse du maillage des blocs (m) : à relever pour les grands murs simples
const PAS_={v:.09};
const roche=(K,M,u0,u1,k0,k1,y0,y1,l,c,r=.04,a=.03,st)=>{const lo=[u0,y0,k0],hi=[u1,y1,k1],R=Math.min(r,(u1-u0)/2.1,(y1-y0)/2.1,(k1-k0)/2.1),pt=q=>{const i=q.map((v,n)=>Math.min(hi[n]-R,Math.max(lo[n]+R,v))),d=q.map((v,n)=>v-i[n]),L=Math.hypot(...d)||1,p=q.map((v,n)=>i[n]+d[n]/L*(L>1e-5?R:0)),w=M.V(p[0],p[1],p[2]),e=s=>a*1.6*(bruit(w[0]+s,w[1],w[2],.17)*1.3+bruit(w[0]+s,w[1],w[2],.06)*.6);return M.V(p[0]+e(0),p[1]+e(37)*.8,p[2]+e(71))};
 const grid=(v)=>{const n=Math.max(1,Math.min(14,Math.round((hi[v]-lo[v])/PAS_.v)));const o=[lo[v]];if(hi[v]-lo[v]>2.5*R)o.push(lo[v]+R*.35,lo[v]+R);for(let i=1;i<n;i++){const t=lo[v]+(hi[v]-lo[v])*i/n;if(t>lo[v]+R*1.3&&t<hi[v]-R*1.3)o.push(t)}if(hi[v]-lo[v]>2.5*R)o.push(hi[v]-R,hi[v]-R*.35);o.push(hi[v]);return o};
 for(const[x,y,z,s]of[[0,1,2,1],[0,2,1,1],[2,1,0,0],[2,1,0,1]]){const X=grid(x),Y=grid(y),ny=Y.length,SQ=[],SP=[],SN=[],g=(p,q)=>{const o=[0,0,0];o[x]=p;o[y]=q;o[z]=s?hi[z]:lo[z];return o},som=(i,j)=>{const n=i*ny+j;if(!SQ[n]){SQ[n]=g(X[i],Y[j]);SP[n]=pt(SQ[n]);SN[n]=N(SQ[n])}return n};
  const N=o=>{const e=.012,d=[0,0,0],f=[0,0,0];d[x]=e;f[y]=e;const h=(o,d,g)=>pt(o.map((t,n)=>Math.min(hi[n],Math.max(lo[n],t+g*d[n])))),A=h(o,d,1),B=h(o,d,-1),C=h(o,f,1),D=h(o,f,-1),a=[A[0]-B[0],A[1]-B[1],A[2]-B[2]],b=[C[0]-D[0],C[1]-D[1],C[2]-D[2]];let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const L=Math.hypot(...n)||1;return n.map(t=>t/L)};
  for(let i=1;i<X.length;i++)for(let j=1;j<ny;j++){const I=[som(i-1,j-1),som(i,j-1),som(i,j),som(i-1,j)];if(z===0&&!s||z===1)I.reverse();const pierre=st&&z!==1,P=I.map(n=>SP[n]),o=I.map(n=>SQ[n]);
   const g0=[P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]],g1=[P[3][0]-P[0][0],P[3][1]-P[0][1],P[3][2]-P[0][2]],G=[g0[1]*g1[2]-g0[2]*g1[1],g0[2]*g1[0]-g0[0]*g1[2],g0[0]*g1[1]-g0[1]*g1[0]],nn=I.map(m=>{const n=SN[m];return n[0]*G[0]+n[1]*G[1]+n[2]*G[2]<0?n.map(t=>-t):n}),l_=pierre?MOEL:l,c_=pierre?st:c;const te=sc(c_,1+.35*bruit(...P[0],.35));
   // poutre ou linteau : le fil suit la longueur
   if(l_===BOIS&&z&&u1-u0>y1-y0){for(const t of[P,o,nn])t.push(t.shift());const e=Math.sign(o[1][y]-o[0][y])||1,f=Math.sign(o[3][x]-o[0][x])||1;Q(...P,l_,te,o.map(p=>[e*p[y],f*p[x]]),null,null,nn)}
   else Q(...P,l_,te,o.map(p=>[p[x]+(z===0?.37:0),p[y]]),null,null,nn)}}};
export const outil={PAS_,outils,peau,roche,Q,boite,lin,sc,va:0,CREPI,CIMENT,BOIS,METAL,PIERRE,MOEL,graine,rn,pinceau};
// --- tuiles de grain, 512 x 512, raccordées : normale (rg), clarté (b), hauteur (a) ---
const TA=[.8,1.5,.8,1,1.1,1.3],tuiles=()=>{const S=512,D=new Uint8Array(S*S*6*4),TB=new Map(),tab=(p,q,g)=>{const t=new Float64Array(p*q);for(let b=0;b<q;b++)for(let a=0;a<p;a++){const v=Math.sin(a*127.1+b*311.7+g*17.3)*43758.5453;t[b*p+a]=v-Math.floor(v)}TB.set(g*262144+p*512+q,t);return t},pn=(x,y,p,q,g)=>{const t=TB.get(g*262144+p*512+q)||tab(p,q,g),i=Math.floor(x),j=Math.floor(y),a=((i%p)+p)%p,b=((j%q)+q)%q*p,c=a+1===p?0:a+1,d=b+p===p*q?0:b+p;let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return(t[b+a]*(1-u)+t[b+c]*u)*(1-v)+(t[d+a]*(1-u)+t[d+c]*u)*v},fb=(x,y,p,q,o,g)=>{let s=0,a=.5,t=0;for(let k=0;k<o;k++){s+=a*pn(x*p,y*q,p,q,g+k);t+=a;p*=2;q*=2;a*=.55}return s/t};
 const ecrit=(l,h,c,f)=>{for(let j=0;j<S;j++)for(let i=0;i<S;i++){const n=j*S+i,x=(h[j*S+(i+1)%S]-h[j*S+(i+S-1)%S])*f,y=(h[(j+1)%S*S+i]-h[(j+S-1)%S*S+i])*f,m=Math.hypot(x,y,1),o=(l*S*S+n)*4;D[o]=127.5-x/m*127.5;D[o+1]=127.5-y/m*127.5;D[o+2]=Math.max(0,Math.min(255,c[n]*150));D[o+3]=Math.max(0,Math.min(255,h[n]*255))}};
 const N=S*S,h=new Float32Array(N),c=new Float32Array(N),ch=f=>{for(let j=0;j<S;j++)for(let i=0;i<S;i++)f(j*S+i,i/S,j/S)};graine(5);
 // crépi projeté : grains de 4 à 16 mm, agglomérés
 ch((n,u,v)=>{h[n]=.22*fb(u,v,7,7,4,1)});for(let g=0;g<9500;g++){const x=rn()*S,y=rn()*S,r=1.4+rn()*rn()*5.2,b=.08+.055*r*(.6+.8*rn()),e=.65+.7*rn();for(let j=-8;j<9;j++)for(let i=-8;i<9;i++){const d=Math.hypot(i*e,j/e)/r;if(d<1){const n=((y+j|0)+S)%S*S+((x+i|0)+S)%S;h[n]=Math.max(h[n],.12+b*Math.sqrt(1-d*d)+.18*pn(x/S*9,y/S*9,9,9,3))}}}ch((n,u,v)=>{c[n]=.70+.72*Math.min(.62,h[n])+.12*(fb(u,v,24,24,3,8)-.5)});ecrit(0,h,c,4.6);
 // ciment taloché
 ch((n,u,v)=>{const p=pn(u*90,v*90,90,90,4);h[n]=.35*fb(u,v,5,5,5,2)+.10*fb(u,v,60,60,3,6)-(p>.93?.10:0);c[n]=.80+.40*fb(u,v,6,6,5,12)-(p>.93?.10:0)});ecrit(1,h,c,4.2);
 // bois : fil vertical, cernes, quelques nœuds
 ch((n,u,v)=>{const w=u+.035*(fb(u,v,4,2,2,3)-.5),f=fb(w,v,42,3,3,5),r=.5+.5*Math.sin((w*11+1.6*fb(u,v,3,1,2,7))*6.2832);h[n]=.30*f+.10*r;c[n]=.62+.62*f*(.75+.35*r)+.06*(pn(u*200,v*8,200,8,2)-.5)});ecrit(2,h,c,3.4);
 // métal peint ou zinc patiné
 ch((n,u,v)=>{const f=fb(u,v,9,5,5,21);h[n]=.12*f;c[n]=.78+.42*f+.06*(pn(u*120,v*120,120,120,2)-.5)});ecrit(3,h,c,3);
 // pierre usée
 ch((n,u,v)=>{const p=pn(u*46,v*46,46,46,9),q=Math.abs(fb(u,v,5,5,4,14)-.5);h[n]=.42*fb(u,v,6,6,5,31)+.26*fb(u,v,38,38,4,35)-(p>.86?.14:0)-(q<.004?.06:0);c[n]=.52+.68*fb(u,v,7,7,5,33)+.34*fb(u,v,42,42,3,37)-(p>.86?.10:0)-(q<.004?.10:0)});ecrit(4,h,c,3.6);
 // moellons noyés dans un mortier débordant
 {const G=[];for(let j=0;j<9;j++)for(let i=0;i<6;i++)G.push([(i+(j%2)*.5+(rn()-.5)*.55)/6,(j+(rn()-.5)*.5)/9,.55+.7*rn(),rn()]);ch((n,u,v)=>{const U=u+.03*(fb(u,v,9,9,3,41)-.5),W=v+.03*(fb(u,v,9,9,3,51)-.5);let a=9,b=9,g=null;for(const o of G){let x=Math.abs(U-o[0]),y=Math.abs(W-o[1]);x=Math.min(x,1-x)*6;y=Math.min(y,1-y)*9;const d=Math.hypot(x,y);if(d<a){b=a;a=d;g=o}else if(d<b)b=d}const e=(b-a)-.20*g[2]+.10*(fb(u,v,14,14,3,61)-.5),t=Math.max(0,Math.min(1,e/.16)),f=fb(u,v,22,22,4,71),p=t*t*(3-2*t);const q=fb(u,v,48,48,3,81);h[n]=.24*f+.10*q+p*(.13+.12*g[3]);c[n]=(1-p)*(.72+.34*f)+p*(.60+.28*g[3]+.55*(f-.5))+.22*(q-.5)})}ecrit(5,h,c,4.6);
 const t=new T.DataArrayTexture(D,S,S,6);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;t.onUpdate=()=>{t.image.data=null;t.onUpdate=null};return t};
export function peaux(G){murs();if(!n0&&!MU.length)return;
 // planche commune au tiers de la finesse, un étage par quartier de 110 m ; la planche fine d'un quartier est repeinte à l'approche (majPeaux) et rendue en s'éloignant
 const TW=3328,CL=new Map();for(const r of MU){const k=Math.round(r.x/110)+'|'+Math.round(r.z/110);(CL.get(k)||CL.set(k,{mu:[],x0:1e9,x1:-1e9,z0:1e9,z1:-1e9,e:0}).get(k)).mu.push(r)}
 let TH=0;for(const c of CL.values()){c.Y0=TH;let x=0,y=0,h=0;c.mu.sort((a,b)=>b.H-a.H);for(const r of c.mu){if(x+r.W>TW){x=0;y+=h;h=0}r.X=x;r.Y=TH+y;x+=r.W;h=Math.max(h,r.H);c.x0=Math.min(c.x0,r.x);c.x1=Math.max(c.x1,r.x);c.z0=Math.min(c.z0,r.z);c.z1=Math.max(c.z1,r.z)}c.H=y+h;TH+=c.H}
 const f0=Math.min(.34,8192/TH),B=toiles(TW,TH,f0);for(const c of CL.values())for(const r of c.mu){peint1(B,r,0);r.pose(r.X,r.Y,TW,TH)}
 const bat=tx(B.c,1),bmk=tx(B.m);TUI.value??=tuiles();appareils();
 for(const c of CL.values()){c.TW=TW;c.base=[bat,bmk];c.U={at:{value:bat},mk:{value:bmk},zo:{value:new T.Vector2(1,0)},ti:TUI,sunD:{value:sun}};c.fin=[TH/c.H,1-TH/c.H+c.Y0/c.H];QUA.push(c)}
 if(window.__verif)window.__peaux={TH,q:QUA.map(c=>[Math.round(c.x0),Math.round(c.z0),c.H,c.mu.length])};
 const matiere=U=>{const mt=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,shadowSide:T.DoubleSide});mt.onBeforeCompile=s=>{Object.assign(s.uniforms,U,SE.un(),{no:{get value(){return SE.no}}});s.uniforms.ete=ETE;s.uniforms.tp=TP;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 ta;attribute vec2 um,ua;attribute float lay;varying vec3 vP,vTa;varying vec2 vM,vA;varying float vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vL=lay;vM=um;vA=ua;vTa=normalMatrix*ta;').replace('#include <color_vertex>','vColor=color*color;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
precision highp sampler2DArray;varying vec3 vP,vTa;varying vec2 vM,vA;varying float vL;uniform sampler2D at,mk;uniform vec2 zo;uniform sampler2DArray ti;uniform vec3 sunD;uniform float ete,sai;uniform sampler2D no;uniform sampler2DArray se;float gRo=0.;vec3 gR;float gS;vec2 gN;${SKY}${SOLFN}${APPA}`)
  .replace('#include <map_fragment>',`int L=int(vL+.5);vec4 d;float dd=length(vViewPosition),k=1.,wP=0.;vec3 cP=vec3(1.);vec2 gP=vec2(0.);gS=.02;if(L==5){vec2 vB=vec2(vA.x,vA.y*zo.x+zo.y);vec4 mg=texture2D(mk,vB);float g=mg.r;diffuseColor.rgb=texture2D(at,vB).rgb;d=mix(texture(ti,vec3(vM/1.5,1.)),texture(ti,vec3(vM/.8,0.)),g);k=mix(.7,.72,g);diffuseColor.rgb*=.86+.24*texture(ti,vec3(vM/6.3,1.)).b*1.7*.6+.06;
  // pierre peinte dans la planche de grain : vert = part, bleu = appareil
  if(mg.g>.02){float m,pr=1.-smoothstep(5.,18.,dd);wP=min(1.,mg.g);cP=appa(floor(min(4.,4.*mg.b/mg.g)+.5),vM,dd,no,gP,m);vec4 f=texture(ti,vec3(vM/.61,4.));cP*=mix(1.,.5+.85*f.b,pr);gP+=(f.rg*2.-1.)*.45*pr;}}
 else if(L>9){float m,pr=1.-smoothstep(5.,18.,dd);vec3 c=appa(float(L-10),vM,dd,no,gN,m);vec4 f=texture(ti,vec3(vM/.61,4.));diffuseColor.rgb*=c*mix(1.,.5+.85*f.b,pr);gN+=(f.rg*2.-1.)*.45*pr;}
 else{float e=L==0?.8:L==1?1.5:L==2?.8:L==3?1.:L==6?1.3:1.1;d=texture(ti,vec3(vM/e,float(L==6?5:L)));k=L==3?.35:L==2?.8:L==0?.46:.58;gS=L==3?.07:L==2?.025:.02;}
 // la courbe d'image finale pousse les couleurs : on les rentre avant
 if(L<9){diffuseColor.rgb*=mix(vec3(d.b*(L==2?1.7*1.:1.7)),cP,wP);gN=mix((d.rg*2.-1.)*k*(1.-smoothstep(25.,110.,dd)),gP,wP);}`)
  .replace('#include <normal_fragment_maps>','{vec3 t=normalize(vTa-normal*dot(vTa,normal)),b=cross(normal,t);if(!gl_FrontFacing)b=-b;normal=normalize(normal+t*gN.x+b*gN.y);if(gRo>.5)normal=normalize(normal-(viewMatrix*vec4(gR,0.)).xyz);}if(L==4&&vA.x>5.&&ete<.5){float y=normalize((vec4(normal,0.)*viewMatrix).xyz).y;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.84,.90),smoothstep(.52,.74,y+(d.b-.5)*.35));}')
  .replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 q=diffuseColor.rgb;float l=dot(q,vec3(.3,.59,.11));diffuseColor.rgb=L==2?mix(vec3(l),q,vP.x>0.?.80:.80*mix(1.,.82,smoothstep(.10,.22,q.g)))*mix(vec3(1.),(vP.x<0.?vec3(1.,.95,.89):vec3(.95,1.08,.72)),smoothstep(.45,.85,1.-q.b/max(q.r,.001))):L==3?mix(vec3(l),q,.8):L==6?mix(vec3(l),q,.62):mix(vec3(l),q,.80)*vec3(1.05,.985,.94);}
 // rocher des talus : mêmes bancs et mêmes blocs que le terrain
 if(L==4&&vA.x>10.&&ete>.5&&dd<500.){gX=dFdx(vP);gY=dFdy(vP);vec3 nw=normalize((vec4(normalize(vNormal)*(gl_FrontFacing?1.:-1.),0.)*viewMatrix).xyz),t=(vec4(vTa,0.)*viewMatrix).xyz,h=normalize(vec3(t.z,1e-4,-t.x));if(dot(h,nw)<0.)h=-h;vec4 r;float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));vec3 k=diffuseColor.rgb/max(l,.01);
  diffuseColor.rgb=banE(vP,normalize(mix(nw,h,.55)),dd,(noG(no,vP.xz,4.3,gX.xz,gY.xz).g-.5)*.9,noG(no,vP.xz,190.,gX.xz,gY.xz),noG(no,vP.xz,23.,gX.xz,gY.xz),se,no,sunD,gR,r,gOm)*mix(vec3(1.),k,.35);gN*=.3;gRo=1.;}`)
  .replace('#include <opaque_fragment>',`if(gOm<.999){outgoingLight-=reflectedLight.directDiffuse*(1.-gOm);reflectedLight.directDiffuse*=gOm;}{vec3 V=normalize(cameraPosition-vP),w=normalize((vec4(normal,0.)*viewMatrix).xyz),R=reflect(-V,w),H=normalize(V+sunD);float F=pow(1.-max(dot(V,w),0.),5.),li=clamp(reflectedLight.directDiffuse.g/max(diffuseColor.g,.02),0.,1.);vec3 sk=R.y>0.?skyCol(R,sunD):vec3(.36,.36,.36)*jrF(sunD);outgoingLight+=sk*gS*(.35+1.4*F)+vec3(1.,.93,.82)*pow(max(dot(w,H),0.),L==3?60.:28.)*li*gS*(L==2?1.2:4.);outgoingLight+=diffuseColor.rgb*(vec3(.115,.120,.130)+mix(vec3(.34,.37,.42),vec3(.24,.21,.17),ete)*max(-w.y,0.))*jrF(sunD);}
 #include <opaque_fragment>`)};return mt};
 // un maillage par quartier, mêmes sommets
 const AT={},at=(n,k,s,z)=>AT[n]=new T.BufferAttribute(A[k].fin(),s,z);at('position','P',3);at('normal','N',3,true);at('ta','D',3,true);at('color','C',3,true);at('um','U',2);at('ua','V',2);at('lay','L',1);
 const l=AT.lay.array,P=AT.position.array,V=AT.ua.array,nt=l.length/3,I=QUA.map(()=>[]),memo=new Map();for(let t=0;t<nt;t++){const x=P[t*9],z=P[t*9+2];let q;if(l[t*3]===PEAU){const y=(1-(V[t*6+1]+V[t*6+3]+V[t*6+5])/3)*TH;q=QUA.findIndex(c=>y>=c.Y0&&y<c.Y0+c.H)}else{const k=Math.round(x/4)*1e5+Math.round(z/4);q=memo.get(k);if(q==null){let b=1e18;QUA.forEach((c,i)=>{const d=(x-(c.x0+c.x1)/2)**2+(z-(c.z0+c.z1)/2)**2;if(d<b){b=d;q=i}});memo.set(k,q)}}I[Math.max(0,q)].push(t)}
 QUA.forEach((c,i)=>{if(!I[i].length)return;const ge=new T.BufferGeometry(),ix=new Uint32Array(I[i].length*3);for(const n in AT)ge.setAttribute(n,AT[n]);I[i].forEach((t,j)=>{ix[j*3]=t*3;ix[j*3+1]=t*3+1;ix[j*3+2]=t*3+2});ge.setIndex(new T.BufferAttribute(ix,1));const o=new T.Mesh(ge,matiere(c.U));o.castShadow=o.receiveShadow=true;o.userData.det=Uint8Array.from(I[i],t=>l[t*3]===4&&V[t*6]<5?1:0);o.name='immeuble';G.add(o)});MU.length=0;n0=0}
// --- planches des murs peints ---
const QUA=[],toiles=(W,H,f)=>{const c=document.createElement('canvas'),m=document.createElement('canvas');c.width=Math.ceil(W*f);c.height=Math.ceil(H*f);m.width=Math.ceil(W*f/2);m.height=Math.ceil(H*f/2);const g=c.getContext('2d'),e=m.getContext('2d');e.fillStyle='#f00';e.fillRect(0,0,m.width,m.height);return{c,m,g,e,fx:c.width/W,fy:c.height/H,mx:m.width/W,my:m.height/H}},
 peint1=(B,r,Y0)=>{const Y=r.Y-Y0;for(const[q,x,y]of[[B.g,B.fx,B.fy],[B.e,B.mx,B.my]]){q.save();q.setTransform(1,0,0,1,0,0);q.beginPath();q.rect(r.X*x,Y*y,r.W*x,r.H*y);q.clip();q.setTransform(r.s*x,0,0,-r.s*y,(r.X+2-r.u0*r.s)*x,(Y+2+r.y1*r.s)*y)}graine(r.W);r.dessin(pinceau(B.g,B.e),r);B.g.restore();B.e.restore()},
 tx=(k,s)=>{const t=new T.CanvasTexture(k);if(s)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.onUpdate=()=>{k.width=k.height=1;t.onUpdate=null};return t};
let cours=null;const FINE=typeof innerWidth==='number'&&innerWidth<900?.5:1;
/** chaque image : planche fine des quartiers proches, peinte par petits morceaux de 4 ms */
export function majPeaux(p,ren){if(!QUA.length)return;const D=c=>Math.hypot(Math.max(c.x0-p.x,0,p.x-c.x1),Math.max(c.z0-p.z,0,p.z-c.z1),Math.max(0,p.y-1800)*.5);
 if(!cours){let b=null,d=150;for(const c of QUA){const q=D(c);if(c.e===0&&q<d){d=q;b=c}else if(c.e===2&&q>260){c.U.at.value=c.base[0];c.U.mk.value=c.base[1];c.U.zo.value.set(1,0);c.T.forEach(t=>t.dispose());c.T=null;c.e=0}}if(b){b.e=1;cours={c:b,i:0,B:toiles(b.TW,b.H,Math.min(FINE,16384/b.H))}}return}
 const{c,B}=cours,t=performance.now();if(cours.i<c.mu.length){do peint1(B,c.mu[cours.i++],c.Y0);while(cours.i<c.mu.length&&performance.now()-t<4);return}
 if(!cours.T){cours.T=[tx(B.c,1),tx(B.m)];return}if(cours.k==null){cours.k=1;ren&&ren.initTexture(cours.T[0]);return}if(cours.k===1){cours.k=2;ren&&ren.initTexture(cours.T[1]);return}
 c.T=cours.T;c.U.at.value=c.T[0];c.U.mk.value=c.T[1];c.U.zo.value.set(...c.fin);c.e=2;cours=null}
