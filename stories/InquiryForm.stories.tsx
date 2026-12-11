import type { Meta, StoryObj } from '@storybook/react-vite';
import { Inquiry } from './patterns';
import { expect } from 'storybook/test';

const meta = { title: 'Forms/InquiryForm', component: Inquiry, tags: ['autodocs'], parameters: { docs: { description: { component: "Direct application component." } } }, args: {} } satisfies Meta<typeof Inquiry>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const LocalConfirmation: Story = {play: async ({ canvas, userEvent })=>{await userEvent.type(canvas.getByLabelText('YOUR NAME'),'Demo User');await userEvent.type(canvas.getByLabelText('EMAIL'),'demo@example.invalid');const date=canvas.getByLabelText('EVENT DATE') as HTMLInputElement; await userEvent.type(date,'2027-01-19');await userEvent.selectOptions(canvas.getByLabelText('EVENT TYPE'),'Club night');await userEvent.type(canvas.getByLabelText('MESSAGE'),'Fictional demonstration inquiry for coursework only.');await userEvent.click(canvas.getByRole('button',{name:/REVIEW DEMO INQUIRY/i}));await expect(canvas.getByText('Demo inquiry only — no message was sent.')).toBeInTheDocument();}};
