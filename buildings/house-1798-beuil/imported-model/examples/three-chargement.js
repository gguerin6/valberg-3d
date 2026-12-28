// EXEMPLE (three.js). À adapter : le village peut utiliser un autre moteur. Aucune dépendance à l'interface de l'application d'origine.
// Reçoit SA scène et SES classes three : n'introduit pas de second moteur de rendu.
export async function chargerMaison({THREE, GLTFLoader, base, placement, profil = 'maison_complete', masquer = null, lumierePrecalculee = false}) {
  const json = f => fetch(base + f).then(r => { if (!r.ok) throw Error(f); return r.json(); });
  const [contrat, couches, inter] = await Promise.all([json('contract.json'), json('data/couches.json'), json('data/interactions.json')]);
  const gltf = await new GLTFLoader().loadAsync(base + contrat.modeles.maison);
  const racine = new THREE.Group(); racine.name = contrat.batiment.id; racine.add(gltf.scene);
  // Seule transformation à régler : placement.json (jamais les objets un par un)
  const [x, y, z] = placement.position; racine.position.set(x, y, z);
  racine.rotation.y = THREE.MathUtils.degToRad(placement.rotation_y_deg || 0); racine.scale.setScalar(placement.echelle || 1);
  const parId = {}; gltf.scene.traverse(o => { if (o.userData.id) parId[o.userData.id] = o; });
  const couche = (nom, visible) => { for (const n of couches.couches[nom].noeuds) if (parId[n]) parId[n].visible = visible; };
  // Neige et abords de démonstration sont dans le fichier : le profil dit quoi masquer ('maison_hiver' garde la neige de la maison)
  (masquer ?? couches.profils[profil].masquer).forEach(c => couche(c, false));
  // Portes : une animation glTF par vantail, « ouvrir:<id> »
  const mixer = new THREE.AnimationMixer(gltf.scene), portes = {};
  for (const i of inter.interactions) {
    const clip = gltf.animations.find(a => a.name === 'ouvrir:' + i.objet); if (!clip) continue;
    const act = mixer.clipAction(clip); act.loop = THREE.LoopOnce; act.clampWhenFinished = true;
    portes[i.id] = {def: i, ouverte: false, regler(ouvrir, instantane = false) {
      this.ouverte = ouvrir; act.paused = false; act.enabled = true; act.timeScale = ouvrir ? 1 : -1;
      act.time = instantane ? (ouvrir ? clip.duration : 0) : (ouvrir ? Math.min(act.time, clip.duration) : (act.time || clip.duration)); act.play();
      if (instantane) mixer.update(0);
      const l = portes[i.liee_a]; if (l && l.ouverte !== ouvrir) l.regler(ouvrir, instantane);
    }};
  }
  for (const p of Object.values(portes)) if (p.def.etat_par_defaut === 'ouvert') p.regler(true, true);
  if (lumierePrecalculee) await appliquerLumiere(THREE, gltf.scene, base, contrat);
  return {racine, parId, couche, portes, maj: dt => mixer.update(dt),
    dispose() { racine.removeFromParent(); racine.traverse(o => { if (o.isMesh) { o.geometry.dispose(); for (const m of [].concat(o.material)) { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); } } }); }};
}
// Lumière précalculée facultative (ambiance d'origine, figée en journée). irradiance = π × 4 × valeur linéaire.
async function appliquerLumiere(THREE, scene, base, contrat) {
  const tl = new THREE.TextureLoader(), cartes = {}, mats = {};
  const carte = n => cartes[n] ??= tl.loadAsync(base + contrat.lumiere.cartes[n]).then(t => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.channel = 1; return t; });
  const taches = []; scene.traverse(o => { if (o.isMesh && !o.material.transparent) taches.push(o); });
  for (const o of taches) {
    const lm = o.geometry.userData.lightmap ?? o.userData.lightmap, vl = o.geometry.getAttribute('_lumiere'); if (!lm && !vl) continue;
    const k = o.material.uuid + (lm || 'v');
    if (!mats[k]) { const m = mats[k] = o.material.clone();
      if (lm) { m.lightMap = await carte(lm); m.lightMapIntensity = 4 * Math.PI; }
      else m.onBeforeCompile = s => {
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 _lumiere;varying vec3 vLum;').replace('#include <project_vertex>', '#include <project_vertex>\nvLum=_lumiere.rgb;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLum;').replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\nirradiance+=vLum*vLum*4.*PI;');
      };
    }
    o.material = mats[k];
  }
}
