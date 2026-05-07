import type { Meta, StoryObj } from '@storybook/react'
import DesignSystemPage from '../components/DesignSystemPage/DesignSystemPage'

const meta: Meta<typeof DesignSystemPage> = {
  title: 'Design System/Overview',
  component: DesignSystemPage,
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
  },
}

export default meta
type Story = StoryObj<typeof DesignSystemPage>

export const Overview: Story = {}
