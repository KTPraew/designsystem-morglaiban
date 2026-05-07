import type { Meta, StoryObj } from '@storybook/react'
import { Chip } from './Chip'

const meta: Meta<typeof Chip> = {
  title: 'Components/Chip',
  component: Chip,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'success', 'warning', 'error'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Chip>

export const Default: Story = {
  args: { children: 'Outpatient' },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Chip>Outpatient</Chip>
      <Chip variant="primary">Upcoming</Chip>
      <Chip variant="secondary">Health Check</Chip>
      <Chip variant="success">Confirmed</Chip>
      <Chip variant="warning">Action Required</Chip>
      <Chip variant="error">Cancelled</Chip>
    </div>
  ),
}

export const AppointmentList: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-80">
      {[
        { name: 'General Checkup', time: '10:30 · Dr. Somchai', status: 'success' as const, label: 'Confirmed' },
        { name: 'Blood Test', time: '14:00 · Lab A', status: 'warning' as const, label: 'Action Required' },
        { name: 'X-Ray', time: '09:00 · Radiology', status: 'error' as const, label: 'Cancelled' },
      ].map((item) => (
        <div
          key={item.name}
          className="flex items-center justify-between bg-surface border border-neutral-200 rounded-lg p-4"
        >
          <div>
            <p className="text-label-md text-neutral-900">{item.name}</p>
            <p className="text-caption text-neutral-500">{item.time}</p>
          </div>
          <Chip variant={item.status}>{item.label}</Chip>
        </div>
      ))}
    </div>
  ),
  parameters: { layout: 'centered' },
}
