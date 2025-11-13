import { render, screen } from "@testing-library/react"

import "@testing-library/jest-dom"
import SidebarItem from "../SidebarItem"

const useRouter = jest.spyOn(require("next/router"), "useRouter")
const routerPush = jest.fn()

describe("Sidebar Item", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      push: routerPush,
      pathname: "/admin",
    })
  })
  // Tests that the function renders a li element with the provided props
  it("should render a li element with the provided props", () => {
    const item = {
      name: "Test Item",
      href: "/test",
      icon: () => <div>Test Icon</div>,
      current: false,
      category: "Test Category",
    }
    const props = {
      className: "test-class",
    }

    render(<SidebarItem item={item} {...props} />)

    const liElement = screen.getByRole("listitem")
    expect(liElement).toBeInTheDocument()
    expect(liElement).toHaveClass("test-class")
  })
  // Tests that the function renders a Link component with the provided href and item name
  it("should render a Link component with the provided href and item name", () => {
    // Arrange
    const item = {
      name: "Test Item",
      href: "/test",
      icon: () => <div>Test Icon</div>,
      current: false,
      category: "Test Category",
    }

    // Act
    render(<SidebarItem item={item} />)

    // Assert
    const linkElement = screen.getByRole("link")
    expect(linkElement).toBeInTheDocument()
    expect(linkElement).toHaveAttribute("href", item.href)
    expect(linkElement).toHaveTextContent(item.name)
  })
  // Tests that the function applies font-medium and text-primary-alternate classes to the Link component by default
  it("should apply font-medium and text-primary-alternate classes to the Link component by default", () => {
    // Arrange
    const item = {
      name: "Test Item",
      href: "/test",
      icon: () => <div>Test Icon</div>,
      current: false,
      category: "Test Category",
    }

    // Act
    render(<SidebarItem item={item} />)

    // Assert
    const linkElement = screen.getByRole("link")
    expect(linkElement).toHaveClass("font-medium")
    expect(linkElement).toHaveClass("text-primary-alternate")
  })
  // Tests that the function applies font-semibold and text-primary-foreground classes to the Link component when the current route matches the item href
  it("should apply font-semibold and text-primary-foreground classes to the Link component when the current route matches the item href", () => {
    // Arrange
    const item = {
      name: "Test Item",
      href: "/admin",
      icon: () => <div>Test Icon</div>,
      current: true,
      category: "Test Category",
    }

    // Act
    render(<SidebarItem item={item} />)

    // Assert
    const linkElement = screen.getByRole("link")
    expect(linkElement).toHaveClass("font-semibold")
    expect(linkElement).toHaveClass("text-primary-foreground")
  })
})
