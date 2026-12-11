import type { Meta, StoryObj } from '@storybook/react-vite';
import { Featured } from './patterns';

const meta = { title: 'Discovery/ProviderCard', component: Featured, tags: ['autodocs'], render: (args) => <Featured key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Direct application component." } } }, argTypes: {"saved": {"control": "boolean"}, "variant": {"control": "select", "options": ["DJ", "Venue", "No image"]}}, args: {"saved": false, "variant": "DJ"} } satisfies Meta<typeof Featured>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Venue: Story = { args: {"variant": "Venue"} };
export const Saved: Story = { args: {"saved": true} };
export const NoMedia: Story = { args: {"variant": "No image"} };
