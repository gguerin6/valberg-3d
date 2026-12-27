// node outils/comparer.mjs <ancienne archive> <nouvelle archive> [--village <dossier du bâtiment dans le village>] [--json rapport.json]
// Compare directement deux versions, même très éloignées. Code de sortie : 0 compatible, 2 adaptation nécessaire, 1 erreur.
import {lire,verifier,semver} from './commun.mjs';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const par=(L,k='id')=>Object.fromEntries(L.map(o=>[o[k],o])),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),proche=(a,b,t=.0011)=>a.length===b.length&&a.every((x,i)=>Math.abs(x-b[i])<=t);
export function comparer(da,db,village){
  const A=verifier(da),B=verifier(db),R={de:A.manifeste?.version_modele,vers:B.manifeste?.version_modele,erreurs:[...A.erreurs.map(e=>'ancienne : '+e),...B.erreurs.map(e=>'nouvelle : '+e)],
    '1_visuel':[],'2_geometrie_interne':[],'3_collisions_navigation':[],'4_interactions':[],'5_ancres':[],'6_enveloppe':[],'7_ruptures_contrat':[],objets:{ajoutes:[],supprimes:[]},correspondances:{},etapes:[]};
  if(R.erreurs.length)return R;
  if(A.manifeste.batiment!==B.manifeste.batiment){R['7_ruptures_contrat'].push(`bâtiment différent : ${A.manifeste.batiment} → ${B.manifeste.batiment}`);return R}
  const a=n=>A.donnees[`data/${n}.json`],b=n=>B.donnees[`data/${n}.json`],X=R['7_ruptures_contrat'];
  if(semver(A.contrat.versions.contrat)[0]!==semver(B.contrat.versions.contrat)[0])X.push(`version majeure du contrat : ${A.contrat.versions.contrat} → ${B.contrat.versions.contrat}`);
  if(semver(A.contrat.versions.schema)[0]!==semver(B.contrat.versions.schema)[0])X.push(`version majeure des schémas : ${A.contrat.versions.schema} → ${B.contrat.versions.schema}`);
  for(const k of ['unite','echelle','repere_maison','repere_glb'])if(!eq(a('repere')[k],b('repere')[k]))X.push('référentiel modifié : '+k);
  if(!eq(a('repere').georeference,b('repere').georeference))R['6_enveloppe'].push('géoréférencement modifié : placement à revoir');
  // correspondances d'identifiants : registre cumulatif de la nouvelle archive
  const reg=b('identifiers').identifiants;const suite=i=>{const s=reg[i]?.remplace_par||[];return s.flatMap(j=>reg[j]?.statut==='actif'?[j]:suite(j))};
  for(const i in a('identifiers').identifiants){if(a('identifiers').identifiants[i].statut!=='actif')continue;const q=reg[i];if(q?.statut==='actif')continue;if(!q)X.push(`identifiant disparu du registre : ${i}`);R.correspondances[i]=suite(i)}
  const Oa=par(a('objets').objets),Ob=par(b('objets').objets),env=o=>o.niveau==='ext'||['mur-exterieur','fenetre','facade','toiture'].includes(o.categorie);
  for(const i in Oa)if(!Ob[i]){R.objets.supprimes.push(i);if(env(Oa[i]))R['6_enveloppe'].push('supprimé : '+i)}
  for(const i in Ob){const p=Oa[i],q=Ob[i];if(!p){R.objets.ajoutes.push(i);if(env(q))R['6_enveloppe'].push('ajouté : '+i);continue}
    if(!proche(p.boite,q.boite)||!proche(p.position,q.position))R[env(q)?'6_enveloppe':'2_geometrie_interne'].push(`déplacé ou redimensionné : ${i}`);
    else if(!eq(p.matieres,q.matieres)||p.triangles!==q.triangles)R['1_visuel'].push('apparence : '+i)}
  if(!eq(a('matieres').matieres,b('matieres').matieres))R['1_visuel'].push('définitions de matières modifiées');
  const ba=a('building'),bb=b('building');for(const k in bb.enveloppe)if(ba.enveloppe[k]!==bb.enveloppe[k])R['6_enveloppe'].push(`enveloppe.${k} : ${ba.enveloppe[k]} → ${bb.enveloppe[k]}`);
  for(const k of new Set([...Object.keys(ba.niveaux),...Object.keys(bb.niveaux)])){const p=ba.niveaux[k],q=bb.niveaux[k];if(!p||!q)R['6_enveloppe'].push(`niveau ${p?'supprimé':'ajouté'} : ${k}`);else if(p.sol!==q.sol)R['6_enveloppe'].push(`sol ${k} : ${p.sol} → ${q.sol}`)}
  for(const k of new Set([...Object.keys(ba.ouvertures),...Object.keys(bb.ouvertures)]))if(!eq(ba.ouvertures[k]?.rect,bb.ouvertures[k]?.rect))R['6_enveloppe'].push(`baie ${!ba.ouvertures[k]?'ajoutée':!bb.ouvertures[k]?'supprimée':'modifiée'} : ${k}`);
  for(const k of ['surfaces','obstacles','portes'])if(!eq(a('navigation')[k],b('navigation')[k]))R['3_collisions_navigation'].push(k+' : données modifiées');
  if(!eq(a('escaliers').escaliers,b('escaliers').escaliers))R['3_collisions_navigation'].push('escalier modifié');
  const Ia=par(a('interactions').interactions),Ib=par(b('interactions').interactions);for(const i in Ia)if(!Ib[i])R['4_interactions'].push('supprimée : '+i);else if(!eq(Ia[i],Ib[i]))R['4_interactions'].push('modifiée : '+i);for(const i in Ib)if(!Ia[i])R['4_interactions'].push('ajoutée : '+i);
  const Pa=par(a('ancres').ancres),Pb=par(b('ancres').ancres);for(const i in Pa){if(!Pb[i])R['5_ancres'].push('supprimée : '+i);else{const d=Math.hypot(...Pa[i].position.map((v,k)=>v-Pb[i].position[k]));if(d>.001)R['5_ancres'].push(`déplacée de ${d.toFixed(3)} m : ${i}`)}}for(const i in Pb)if(!Pa[i])R['5_ancres'].push('ajoutée : '+i);
  const Ea=par(a('entrees').entrees),Eb=par(b('entrees').entrees);for(const i in Ea)if(!Eb[i])X.push('entrée supprimée : '+i);
  const v=x=>semver(x).reduce((s,n)=>s*1e4+n,0);R.etapes=B.donnees['migrations/index.json'].migrations.filter(m=>v(m.vers)>v(R.de)&&v(m.vers)<=v(R.vers));
  // adaptations locales du village
  if(village){const f=path.join(village,'overrides.json');const refs=fs.existsSync(f)?lire(f).references||[]:[];R.references_cassees=refs.filter(i=>reg[i]?.statut!=='actif').map(i=>({id:i,remplacants:suite(i)}));R.references_a_revoir=refs.filter(i=>R['2_geometrie_interne'].concat(R['6_enveloppe'],R['5_ancres'],R['4_interactions']).some(t=>t.endsWith(': '+i)||t.endsWith('int-'+i)))}
  return R}
