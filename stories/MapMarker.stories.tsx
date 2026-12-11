import type { Meta, StoryObj } from '@storybook/react-vite';
import { MapMarker } from './patterns';
import { expect } from 'storybook/test';

const meta = { title: 'Map/MapMarker', component: MapMarker, tags: ['autodocs'], render: (args) => <MapMarker key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"selected": {"control": "boolean"}}, args: {"selected": false} } satisfies Meta<typeof MapMarker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Selected: Story = { args: {"selected": true} };
export const SelectPin: Story = {play: async ({ canvas, userEvent })=>{const button=canvas.getByRole('button',{name:'Demo venue 2'});await userEvent.click(button);await expect(button).toHaveAttribute('aria-pressed','true');}};
