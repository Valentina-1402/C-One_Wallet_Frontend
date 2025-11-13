import "@testing-library/jest-dom"
import {
  categorizedNavBarItem,
  checkRoutePathname,
  getParentPath,
  showItemCategory,
} from "../sidebarhelpers"

describe("getParentPath", () => {
  // Tests that getParentPath returns "/admin" when the path is empty
  it('should return "/admin" when the path is empty', () => {
    const result = getParentPath("")
    expect(result).toBe("/admin")
  })
  // Tests that getParentPath returns "/admin" when the path is "/"
  it('should return "/admin" when the path is "/"', () => {
    const result = getParentPath("/")
    expect(result).toBe("/admin")
  })
  // Tests that getParentPath returns "/parent/child" when the path is "/parent/child"
  it('should return "/parent/child" when the path is "/parent/child"', () => {
    const result = getParentPath("/parent/child")
    expect(result).toBe("/parent/child")
  })
  // Tests that getParentPath returns "/parent/child" when the path is "/parent/child/grandchild"
  it('should return "/parent/child" when the path is "/parent/child/grandchild"', () => {
    const result = getParentPath("/parent/child/grandchild")
    expect(result).toBe("/parent/child")
  })
  // Tests that getParentPath returns "/admin" when the path is "/parent"
  it('should return "/admin" when the path is "/parent"', () => {
    const result = getParentPath("/parent")
    expect(result).toBe("/admin")
  })
  // Tests that getParentPath returns "/admin" when the path is "/admin/"
  it('should return "/admin" when the path is "/admin/"', () => {
    const result = getParentPath("/admin/")
    expect(result).toBe("/admin")
  })
})

describe("checkRoutePathname", () => {
  // Tests that the function returns true if the url matches the currentParentPath
  it("should return true when url matches currentParentPath", () => {
    const url = "/admin/wallets"
    const pathname = "/admin/wallets"
    expect(checkRoutePathname(url, pathname)).toBe(true)
  })
  // Tests that the function returns true when the url is "/admin" and the pathname has only one segment
  it('should return true when the url is "/admin" and the pathname has only one segment', () => {
    expect(checkRoutePathname("/admin", "/dashboard")).toBe(true)
  })
  // Tests that the function returns false when the url and pathname have different parent paths
  it("should return false when the url and pathname have different parent paths", () => {
    expect(checkRoutePathname("/admin", "/user/dashboard")).toBe(false)
  })
  // Tests that the function returns false when the url is "/admin" and the pathname has more than one segment
  it('should return false when the url is "/admin" and the pathname has more than one segment', () => {
    expect(checkRoutePathname("/admin", "/admin/dashboard/settings")).toBe(
      false
    )
  })
  // Tests that the function returns false when the url is not "/admin" and the pathname has only one segment
  it('should return false when the url is not "/admin" and the pathname has only one segment', () => {
    expect(checkRoutePathname("/dashboard", "/dashboard")).toBe(false)
  })
  // Tests that the function returns false when either the url or the pathname is not a valid path
  it("should return false when either the url or the pathname is not a valid path", () => {
    expect(checkRoutePathname("/admin", "/admin//dashboard")).toBe(false)
    expect(checkRoutePathname("/admin", "/admin/dashboard/")).toBe(false)
    expect(checkRoutePathname("/admin", "/admin//dashboard/")).toBe(false)
    expect(checkRoutePathname("/admin", "/admin/ /dashboard")).toBe(false)
  })
})

describe("showItemCategory", () => {
  // Test that null is returned if category is "general"
  it("should return null if category is general", () => {
    const category = "general"
    expect(showItemCategory(category)).toBeNull()
  })
  // Tests that the function returns the same category string when it is not "general"
  it('should return the same category string when it is not "general"', () => {
    expect(showItemCategory("electronics")).toBe("electronics")
    expect(showItemCategory("clothing")).toBe("clothing")
    expect(showItemCategory("books")).toBe("books")
  })
  // Tests that the function returns an empty string when the category is empty
  it("should return an empty string when the category is empty", () => {
    expect(showItemCategory("")).toBe("")
  })
})

describe("categorizedNavBarItem", () => {
  it.skip("categorizes navigation items correctly", () => {
    const mockNavigationItems = [
      { category: "Category A" /* other properties */ },
      { category: "Category B" /* other properties */ },
      { category: "Category A" /* other properties */ },
    ]
    jest.mock("../navigation-items", () => mockNavigationItems)
    // Render your component here or trigger your function if it's not a component

    expect(categorizedNavBarItem).toEqual([
      {
        name: "Category A",
        items: [
          { category: "Category A" /* other properties */ },
          { category: "Category A" /* other properties */ },
        ],
      },
      {
        name: "Category B",
        items: [{ category: "Category B" /* other properties */ }],
      },
    ])
  })
})
