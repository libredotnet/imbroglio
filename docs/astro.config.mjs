// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import icon from 'astro-icon';

export default defineConfig({
	site: 'https://libredotnet.github.io',
	base: '/imbroglio',
	integrations: [
		starlight({
			title: 'Imbroglio',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/libredotnet/imbroglio' }],
	        components: {
				Header: './src/components/overrides/Header.astro',
	    	},
			logo: {
    			src: './src/assets/logo.svg',
    			replacesTitle: true,
  			},
			sidebar: [
				{
					label: 'Guides',
					items: [{ autogenerate: { directory: 'guides' } }],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
				{
					label: 'Help',
					items: [{ autogenerate: { directory: 'help' } }],
				},
				{
					label: 'Documentation',
					items: [{ autogenerate: { directory: 'documentation' } }],
				},
				{
					label: 'Developers',
					items: [{ autogenerate: { directory: 'developers' } }],
				},
			],
		}),
		icon(),
	],
});
