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
      // One group per folder under src/content/docs/. Each group lists its pages itself
      // (ordered by `sidebar.order` in each page's frontmatter), so a section is added or
      // grown by adding files, without touching this config.
      sidebar: [
        { label: 'Start here', items: [{ autogenerate: { directory: 'start' } }] },
        { label: 'Policy', items: [{ autogenerate: { directory: 'policy' } }] },
        { label: 'Compliance profiles', items: [{ autogenerate: { directory: 'profiles' } }] },
        { label: 'lexcipher-openssl', items: [{ autogenerate: { directory: 'openssl' } }] },
        { label: 'lexcipher-java', items: [{ autogenerate: { directory: 'java' } }] },
        { label: 'Testing and performance', items: [{ autogenerate: { directory: 'testing' } }] },
        { label: 'Operations', items: [{ autogenerate: { directory: 'operations' } }] },
        { label: 'Decisions', collapsed: true, items: [{ autogenerate: { directory: 'decisions' } }] },
      ],
    }),
  ],
});
