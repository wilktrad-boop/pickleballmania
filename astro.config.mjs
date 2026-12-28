// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// Liens Amazon : toujours marqués comme sponsorisés, quel que soit l'article.
function rehypeAffiliate() {
	const walk = (node) => {
		if (node.tagName === 'a' && /^https:\/\/(www\.)?(amazon\.|amzn\.)/.test(node.properties?.href ?? '')) {
			node.properties.rel = ['sponsored', 'nofollow', 'noopener'];
			node.properties.target = '_blank';
		}
		node.children?.forEach(walk);
	};
	return walk;
}

export default defineConfig({
	site: 'https://www.pickleballmania.fr',
	output: 'static',
	trailingSlash: 'always',
	adapter: vercel(),
	integrations: [mdx(), sitemap()],
	markdown: { rehypePlugins: [rehypeAffiliate] },
	vite: {
		plugins: [tailwindcss()],
	},
});
