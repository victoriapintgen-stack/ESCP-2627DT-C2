import type { Meta, StoryObj } from '@storybook/react-vite';
import { MapPreview } from './patterns';

const meta = { title: 'Map/MapPreviewCard', component: MapPreview, tags: ['autodocs'], render: (args) => <MapPreview key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"selected": {"control": "boolean"}, "saved": {"control": "boolean"}}, args: {"selected": true, "saved": false} } satisfies Meta<typeof MapPreview>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const NoSelection: Story = { args: {"selected": false} };
export const Saved: Story = { args: {"saved": true} };
