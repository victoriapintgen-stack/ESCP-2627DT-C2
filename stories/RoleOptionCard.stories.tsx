import type { Meta, StoryObj } from '@storybook/react-vite';
import { Roles } from './patterns';
import { expect } from 'storybook/test';

const meta = { title: 'Forms/RoleOptionCard', component: Roles, tags: ['autodocs'], parameters: { docs: { description: { component: "Direct application component." } } }, args: {} } satisfies Meta<typeof Roles>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const SelectMultiple: Story = {play: async ({ canvas, userEvent })=>{const a=canvas.getByRole('button',{name:/I ORGANIZE EVENTS/i});const b=canvas.getByRole('button',{name:/I OFFER SERVICES/i});await userEvent.click(a);await userEvent.click(b);await expect(a).toHaveAttribute('aria-pressed','true');await expect(b).toHaveAttribute('aria-pressed','true');}};
