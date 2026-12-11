import type { Meta, StoryObj } from '@storybook/react-vite';
import { TopBar } from '../src/App';

const meta = { title: 'Navigation/AppHeader', component: TopBar, tags: ['autodocs'], parameters: { docs: { description: { component: "Direct application component." } } }, args: {} } satisfies Meta<typeof TopBar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
