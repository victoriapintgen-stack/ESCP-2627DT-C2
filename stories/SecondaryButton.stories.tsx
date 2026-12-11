import type { Meta, StoryObj } from '@storybook/react-vite';
import { SecondaryButton } from './patterns';

const meta = { title: 'Actions/SecondaryButton', component: SecondaryButton, tags: ['autodocs'], render: (args) => <SecondaryButton key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"disabled": {"control": "boolean"}}, args: {"disabled": false} } satisfies Meta<typeof SecondaryButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Disabled: Story = { args: {"disabled": true} };
