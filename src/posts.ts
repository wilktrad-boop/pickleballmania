import { getCollection } from 'astro:content';

// Les brouillons (draft: true) se voient en local, jamais dans la version publiée.
export const getPosts = () => getCollection('blog', (p) => import.meta.env.DEV || !p.data.draft);
