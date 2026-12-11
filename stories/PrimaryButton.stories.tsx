import type { Meta, StoryObj } from '@storybook/react-vite';
import { PrimaryButton } from './patterns';

const meta = { title: 'Actions/PrimaryButton', component: PrimaryButton, tags: ['autodocs'], render: (args) => <PrimaryButton key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"state": {"control": "select", "options": ["Default", "Pressed", "Disabled", "Loading", "Success", "Error"]}, "label": {"control": "text"}}, args: {"state": "Default", "label": "Explore services"} } satisfies Meta<typeof PrimaryButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Pressed: Story = { args: {"state": "Pressed"} };
export const Disabled: Story = { args: {"state": "Disabled"} };
export const Loading: Story = { args: {"state": "Loading"} };
export const Success: Story = { args: {"state": "Success"} };
export const Error: Story = { args: {"state": "Error"} };
