import { render } from "@testing-library/react"

import "@testing-library/jest-dom"
import SidebarHeader from "../SidebarHeader"

describe("Sidebar Header", () => {
  // test that the header is rendered correctly
  it("should render sidebar header correctly", () => {
    const organizationName = "Test"
    const { getByText } = render(
      <SidebarHeader organizationName={organizationName} />
    )
    expect(getByText("Test")).toBeInTheDocument()
  })
})
