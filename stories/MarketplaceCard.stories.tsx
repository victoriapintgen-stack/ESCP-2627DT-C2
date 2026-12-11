import type { Meta, StoryObj } from '@storybook/react-vite';
import { Marketplace } from './patterns';
import { expect } from 'storybook/test';

const meta = { title: 'Discovery/MarketplaceCard', component: Marketplace, tags: ['autodocs'], render: (args) => <Marketplace key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Direct application component." } } }, argTypes: {"saved": {"control": "boolean"}, "availability": {"control": "text"}, "image": {"control": "boolean"}}, args: {"saved": false, "availability": "Available now", "image": true} } satisfies Meta<typeof Marketplace>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Saved: Story = { args: {"saved": true} };
export const Unavailable: Story = { args: {"availability": "Unavailable"} };
export const NoImage: Story = { args: {"image": false} };
export const SaveListing: Story = { play: async ({ canvas, userEvent })=>{await userEvent.click(canvas.getByRole('button',{name:'Save listing'}));await expect(canvas.getByRole('button',{name:'Remove from saved'})).toHaveAttribute('aria-pressed','true');await expect(canvas.queryByRole('status')).not.toBeInTheDocument();} };
