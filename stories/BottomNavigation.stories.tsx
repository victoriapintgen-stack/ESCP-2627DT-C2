import type { Meta, StoryObj } from '@storybook/react-vite';
import { Navigation } from './patterns';
import { expect } from 'storybook/test';

const meta = { title: 'Navigation/BottomNavigation', component: Navigation, tags: ['autodocs'], render: (args) => <Navigation key={JSON.stringify(args)} {...args} />, parameters: { docs: { description: { component: "Direct application component." } } }, argTypes: {"initialTab": {"control": "select", "options": ["home", "explore", "events", "gigs", "profile"]}}, args: {"initialTab": "home"} } satisfies Meta<typeof Navigation>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Explore: Story = { args: {"initialTab": "explore"} };
export const Events: Story = { args: {"initialTab": "events"} };
export const Gigs: Story = { args: {"initialTab": "gigs"} };
export const Profile: Story = { args: {"initialTab": "profile"} };
export const Navigate: Story = { play: async ({ canvas, userEvent })=>{await userEvent.click(canvas.getByRole('button',{name:'Explore'}));await expect(canvas.getByRole('button',{name:'Explore'})).toHaveAttribute('aria-current','page');} };
