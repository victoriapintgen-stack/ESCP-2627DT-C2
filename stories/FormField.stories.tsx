import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from './patterns';

const meta = { title: 'Forms/FormField', component: FormField, tags: ['autodocs'], render: (args) => <FormField key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"state": {"control": "select", "options": ["Default", "Error", "Disabled"]}, "kind": {"control": "select", "options": ["Text", "Date", "Select"]}}, args: {"state": "Default", "kind": "Text"} } satisfies Meta<typeof FormField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Invalid: Story = { args: {"state": "Error"} };
export const Disabled: Story = { args: {"state": "Disabled"} };
export const Date: Story = { args: {"kind": "Date"} };
export const Select: Story = { args: {"kind": "Select"} };
