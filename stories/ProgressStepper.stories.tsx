import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressStepper } from './patterns';

const meta = { title: 'Events/ProgressStepper', component: ProgressStepper, tags: ['autodocs'], render: (args) => <ProgressStepper key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"step": {"control": "select", "options": [1, 2, 3]}}, args: {"step": 2} } satisfies Meta<typeof ProgressStepper>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const FirstStep: Story = { args: {"step": 1} };
export const FinalStep: Story = { args: {"step": 3} };
