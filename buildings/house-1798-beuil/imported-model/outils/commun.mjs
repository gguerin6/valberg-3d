// Outils sans dépendance (Node 18 ou plus). N'utilisent ni réseau ni moteur 3D.
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
export const lire=f=>JSON.parse(fs.readFileSync(f,'utf8'));
export const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export const lister=(d,r='')=>fs.readdirSync(path.join(d,r),{withFileTypes:true}).flatMap(e=>e.isDirectory()?lister(d,path.posix.join(r,e.name)):[path.posix.join(r,e.name)]).sort();
export const semver=v=>v.split('.').map(Number);
// sous-ensemble de JSON Schema utilisé par schemas/
export function valider(s,x,c='$'){const E=[],t=x===null?'null':Array.isArray(x)?'array':typeof x;
  if(s.type&&![].concat(s.type).includes(t))return[`${c} : ${t} au lieu de ${s.type}`];
  if(s.enum&&!s.enum.includes(x))E.push(`${c} : valeur « ${x} » inattendue`);if(s.pattern&&t=='string'&&!new RegExp(s.pattern).test(x))E.push(`${c} : « ${x} » mal formé`);
  if(t=='array'){if(s.minItems>x.length||s.maxItems<x.length)E.push(`${c} : ${x.length} éléments`);if(s.items)x.forEach((v,i)=>E.push(...valider(s.items,v,`${c}[${i}]`)))}
  if(t=='object'){for(const k of s.required||[])if(!(k in x))E.push(`${c} : « ${k} » manque`);for(const k in x){const q=s.properties?.[k]??(typeof s.additionalProperties=='object'?s.additionalProperties:null);if(q)E.push(...valider(q,x[k],`${c}.${k}`))}}
  return E}
export function glb(f){const b=fs.readFileSync(f);if(b.readUInt32LE(0)!==0x46546C67)throw Error('pas un GLB : '+f);if(b.readUInt32LE(8)!==b.length)throw Error('GLB tronqué : '+f);return JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8'))}
// empreinte globale : sha256 de la liste « sha256  chemin\n » triée ; le manifeste lui-même en est exclu
export const globale=F=>sha(Buffer.from([...F].sort((a,b)=>a.chemin<b.chemin?-1:1).map(f=>`${f.sha256}  ${f.chemin}\n`).join('')));
export function verifier(d){const E=[],A=[];let M;
  try{M=lire(path.join(d,'manifest.json'))}catch(e){return{erreurs:['manifest.json illisible : '+e.message],avertissements:A}}
  const vus=new Set(M.fichiers.map(f=>f.chemin));
  for(const f of M.fichiers){const p=path.join(d,f.chemin);if(!fs.existsSync(p)){E.push('fichier manquant : '+f.chemin);continue}const b=fs.readFileSync(p);if(b.length!==f.taille||sha(b)!==f.sha256)E.push('fichier modifié ou abîmé : '+f.chemin)}
  for(const f of lister(d))if(f!=='manifest.json'&&!vus.has(f))A.push('fichier hors manifeste : '+f);
  if(globale(M.fichiers)!==M.empreinte_globale)E.push('empreinte globale incorrecte');
  if(M.type_archive!=='integration')return{manifeste:M,erreurs:E,avertissements:A};
  const J={};for(const f of [...vus].filter(f=>f.startsWith('data/')||f==='contract.json'||f==='migrations/index.json'||f==='manifest.json')){try{J[f]=lire(path.join(d,f))}catch(e){E.push('JSON invalide : '+f);continue}
    const n=f==='migrations/index.json'?'migrations':path.basename(f,'.json'),s=path.join(d,'schemas',n+'.schema.json');if(fs.existsSync(s))E.push(...valider(lire(s),J[f]).slice(0,5).map(e=>f+' '+e))}
  E.push(...valider(lire(path.join(d,'schemas/manifest.schema.json')),M).map(e=>'manifest.json '+e));
  try{const g=glb(path.join(d,J['contract.json'].modeles.maison)),N=new Set(g.nodes.map(n=>n.extras?.id).filter(Boolean)),reg=J['data/identifiers.json'].identifiants;
    for(const o of J['data/objets.json'].objets)if(!N.has(o.id))E.push('objet absent du GLB : '+o.id);
    for(const c of Object.values(J['data/couches.json'].couches))for(const n of c.noeuds)if(!N.has(n))E.push('couche absente du GLB : '+n);
    for(const i of J['data/interactions.json'].interactions){if(!N.has(i.noeud))E.push('interaction sans nœud : '+i.id);if(!g.animations.some(a=>a.name==='ouvrir:'+i.objet))E.push('animation manquante : '+i.objet)}
    const actifs=new Set(Object.entries(reg).filter(([,v])=>v.statut==='actif').map(([k])=>k));
    for(const k of ['objets','pieces','interactions','ancres','entrees'])for(const o of J[`data/${k}.json`][k])if(!actifs.has(o.id))E.push('identifiant non enregistré : '+o.id);
    if(new Set([M.version_modele,J['contract.json'].versions.modele,g.asset.extras.version_modele]).size>1)E.push('versions incohérentes entre manifeste, contrat et GLB');
  }catch(e){E.push('contrôle croisé impossible : '+e.message)}
  return{manifeste:M,contrat:J['contract.json'],donnees:J,erreurs:E,avertissements:A}}
