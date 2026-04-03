import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect } from "vitest"
import { PasswordInput } from "./password-input"

describe("PasswordInput", () => {
  it("renders with label", () => {
    render(<PasswordInput label="Password" />)
    expect(screen.getByLabelText("Password")).toBeInTheDocument()
  })

  it("has type password by default", () => {
    render(<PasswordInput label="Password" />)
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password",
    )
  })

  it("toggles visibility on button click", async () => {
    const user = userEvent.setup()

    render(<PasswordInput label="Password" />)
    const input = screen.getByLabelText("Password")
    const toggleBtn = screen.getByRole("button", { name: "Show password" })

    expect(input).toHaveAttribute("type", "password")

    await user.click(toggleBtn)
    expect(input).toHaveAttribute("type", "text")

    const hideBtn = screen.getByRole("button", { name: "Hide password" })
    await user.click(hideBtn)
    expect(input).toHaveAttribute("type", "password")
  })

  it("displays error message", () => {
    render(<PasswordInput label="Password" error="Too short" />)
    expect(screen.getByRole("alert")).toHaveTextContent("Too short")
  })

  it("applies error styles when error is present", () => {
    render(<PasswordInput label="Password" error="Required" />)
    const input = screen.getByLabelText("Password")
    expect(input.className).toContain("border-red-500")
  })
})
