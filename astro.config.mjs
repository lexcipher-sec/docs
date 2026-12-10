// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

// Published at https://lexcipher-sec.github.io/docs/ (GitHub Pages, .github/workflows/docs.yml).
export default defineConfig({
  site: 'https://lexcipher-sec.github.io',
  base: '/docs',
  integrations: [
    starlight({
      title: 'lexcipher docs',
      description:
        'How every piece of lexcipher works, how to run it, and the decision behind each design choice.',
      logo: { src: './src/assets/lexcipher-owl.svg', alt: 'lexcipher' },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/lexcipher-sec' }],
      editLink: { baseUrl: 'https://github.com/lexcipher-sec/docs/edit/main/' },
      lastUpdated: true,
      customCss: ['./src/styles/lexcipher.css'],
      // Every internal link and anchor is checked at build time: a broken link fails the build.
      plugins: [starlightLinksValidator()],
      sidebar: [
        {
          label: 'Start here',
          items: [{ slug: 'start/what-is-lexcipher' }, { slug: 'start/about-these-docs' }],
        },
      ],
    }),
  ],
});
