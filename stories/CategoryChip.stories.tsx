import type { Meta, StoryObj } from '@storybook/react-vite';
import { CategoryChip } from './patterns';
import { expect } from 'storybook/test';

const meta = { title: 'Inputs/CategoryChip', component: CategoryChip, tags: ['autodocs'], render: (args) => <CategoryChip key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"selected": {"control": "boolean"}, "disabled": {"control": "boolean"}}, args: {"selected": false, "disabled": false} } satisfies Meta<typeof CategoryChip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Selected: Story = { args: {"selected": true} };
export const Disabled: Story = { args: {"disabled": true} };
export const SelectCategory: Story = { play: async ({ canvas, userEvent })=>{const button=canvas.getByRole('button',{name:'Venues'});await userEvent.click(button);await expect(button).toHaveAttribute('aria-pressed','true');} };
