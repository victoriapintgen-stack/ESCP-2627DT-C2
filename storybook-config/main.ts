import type { StorybookConfig } from '@storybook/react-vite';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { mergeConfig } from 'vite';
import { artwork } from '../stories/fixtures';

// Keep the Figma-specific deployment plugins out of the Storybook build.
const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: { builder: {
    viteConfigPath: fileURLToPath(new URL('./isolated-vite.config.ts', import.meta.url)),
  } } },
  typescript: { reactDocgen: false },
  async viteFinal(config) {
    return mergeConfig(config, { plugins: [
      { name: 'gig-storybook-offline-assets', enforce: 'pre', transform(code, id) {
        if (id.split('?')[0].endsWith('/src/index.css')) {
          return code.replace(/@import url\([^;]*\);/g, '');
        }
        if (id.split('?')[0].endsWith('/src/App.tsx')) {
          return code.replace(/https:\/\/images\.unsplash\.com\/[^"\s]+/g, artwork);
        }
      } },
      tailwindcss(),
    ] });
  },
};
export default config;
