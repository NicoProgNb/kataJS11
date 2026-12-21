/* ═══════════════════════════════════════════════════════════
   KATA JS 7 — L'inventaire de La Remise
   ───────────────────────────────────────────────────────────
   Écris le corps des fonctions ci-dessous, dans l'ordre.
   Lance `npm test` pour voir où tu en es.
   Ne modifie ni donnees.js, ni kata.test.js.
   ═══════════════════════════════════════════════════════════ */


// ─── 1 ─── Renvoie un tableau contenant seulement les libellés des objets.
export function listerLibelles(objets) {
   return objets.map((objet) => objet.libelle);
}


// ─── 2 ─── Renvoie les objets dont le statut correspond à celui demandé.
export function filtrerParStatut(objets, statut) {
   return objets.filter((objet) => objet.statut === statut);
}


// ─── 3 ─── Renvoie l'objet qui porte cet id.
//           S'il n'existe pas, renvoie null.
export function trouverParId(objets, id) {
   return objets.find((objet) => objet.id === id) ?? null;
}


// ─── 4 ─── Renvoie le poids total de tous les objets, arrondi à une décimale.
export function poidsTotal(objets) {
   const total = objets.reduce((somme, objet) => somme + objet.poidsKg, 0);
   return Math.round(total * 10) / 10;
}


// ─── BONUS A ─── Renvoie un objet qui compte les objets par statut.
//                 Forme attendue : { en_rayon: 3, vendu: 3, ... }
export function compterParStatut(objets) {
   return objets.reduce((compte, objet) => {
      compte[objet.statut] = (compte[objet.statut] ?? 0) + 1;
      return compte;
   }, {})
}


// ─── BONUS B ─── Renvoie les objets triés du plus cher au moins cher,
//                 SANS modifier le tableau d'origine.
export function trierParPrix(objets) {
   return [...objets].sort((a, b) => b.prix - a.prix);
}


// QUESTION : 
// 
// "Regarde les fonctions 2 et 3.
// > Quand rien ne correspond, l'une renvoie un tableau vide et l'autre renvoie null."

// Si aucun objet n'a le statut recherché, [] correspond à une réponse vrai et utilisable.
// Si aucun objet ne correspont à l'id demandé, la ressource n'existe pas. null peut servir dans un msg d'erreur que l'on créera. 

// COMMENTAIRES :
// 
// La question bonus A m'a posé soucis dans sa compréhension et donc dans sa mise en place. Elle est très proche de la fonction 4 et je pense que je pourrai me permettre de pratiquer plus la méthode array.reduce(). 