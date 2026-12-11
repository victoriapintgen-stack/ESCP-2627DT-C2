import type { Preview } from '@storybook/react-vite';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/inter/900.css';
import '../src/index.css';
import './storybook.css';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'todo' },
    viewport: { options: {
      gigMobile: { name: 'GIG mobile · 390 × 844', styles: { width: '390px', height: '844px' } },
      smallMobile: { name: 'Small mobile · 320 × 720', styles: { width: '320px', height: '720px' } },
      desktop: { name: 'Desktop · 1280 × 900', styles: { width: '1280px', height: '900px' } },
    } },
    docs: { description: { component: 'GIG design system · ESCP Digital Transformation. Fictional demonstration content only.' } },
  },
  decorators: [(Story) => <div className="gig-story-shell"><Story /></div>],
};
export default preview;
