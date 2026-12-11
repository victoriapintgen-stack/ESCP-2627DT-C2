import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './patterns';
import { expect } from 'storybook/test';

const meta = { title: 'Actions/IconButton', component: IconButton, tags: ['autodocs'], render: (args) => <IconButton key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"selected": {"control": "boolean"}, "disabled": {"control": "boolean"}}, args: {"selected": false, "disabled": false} } satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const SelectedFavorite: Story = { args: {"selected": true} };
export const Disabled: Story = { args: {"disabled": true} };
export const ToggleFavorite: Story = { play: async ({ canvas, userEvent })=>{const button=canvas.getByRole('button',{name:'Favorite'});await userEvent.click(button);await expect(button).toHaveAttribute('aria-pressed','true');await userEvent.click(button);await expect(button).toHaveAttribute('aria-pressed','false');} };
