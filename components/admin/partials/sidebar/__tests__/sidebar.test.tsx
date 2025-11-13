import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"

import "@testing-library/jest-dom"
import Sidebar from "../Sidebar"

const useRouter = jest.spyOn(require("next/router"), "useRouter")
const routerPush = jest.fn()

class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe("Sidebar", () => {
  window.ResizeObserver = ResizeObserver
  afterEach(cleanup)
  beforeEach(() => {
    useRouter.mockReturnValue({
      push: routerPush,
      pathname: "/admin",
    })
  })
  // Tests that the sidebar opens when the button is clicked
  it.only("should open sidebar when button is clicked", () => {
    act(() => {
      render(
        <Sidebar>
          <h1>Admin home page</h1>
        </Sidebar>
      )
    })
    const button = screen.getByRole("button", { name: /Open sidebar/i })

    act(() => {
      fireEvent.click(button)
    })

    const closeButton = screen.getByRole("button", { name: /Close sidebar/i })
    expect(closeButton).toBeInTheDocument()
  })
})
