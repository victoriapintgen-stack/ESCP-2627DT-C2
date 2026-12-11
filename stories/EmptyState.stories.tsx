import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmptyState } from '../src/App';

const meta = { title: 'Feedback/EmptyState', component: EmptyState, tags: ['autodocs'], parameters: { docs: { description: { component: "Direct application component." } } }, argTypes: {"title": {"control": "text"}, "text": {"control": "text"}}, args: {"title": "Nothing here yet", "text": "Adjust your filters or create the first item."} } satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const NoSavedItems: Story = { args: {"title": "No saved items", "text": "Save a provider to find it here."} };
