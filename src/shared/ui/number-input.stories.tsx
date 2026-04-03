import type { Meta, StoryObj } from "@storybook/react-vite"
import { NumberInput } from "./number-input"

const meta: Meta<typeof NumberInput> = {
  title: "shared/NumberInput",
  component: NumberInput,
  argTypes: {
    label: { control: "text" },
    error: { control: "text" },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
}

export default meta

type Story = StoryObj<typeof NumberInput>

export const Default: Story = {
  args: {
    label: "Amount",
    placeholder: "Enter amount",
  },
}

export const WithError: Story = {
  args: {
    label: "Amount",
    placeholder: "Enter amount",
    error: "Amount must be positive",
  },
}

export const Disabled: Story = {
  args: {
    label: "Amount",
    disabled: true,
  },
}
