import type { Meta, StoryObj } from "@storybook/react-vite"
import { PasswordInput } from "./password-input"

const meta: Meta<typeof PasswordInput> = {
  title: "shared/PasswordInput",
  component: PasswordInput,
  argTypes: {
    label: { control: "text" },
    error: { control: "text" },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
}

export default meta

type Story = StoryObj<typeof PasswordInput>

export const Default: Story = {
  args: {
    label: "Password",
    placeholder: "Enter your password",
  },
}

export const WithError: Story = {
  args: {
    label: "Password",
    placeholder: "Enter your password",
    error: "Password must be at least 8 characters",
  },
}

export const Disabled: Story = {
  args: {
    label: "Password",
    placeholder: "Enter your password",
    disabled: true,
  },
}
