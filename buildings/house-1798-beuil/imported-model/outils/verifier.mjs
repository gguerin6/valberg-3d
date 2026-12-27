// node outils/verifier.mjs [dossier de l'archive décompressée]
import {verifier} from './commun.mjs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const d=process.argv[2]||path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),r=verifier(d);
r.avertissements.forEach(a=>console.log('avertissement :',a));r.erreurs.forEach(e=>console.error('ERREUR :',e));
if(r.manifeste)console.log(`${r.manifeste.batiment} ${r.manifeste.version_modele} (${r.manifeste.type_archive}), ${r.manifeste.fichiers.length} fichiers :`,r.erreurs.length?r.erreurs.length+' erreur(s)':'intègre');
process.exit(r.erreurs.length?1:0);
