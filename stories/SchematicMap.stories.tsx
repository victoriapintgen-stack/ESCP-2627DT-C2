import type { Meta, StoryObj } from '@storybook/react-vite';
import { SchematicMap } from './patterns';

const meta = { title: 'Map/SchematicMap', component: SchematicMap, tags: ['autodocs'], parameters: { docs: { description: { component: "Direct application component." } } }, args: {} } satisfies Meta<typeof SchematicMap>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
