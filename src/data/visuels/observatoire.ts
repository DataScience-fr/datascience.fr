/** Métadonnées du visuel « offres et demandeurs » de l'accueil, calculées sur les données de l'observatoire. */
import { metiers, valeur, derniere, nf } from '../../lib/observatoire';

const FR = 'NAT:FR';
const pOff = derniere('offres');
const pDem = derniere('demandeurs');

/** Les quatre métiers qui comptent le plus d'offres sur douze mois. */
export const barres = metiers
  .map((m) => ({
    nom: m.libelle,
    offres: valeur(m.code, FR, 'offres', 'TOFF-CUMUL12MOIS', pOff) ?? 0,
    demandeurs: valeur(m.code, FR, 'demandeurs', 'ABC', pDem) ?? 0,
  }))
  .sort((a, b) => b.offres - a.offres)
  .slice(0, 4);

const tete = barres[0];
export const meta = {
  id: 'observatoire-offres-demandeurs',
  titre: 'Offres d’emploi sur douze mois et demandeurs inscrits, pour les métiers data qui recrutent le plus',
  chiffre: `${nf(tete.offres)} offres`,
  chiffre_legende: `pour ${nf(tete.demandeurs)} demandeurs inscrits : ${tete.nom.toLowerCase()}`,
  source: 'France Travail, API Marché du travail ; observatoire de datascience.fr, mis à jour chaque trimestre',
  lien: '/observatoire',
  lien_texte: 'Voir l’observatoire des métiers de la data',
};
