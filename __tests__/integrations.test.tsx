import Integrations from "@/pages/dashboard/integrations"

import MockComponentWrapper from "@/components/layouts/MockComponentWrapper"

import "@testing-library/jest-dom"
import { routerPush, useRouter } from "@/setupTests"
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"

const MockIntegrations = () => (
  <MockComponentWrapper>
    <Integrations />
  </MockComponentWrapper>
)

describe("Integrations", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      pathname: "",
      query: {},
      push: routerPush,
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
    })
  })
  it("should render the page", async () => {
    act(() => {
      render(<MockIntegrations />)
    })
    const appIdLabel = screen.getByRole("heading", { name: /app id/i })
    expect(appIdLabel).toBeInTheDocument()
  })
})
