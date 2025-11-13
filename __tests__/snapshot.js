import { useRouter } from "next/router"
import { OrganizationContext } from "@/context/OrganizationContext"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render } from "@testing-library/react"

import IndexPage from "../pages/dashboard/index"

jest.mock("next/router", () => ({
  useRouter: jest.fn(),
}))
const organizations = [{ verificationStatus: "approved", name: "Test Org" }]

const queryClient = new QueryClient()

const MockHome = ({ organizations }) => (
  <QueryClientProvider client={queryClient}>
    <OrganizationContext.Provider
      value={{ currentOrganization: organizations[0], organizations }}
    >
      <IndexPage />
    </OrganizationContext.Provider>
  </QueryClientProvider>
)

it("renders homepage unchanged", () => {
  useRouter.mockReturnValue({
    query: {},
    pathname: "",
    events: {
      on: jest.fn(),
      off: jest.fn(),
    },
  })
  const { container } = render(<MockHome organizations={organizations} />)
  expect(container).toMatchSnapshot()
})
