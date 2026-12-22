import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Collections de contenu. Le schéma est le garde-fou du contenu produit avec
 * l'aide d'une IA : un champ manquant ou mal formé fait échouer le build.
 *
 * Les identifiants (slugs) sont dérivés du nom de fichier et servent d'URL.
 */

const publishable = {
  title: z.string().min(5).max(120),
  /** Une ou deux phrases en texte brut : extrait des listes, résumé du flux Atom, balise meta. */
  description: z.string().min(20).max(300),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  /** Un brouillon n'est ni listé, ni publié, ni dans les flux. */
  draft: z.boolean().default(false),
  /** Accroche prête à poster sur LinkedIn (facultatif, générée sinon). */
  linkedin: z.string().max(1200).optional(),
};

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    ...publishable,
    /** Page pilier : visée SEO de fond, mise en avant sur l'accueil. */
    pilier: z.boolean().default(false),
  }),
});

const tutoriels = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tutoriels' }),
  schema: z.object({
    ...publishable,
    niveau: z.enum(['debutant', 'intermediaire', 'avance']),
    /** Langage principal du tutoriel. */
    langage: z.enum(['python', 'r', 'sql', 'autre']).default('python'),
    /** Identifiants des fiches de la collection datasets utilisées. */
    datasets: z.array(z.string()).default([]),
    /** Chemin du notebook source, relatif à la racine du dépôt. */
    notebook: z.string().optional(),
  }),
});

const formations = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/formations' }),
  schema: z.object({
    nom: z.string(),
    organisme: z.string(),
    url: z.url(),
    type: z.enum(['bootcamp', 'master', 'ingenieur', 'mastere-specialise', 'licence', 'mooc', 'certification', 'formation-continue', 'alternance']),
    modalite: z.enum(['presentiel', 'distanciel', 'hybride']),
    villes: z.array(z.string()).default([]),
    /** Durée lisible, par exemple « 9 semaines à temps plein ». Absente si l'organisme ne la publie pas. */
    duree: z.string().optional(),
    duree_semaines: z.number().int().positive().optional(),
    prix_eur: z.number().nonnegative().optional(),
    /**
     * Ce que représente `prix_eur`, tel que la page de l'organisme l'indique : `ttc`, `ht`, ou
     * `exonere` (organisme exonéré de TVA, HT = TTC). Absent : mention non précisée par l'organisme.
     */
    prix_mention: z.enum(['ttc', 'ht', 'exonere']).optional(),
    /** Taux de TVA en %, seulement s'il est publié par l'organisme : permet d'afficher HT et TTC. */
    tva_pct: z.number().min(0).max(100).optional(),
    cpf: z.boolean().optional(),
    niveau_entree: z.string().optional(),
    diplome: z.string().optional(),
    metiers: z.array(z.enum(['data-analyst', 'data-scientist', 'data-engineer', 'ml-engineer', 'ai-engineer', 'data-architect', 'autre'])).default([]),
    resume: z.string().min(20).max(600),
    /** Partenariat commercial déclaré : affiché comme tel, conformément à la charte. */
    partenaire: z.boolean().default(false),
    lien_partenaire: z.url().optional(),
    /** Date de dernière vérification des informations par un humain. */
    verifie_le: z.coerce.date().optional(),
    ajoute_le: z.coerce.date(),
  }),
});

const datasets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/datasets' }),
  schema: z.object({
    ...publishable,
    producteur: z.string(),
    url: z.url(),
    licence: z.string(),
    formats: z.array(z.string()).default([]),
    themes: z.array(z.string()).default([]),
    niveau: z.enum(['debutant', 'intermediaire', 'avance']),
    /** Ordre de grandeur du volume, lisible : « 1 Go par an », « 50 000 lignes ». */
    volume: z.string().optional(),
  }),
});

export const collections = { articles, tutoriels, formations, datasets };
