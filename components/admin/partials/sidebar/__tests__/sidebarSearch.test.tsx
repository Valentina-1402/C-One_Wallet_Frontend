import { render, screen } from "@testing-library/react"

import "@testing-library/jest-dom"
import SidebarSearch from "../SidebarSearch"

describe("Sidebar Search", () => {
  // Tests that the function renders a div element with class 'px-12'
  it('should render a div element with class "px-12"', () => {
    render(<SidebarSearch />)
    const divElement = screen.getByTestId("sidebar-search")
    expect(divElement).toBeInTheDocument()
    expect(divElement).toHaveClass("px-12")
  })
})
