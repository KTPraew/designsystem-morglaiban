import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './Input'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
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
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: { label: 'Full Name', placeholder: 'Enter your full name' },
}

export const Required: Story = {
  args: {
    label: 'Phone Number',
    placeholder: '+66 8X XXX XXXX',
    type: 'tel',
    required: true,
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Date of Birth',
    placeholder: 'DD/MM/YYYY',
    helperText: 'Enter as shown on your ID card.',
  },
}

export const WithError: Story = {
  args: {
    label: 'HN Number',
    placeholder: 'Enter HN number',
    error: 'HN number not found. Please check and try again.',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Patient ID',
    value: 'PT-2024-00123',
    disabled: true,
  },
}
