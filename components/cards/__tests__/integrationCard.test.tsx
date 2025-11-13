import { render, screen } from "@testing-library/react"

import "@testing-library/jest-dom"
import IntegrationCard from "../IntegrationCard"

describe("IntegrationCard", () => {
  it("should render a card with a title and content", () => {
    const title = "Test Title"
    const content = "Test Content"

    render(<IntegrationCard title={title}>{content}</IntegrationCard>)

    expect(screen.getByText(title)).toBeInTheDocument()
    expect(screen.getByText(content)).toBeInTheDocument()
  })
  it("should render a card with header right content", () => {
    const headerRightContent = <div>Right Content</div>
    const title = "Test Title"
    const content = "Test Content"
    render(
      <IntegrationCard title={title} headerRightContent={headerRightContent}>
        {content}
      </IntegrationCard>
    )
    expect(screen.getByText("Right Content")).toBeInTheDocument()
  })
  it("should render a disabled card", () => {
    const content = "Test Content"

    render(
      <IntegrationCard title="Test Title" isDisabled={true}>
        {content}
      </IntegrationCard>
    )

    expect(screen.getByTestId("card")).toHaveClass("opacity-40")
  })
})
