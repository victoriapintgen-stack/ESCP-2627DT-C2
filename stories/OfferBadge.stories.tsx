import type { Meta, StoryObj } from '@storybook/react-vite';
import { OfferBadge } from './patterns';

const meta = { title: 'Discovery/OfferBadge', component: OfferBadge, tags: ['autodocs'], render: (args) => <OfferBadge key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"status": {"control": "text"}}, args: {"status": "URGENT"} } satisfies Meta<typeof OfferBadge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const ShortNotice: Story = { args: {"status": "LAST MINUTE"} };
export const Expired: Story = { args: {"status": "EXPIRED"} };
