import { fireEvent, render, screen } from "@testing-library/react"

import IndexPage from "../pages/dashboard/index"
import "@testing-library/jest-dom"
import { useRouter } from "next/router"
import { OrganizationContext } from "@/context/OrganizationContext"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

jest.mock("next/router", () => ({
  useRouter: jest.fn(),
}))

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
describe("Home", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      query: {},
      pathname: "",
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
    })
  })
  afterEach(() => {
    jest.clearAllMocks(); // Reset mock functions after each test
  });
  // Tests that returnHeader() returns the correct header text for an approved organization
  it("test_header_text_approved_organization", () => {
    const organizations = [{ verificationStatus: "approved", name: "Test Org" }]
    render(<MockHome organizations={organizations} />)
    expect(screen.getByRole("heading", { name: "Quick start guide" }))
  })

  // Tests that returnHeader() returns the correct header text for an unapproved organization
  it("test_header_text_unapproved_organization", () => {
    const organizations = [{ verificationStatus: "panding", name: "Test Org" }]
    render(<MockHome organizations={organizations} />)
    expect(screen.getByRole("heading", { name: "Welcome to Cafe One" }))
  })

  it("should display sub text if organization is not approved", () => {
    const organizations = [{ verificationStatus: "pending", name: "Test Org" }]
    render(<MockHome organizations={organizations} />)
    expect(screen.getByText(/If you want to get started/i))
  })

  it("should display 'Verify Organization' link if status is awaiting", () => {
    const organizations = [{ verificationStatus: "awaiting", name: "Test Org" }]
    render(<MockHome organizations={organizations} />)
    expect(screen.getByRole("link", { name: /verify organization/i }))
  })

  it("should display pending or under review badge is pending or under review", () => {
    const organizations = [
      { verificationStatus: "under review", name: "Test Org" },
    ]
    render(<MockHome organizations={organizations} />)
    expect(
      screen.getByText(/Your company account verification is under review/i)
    )
  })

  it("should open invite member dialog if Invite Member button is clicked'", () => {
    const organizations = [
      { verificationStatus: "under review", name: "Test Org" },
    ]
    render(<MockHome organizations={organizations} />)
    const inviteMemberButton = screen.getByRole("button", {
      name: /invite member/i,
    })
    fireEvent.click(inviteMemberButton)
    expect(screen.getByText(/Invite Team Members/i))
  })

  it("should open request api keys dialog if Request API Keys button is clicked'", () => {
    const organizations = [
      { verificationStatus: "under review", name: "Test Org" },
    ]
    render(<MockHome organizations={organizations} />)
    const requestApiButton = screen.getByRole("button", {
      name: /request api keys/i,
    })
    fireEvent.click(requestApiButton)
    expect(screen.getAllByText(/Request API Keys/i)).toHaveLength(2)
  })
})
