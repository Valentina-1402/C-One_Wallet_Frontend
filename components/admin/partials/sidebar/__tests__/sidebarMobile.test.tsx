import "@testing-library/jest-dom"
import { ResizeObserver, routerPush, useRouter } from "@/setupTests"
import { fireEvent, render } from "@testing-library/react"

import SidebarMobile from "../SidebarMobile"

describe("SidebarMobile", () => {
  window.ResizeObserver = ResizeObserver
  beforeEach(() => {
    useRouter.mockReturnValue({
      push: routerPush,
      pathname: "/admin",
    })
  })

  it("should open sidebar when sidebarOpen prop is true", () => {
    const { getByRole } = render(
      <SidebarMobile sidebarOpen={true} setSidebarOpen={jest.fn()} />
    )
    const sidebar = getByRole("dialog")
    expect(sidebar).toBeInTheDocument()
  })
  // Tests that the sidebar closes when the XMarkIcon is clicked
  it("should close sidebar when XMarkIcon is clicked", () => {
    const setSidebarOpen = jest.fn()
    const { getByRole } = render(
      <SidebarMobile sidebarOpen={true} setSidebarOpen={setSidebarOpen} />
    )

    const closeButton = getByRole("button", { name: "Close sidebar" })
    fireEvent.click(closeButton)

    expect(setSidebarOpen).toHaveBeenCalledWith(false)
  })
  // Tests that the sidebar does not open when the sidebarOpen prop is false
  it("should not open sidebar when sidebarOpen prop is false", () => {
    const { queryByRole } = render(
      <SidebarMobile sidebarOpen={false} setSidebarOpen={jest.fn()} />
    )

    const sidebar = queryByRole("dialog")

    expect(sidebar).not.toBeInTheDocument()
  })
})
