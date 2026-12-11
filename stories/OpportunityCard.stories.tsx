import type { Meta, StoryObj } from '@storybook/react-vite';
import { OpportunityDemo } from './patterns';

const meta = { title: 'Discovery/OpportunityCard', component: OpportunityDemo, tags: ['autodocs'], render: (args) => <OpportunityDemo key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Direct application component." } } }, argTypes: {"saved": {"control": "boolean"}, "urgency": {"control": "text"}}, args: {"saved": false, "urgency": "OPEN"} } satisfies Meta<typeof OpportunityDemo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Urgent: Story = { args: {"urgency": "URGENT"} };
export const Saved: Story = { args: {"saved": true} };
export const Expired: Story = { args: {"urgency": "EXPIRED"} };
