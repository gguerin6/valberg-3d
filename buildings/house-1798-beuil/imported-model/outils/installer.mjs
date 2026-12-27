// Installe ou met à jour la maison dans le village, sans toucher aux adaptations locales.
//   node outils/installer.mjs <archive décompressée> <village/buildings/house-1798-beuil> [--accepter]
//   node outils/installer.mjs --retour <village/buildings/house-1798-beuil>
// --accepter : poursuivre malgré un diagnostic, une fois le village adapté.
import {lire,verifier} from './commun.mjs';import {comparer,bloquant,aAdapter} from './comparer.mjs';import fs from 'node:fs';import path from 'node:path';
const o=process.argv.slice(2),ok=o.includes('--accepter'),a=o.filter(x=>!x.startsWith('--'));const ecrire=(f,d)=>fs.writeFileSync(f,JSON.stringify(d,null,1)+'\n');
if(o.includes('--retour')){const d=a[0],p=path.join(d,'previous-model'),i=path.join(d,'imported-model');if(!d||!fs.existsSync(p)){console.error('Aucune version précédente conservée.');process.exit(1)}
  const t=i+'.tmp';fs.renameSync(i,t);fs.renameSync(p,i);fs.renameSync(t,p);const m=lire(path.join(i,'manifest.json'));ecrire(path.join(d,'installed-version.json'),info(m));console.log('Retour à la version',m.version_modele,': les données de generated/ sont à régénérer.');process.exit(0)}
function info(m){return{batiment:m.batiment,version_modele:m.version_modele,version_schema:m.version_schema,version_contrat:m.version_contrat,revision_modele:m.revision_modele,empreinte_globale:m.empreinte_globale,installe_le:new Date().toISOString()}}
const [src,d]=a;if(!src||!d){console.error('usage : installer.mjs <archive> <dossier du bâtiment> [--accepter] | --retour <dossier>');process.exit(1)}
const N=verifier(src);if(N.erreurs.length){console.error('Archive refusée :\n  - '+N.erreurs.join('\n  - '));process.exit(1)}
const imp=path.join(d,'imported-model'),neuf=imp+'.new',prev=path.join(d,'previous-model');
if(fs.existsSync(imp)){const R=comparer(imp,src,d);fs.mkdirSync(path.join(d,'generated'),{recursive:true});ecrire(path.join(d,'generated','diagnostic-mise-a-jour.json'),R);
  const x=[...bloquant(R),...aAdapter(R)];if(x.length&&!ok){console.error(`Mise à jour ${R.de} → ${R.vers} suspendue, rien n’a été modifié. À traiter :\n  - ${x.slice(0,30).join('\n  - ')}\nDétail : generated/diagnostic-mise-a-jour.json. Relancer avec --accepter une fois le village adapté.`);process.exit(2)}
  if(R.erreurs.length){console.error('La version installée a été modifiée localement : '+R.erreurs.slice(0,5).join(' ; ')+'\nDéplacer ces changements dans overrides.json ou integration/.');if(!ok)process.exit(2)}}
fs.mkdirSync(d,{recursive:true});fs.rmSync(neuf,{recursive:true,force:true});fs.cpSync(src,neuf,{recursive:true});
if(verifier(neuf).erreurs.length){console.error('Copie incomplète.');process.exit(1)}
if(fs.existsSync(imp)){fs.rmSync(prev,{recursive:true,force:true});fs.renameSync(imp,prev)}fs.renameSync(neuf,imp);ecrire(path.join(d,'installed-version.json'),info(N.manifeste));
const p=path.join(d,'placement.json');if(!fs.existsSync(p))ecrire(p,{batiment:N.manifeste.batiment,position:[0,0,0],rotation_y_deg:0,echelle:1,_note:'À RÉGLER : position de l’origine de la maison (angle sud-ouest, sol du garage) dans le monde du village.'});
const v=path.join(d,'overrides.json');if(!fs.existsSync(v))ecrire(v,{references:[],_note:'Lister ici chaque identifiant du modèle utilisé par le village : la mise à jour préviendra s’il disparaît.'});
console.log(`Version ${N.manifeste.version_modele} installée. placement.json, overrides.json et integration/ sont conservés.`);
