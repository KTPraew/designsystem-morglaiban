import type { Meta, StoryObj } from '@storybook/react'
import { Card } from './Card'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  args: {
    children: (
      <div>
        <p className="text-headline-sm text-neutral-900">Upcoming Appointment</p>
        <p className="text-body-sm text-neutral-500 mt-1">Dr. Somchai Wiriyakul · General Medicine</p>
        <p className="text-body-sm text-neutral-700 mt-1">Wednesday, 14 May 2025 · 10:30</p>
      </div>
    ),
  },
}

export const Interactive: Story = {
  args: {
    interactive: true,
    children: (
      <div>
        <p className="text-headline-sm text-neutral-900">Lab Results Available</p>
        <p className="text-body-sm text-neutral-500 mt-1">Complete Blood Count · 7 May 2025</p>
      </div>
    ),
  },
}

export const Accent: Story = {
  args: {
    accent: true,
    children: (
      <div>
        <p className="text-label-md text-secondary-dark font-semibold">Health Tip</p>
        <p className="text-body-sm text-secondary-dark mt-1">
          Drink at least 8 glasses of water a day to support kidney function.
        </p>
      </div>
    ),
  },
}
