import type { Meta, StoryObj } from "@storybook/react-vite"
import { Checkbox } from "./checkbox"

const meta: Meta<typeof Checkbox> = {
  title: "shared/Checkbox",
  component: Checkbox,
  argTypes: {
    label: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
  },
}

export default meta

type Story = StoryObj<typeof Checkbox>

export const Default: Story = {
  args: {
    label: "Remember me",
  },
}

export const WithError: Story = {
  args: {
    label: "I agree to terms",
    error: "You must agree to continue",
  },
}

export const Disabled: Story = {
  args: {
    label: "Disabled checkbox",
    disabled: true,
  },
}

export const WithoutLabel: Story = {
  args: {},
}
