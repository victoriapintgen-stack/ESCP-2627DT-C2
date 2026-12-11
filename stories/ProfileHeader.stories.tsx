import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProfileHeader } from './patterns';

const meta = { title: 'Profile/ProfileHeader', component: ProfileHeader, tags: ['autodocs'], render: (args) => <ProfileHeader key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Isolated visual pattern adapted from the in-app GIG design-system reference; not a claim that the app uses this standalone wrapper." } } }, argTypes: {"photo": {"control": "boolean"}, "multiRole": {"control": "boolean"}}, args: {"photo": true, "multiRole": false} } satisfies Meta<typeof ProfileHeader>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const MissingPhoto: Story = { args: {"photo": false} };
export const MultipleRoles: Story = { args: {"multiRole": true} };
