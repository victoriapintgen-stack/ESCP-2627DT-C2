import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchField } from './patterns';
import { expect } from 'storybook/test';

const meta = { title: 'Inputs/SearchField', component: SearchField, tags: ['autodocs'], render: (args) => <SearchField key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Direct application component." } } }, argTypes: {"initialValue": {"control": "text"}}, args: {"initialValue": ""} } satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Filled: Story = { args: {"initialValue": "DJ"} };
export const TypeAndClear: Story = { play: async ({ canvas, userEvent }) => { const field=canvas.getByRole('textbox'); await userEvent.type(field,'Techno'); await expect(field).toHaveValue('Techno'); await userEvent.click(canvas.getByRole('button',{name:'Clear search'})); await expect(field).toHaveValue(''); } };
