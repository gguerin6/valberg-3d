// Valberg rue par rue : chaque secteur écrit ses ajouts dans va_s?_d.js ; tout est réuni ici et ajouté aux listes du jeu.
// cotes {mb:[côtés]} ; apres [[mb existant, fonction]] ; sap, feu, haie, sans, abs, ess, para, massif (feuillus.js) ; parvis, peignes, garees, traits, couleurs (parvis.js) ; zebres (place_sol.js) ;
// devant (devant.js) ; grav (solete.js) ; pousse [[voie,[[abscisse,décalage],…]]] (degage.js) ; panneaux, sanspan [x,z] (signal.js)
import{D as a}from'./va_sa_d.js';import{D as b}from'./va_sb_d.js';import{D as c}from'./va_sc_d.js';import{D as d}from'./va_sd_d.js';import{D as e}from'./va_se_d.js';import{D as f}from'./va_sf_d.js';import{D as g}from'./va_sg_d.js';import{D as h}from'./va_sh_d.js';import{D as i}from'./va_si_d.js';import{D as j}from'./va_sj_d.js';import{D as k}from'./va_sk_d.js';import{D as l}from'./va_sl_d.js';
const S=[a,b,c,d,e,f,g,h,i,j,k,l];
export const sect=k=>S.flatMap(d=>d[k]??[]),COT=Object.assign({},...S.map(d=>d.cotes??{}));
