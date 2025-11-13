import { fireEvent, render, screen } from "@testing-library/react"

import "@testing-library/jest-dom"
import DisabledInput from "../DisabledInput"

describe("DisabledInput", () => {
  it("should render a disabled input field with a default value and a copy button", () => {
    render(
      <DisabledInput value="default value" buttonContent={<span>Copy</span>} />
    )

    const inputElement = screen.getByDisplayValue("default value")
    const buttonElement = screen.getByRole("button", { name: "Copy" })

    expect(inputElement).toBeDisabled()
    expect(buttonElement).toBeInTheDocument()
  })
  it("should copy value to clipboard when the copy button is clicked", () => {
    const value = "test value"
    const buttonContent = "Copy"
    const { getByText } = render(
      <DisabledInput
        value={value}
        buttonContent={<span>{buttonContent}</span>}
        isSecret={true}
      />
    )
    fireEvent.click(getByText(buttonContent))

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(value)
  })
  it("should show the input value when eye slash icon is clicked", () => {
    render(
      <DisabledInput
        value="test"
        buttonContent={<span>Copy</span>}
        isSecret={true}
      />
    )

    fireEvent.click(screen.getByTestId("eyeSlashIcon"))

    const shownInput = screen.getByDisplayValue("test")

    expect(shownInput).toHaveValue("test")

    fireEvent.click(screen.getByTestId("eyeIcon"))

    const hiddenInput = screen.getByDisplayValue("****")

    expect(hiddenInput).toHaveValue("****")
  })
  it("should hide eye icon when isSecret is false", () => {
    render(
      <DisabledInput
        value="test"
        buttonContent={<span>Copy</span>}
        isSecret={false}
      />
    )

    const eyeSlashIcon = screen.getByTestId("eyeSlashIcon")

    expect(eyeSlashIcon).toHaveClass("hidden")
  })
  it("should render empty input field when value is null or undefined", () => {
    render(
      <DisabledInput
        value={null || undefined}
        buttonContent={<span>Copy</span>}
        isSecret={true}
      />
    )

    const inputElement = screen.getByRole("textbox")

    expect(inputElement).toHaveValue("")
  })
})
