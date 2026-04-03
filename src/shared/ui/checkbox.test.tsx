import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi } from "vitest"
import { Checkbox } from "./checkbox"

describe("Checkbox", () => {
  it("renders with label", () => {
    render(<Checkbox label="Remember me" />)
    expect(screen.getByLabelText("Remember me")).toBeInTheDocument()
  })

  it("renders without label", () => {
    render(<Checkbox />)
    expect(screen.getByRole("checkbox")).toBeInTheDocument()
  })

  it("toggles checked state on click", async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<Checkbox label="Agree" onChange={handleChange} />)
    await user.click(screen.getByLabelText("Agree"))

    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it("displays error message", () => {
    render(<Checkbox label="Agree" error="You must agree" />)
    expect(screen.getByRole("alert")).toHaveTextContent("You must agree")
  })

  it("does not display error when not provided", () => {
    render(<Checkbox label="Agree" />)
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })
})
