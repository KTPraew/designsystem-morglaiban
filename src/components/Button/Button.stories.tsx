import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: { variant: 'primary', children: 'Book Appointment' },
}

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'View Records' },
}

export const Ghost: Story = {
  args: { variant: 'ghost', children: 'Cancel' },
}

export const Danger: Story = {
  args: { variant: 'danger', children: 'Cancel Appointment' },
}

export const Disabled: Story = {
  args: { variant: 'primary', children: 'Submit', disabled: true },
}

export const FullWidth: Story = {
  args: { variant: 'primary', children: 'Book Appointment', fullWidth: true },
  parameters: { layout: 'padded' },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-64">
      <Button variant="primary">Book Appointment</Button>
      <Button variant="secondary">View Records</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Cancel Appointment</Button>
      <Button variant="primary" disabled>Disabled</Button>
    </div>
  ),
  parameters: { layout: 'centered' },
}
