import type { Meta, StoryObj } from '@storybook/react-vite';
import { AvailabilityBadge } from './patterns';

const meta = { title: 'Discovery/AvailabilityBadge', component: AvailabilityBadge, tags: ['autodocs'], render: (args) => <AvailabilityBadge key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"status": {"control": "text"}}, args: {"status": "AVAILABLE NOW"} } satisfies Meta<typeof AvailabilityBadge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Unavailable: Story = { args: {"status": "UNAVAILABLE"} };
export const Unknown: Story = { args: {"status": "UNKNOWN"} };
export const DateSpecific: Story = { args: {"status": "19 JAN 2027"} };
