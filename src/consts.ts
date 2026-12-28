export const SITE_TITLE = 'Pickleball Mania';
export const SITE_DESCRIPTION = 'Règles, technique et matériel de pickleball expliqués en français, pour débuter ou venir du tennis et du padel.';
export const SITE_URL = 'https://www.pickleballmania.fr';

export const LEGAL = {
  publisher: 'Willy Paul',
  status: 'entrepreneur individuel',
  email: 'contact@referencement-local.store',
};

export const CATEGORIES = {
  actualites: {
    label: 'Actualités',
    description: 'Circuit professionnel, classements et vie du pickleball en France, avec les sources.',
  },
  tests: {
    label: 'Avis',
    description: 'Des raquettes analysées sur leur fiche technique. Quand un modèle n\'a pas été essayé, c\'est écrit dès le début.',
  },
  conseils: {
    label: 'Conseils',
    description: 'Dink, kitchen, stratégie en double : des conseils concrets et des exercices pour progresser.',
  },
  equipement: {
    label: 'Guides matériel',
    description: 'Raquettes, balles, mousse ou nid d\'abeilles : les critères qui comptent avant d\'acheter, sans prix figés.',
  },
  debuter: {
    label: 'Débuter',
    description: 'Les règles, le terrain, le score et les premiers coups pour jouer votre première partie de pickleball.',
  },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
