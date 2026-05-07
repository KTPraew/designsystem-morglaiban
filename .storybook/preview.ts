import type { Preview } from '@storybook/react'
import '../src/app/globals.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'neutral',
      values: [
        { name: 'neutral', value: '#f5f7fa' },
        { name: 'white', value: '#ffffff' },
        { name: 'dark', value: '#1a2332' },
      ],
    },
    nextjs: {
      appDirectory: true,
    },
  },
}

export default preview
