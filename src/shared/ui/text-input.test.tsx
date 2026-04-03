import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi } from "vitest"
import { TextInput } from "./text-input"

describe("TextInput", () => {
  it("renders with label", () => {
    render(<TextInput label="Username" />)
    expect(screen.getByLabelText("Username")).toBeInTheDocument()
  })

  it("renders without label", () => {
    render(<TextInput placeholder="Enter text" />)
    expect(screen.getByPlaceholderText("Enter text")).toBeInTheDocument()
  })

  it("displays error message", () => {
    render(<TextInput label="Username" error="Field is required" />)
    expect(screen.getByRole("alert")).toHaveTextContent("Field is required")
  })

  it("does not display error when not provided", () => {
    render(<TextInput label="Username" />)
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })

  it("calls onChange when typing", async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<TextInput label="Username" onChange={handleChange} />)
    await user.type(screen.getByLabelText("Username"), "hello")

    expect(handleChange).toHaveBeenCalledTimes(5)
  })

  it("sets aria-invalid when error is present", () => {
    render(<TextInput label="Username" error="Required" />)
    expect(screen.getByLabelText("Username")).toHaveAttribute(
      "aria-invalid",
      "true",
    )
  })

  it("applies error styles when error is present", () => {
    render(<TextInput label="Username" error="Required" />)
    const input = screen.getByLabelText("Username")
    expect(input.className).toContain("border-red-500")
  })
})
