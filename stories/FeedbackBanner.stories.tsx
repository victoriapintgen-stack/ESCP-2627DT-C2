import type { Meta, StoryObj } from '@storybook/react-vite';
import { FeedbackBanner } from './patterns';

const meta = { title: 'Feedback/FeedbackBanner', component: FeedbackBanner, tags: ['autodocs'], render: (args) => <FeedbackBanner key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"state": {"control": "select", "options": ["success", "error", "loading", "info"]}}, args: {"state": "success"} } satisfies Meta<typeof FeedbackBanner>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Error: Story = { args: {"state": "error"} };
export const Loading: Story = { args: {"state": "loading"} };
export const Info: Story = { args: {"state": "info"} };
