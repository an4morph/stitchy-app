import type { Meta, StoryObj } from "@storybook/react-vite"
import { TextInput } from "./text-input"

const meta: Meta<typeof TextInput> = {
  title: "shared/TextInput",
  component: TextInput,
  argTypes: {
    label: { control: "text" },
    error: { control: "text" },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
}

export default meta

type Story = StoryObj<typeof TextInput>

export const Default: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
  },
}

export const WithError: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
    error: "Username is required",
  },
}

export const Disabled: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
    disabled: true,
  },
}

export const WithoutLabel: Story = {
  args: {
    placeholder: "No label input",
  },
}
