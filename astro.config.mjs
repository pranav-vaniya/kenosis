import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
    site: 'https://pranav-vaniya.github.io',
    base: "/kenosis",
    integrations: [sitemap()],
});
