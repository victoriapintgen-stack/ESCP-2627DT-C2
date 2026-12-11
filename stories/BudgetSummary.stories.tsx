import type { Meta, StoryObj } from '@storybook/react-vite';
import { BudgetSummary } from './patterns';

const meta = { title: 'Events/BudgetSummary', component: BudgetSummary, tags: ['autodocs'], render: (args) => <BudgetSummary key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"allocated": {"control": "number"}}, args: {"allocated": 8400} } satisfies Meta<typeof BudgetSummary>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const OverBudget: Story = { args: {"allocated": 10500} };
export const Balanced: Story = { args: {"allocated": 10000} };