export const bloquant=R=>[...R.erreurs,...R['7_ruptures_contrat'],...(R.references_cassees||[]).map(r=>`référence locale cassée : ${r.id}${r.remplacants.length?' → '+r.remplacants.join(', '):' (aucun remplaçant)'}`)];
export const aAdapter=R=>[...R['6_enveloppe'],...R['5_ancres'].filter(t=>!t.startsWith('ajoutée'))];
if(import.meta.url===pathToFileURL(process.argv[1]).href){const o=process.argv.slice(2),opt=k=>{const i=o.indexOf(k);return i<0?null:o.splice(i,2)[1]},vi=opt('--village'),js=opt('--json');
  if(o.length<2){console.error('usage : comparer.mjs <ancienne> <nouvelle> [--village dossier] [--json fichier]');process.exit(1)}
  const R=comparer(o[0],o[1],vi);if(js)fs.writeFileSync(js,JSON.stringify(R,null,1));console.log(`${R.de} → ${R.vers}`);
  for(const k in R)if(Array.isArray(R[k])&&R[k].length){console.log(`\n${k.replace(/_/g,' ')} (${R[k].length})`);R[k].slice(0,25).forEach(t=>console.log('  -',typeof t=='string'?t:JSON.stringify(t)));if(R[k].length>25)console.log('  … voir --json')}
  console.log(`\nobjets ajoutés ${R.objets.ajoutes.length}, supprimés ${R.objets.supprimes.length}`);const n=bloquant(R),m=aAdapter(R);console.log(n.length?'INCOMPATIBLE sans migration :\n  - '+n.join('\n  - '):m.length?'Compatible, mais l’enveloppe ou les ancres ont bougé : adapter le village.':'Compatible.');process.exit(R.erreurs.length?1:n.length||m.length?2:0)}
