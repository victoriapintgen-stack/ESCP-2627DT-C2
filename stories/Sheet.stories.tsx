import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sheet } from './patterns';

const meta = { title: 'Overlays/Sheet', component: Sheet, tags: ['autodocs'], render: (args) => <Sheet key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"initialOpen": {"control": "boolean"}}, args: {"initialOpen": false} } satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Open: Story = { args: {"initialOpen": true} };
