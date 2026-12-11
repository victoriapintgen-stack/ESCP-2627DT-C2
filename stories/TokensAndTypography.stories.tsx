import type { Meta, StoryObj } from '@storybook/react-vite';
import { Foundations } from './patterns';

const meta = { title: 'Foundations/TokensAndTypography', component: Foundations, tags: ['autodocs'], parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, args: {} } satisfies Meta<typeof Foundations>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
