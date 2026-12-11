import type { Meta, StoryObj } from '@storybook/react-vite';
import { Filters } from './patterns';
import { expect } from 'storybook/test';

const meta = { title: 'Discovery/FilterSheet', component: Filters, tags: ['autodocs'], render: (args) => <Filters key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Direct application component." } } }, argTypes: {"initialOpen": {"control": "boolean"}, "applied": {"control": "boolean"}}, args: {"initialOpen": true, "applied": false} } satisfies Meta<typeof Filters>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Closed: Story = { args: {"initialOpen": false} };
export const AppliedFilters: Story = { args: {"applied": true} };
export const ResetAndApply: Story = { args:{applied:true}, play: async ({ canvas, userEvent })=>{await userEvent.click(canvas.getByRole('button',{name:'RESET'}));await userEvent.click(canvas.getByRole('button',{name:'SHOW RESULTS'}));await expect(canvas.getByRole('status')).toHaveTextContent('All');} };
