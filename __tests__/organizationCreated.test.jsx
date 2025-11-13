import '@testing-library/jest-dom'
import OrganizationCreated from "../pages/organization-created";
import { render, screen } from "@testing-library/react";
import { useRouter } from "next/router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";



jest.mock('next/router', () => ({
  useRouter: jest.fn()
}))
const queryClient = new QueryClient();
const MockOrganizationCreated = () => (
  <QueryClientProvider client={queryClient}>
    <OrganizationCreated />
  </QueryClientProvider>
)
describe("OrganizationCreated", () => {
  it("test_organization_created_renders_without_spinner_when_ready", async () => {
    useRouter.mockReturnValue({
      query: {},
      isReady: true
    });
    render(<MockOrganizationCreated />)

    expect(screen.getByText("Organization Account Created")).toBeInTheDocument();
    expect(screen.getByText("Verify Organization")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "I'll do this later" })).toBeInTheDocument()
  })

  it("test_spinner_renders_when_router_is_not_ready", () => {
    useRouter.mockReturnValue({
      query: {},
      isReady: false
    });
    render(<MockOrganizationCreated />)

    expect(screen.getByText("Creating Organization")).toBeInTheDocument();
  })

  it("should render linkpath with path and skipped parameters", () => {
    useRouter.mockReturnValue({
      query: { path: "/setup-2fa", skipped: true },
      isReady: true
    });
    render(<MockOrganizationCreated />)
  
    expect(screen.getByRole("link", { name: "Verify Organization" })).toHaveAttribute("href", "/verify-organization?path=/setup-2fa&skipped=true&status=undefined")
  })

  it("should render linkpath without path and skipped parameters", () => {
    useRouter.mockReturnValue({
      query: { status: JSON.stringify(["1-completed"]) },
      isReady: true
    });
    render(<MockOrganizationCreated />)
  
    expect(screen.getByRole("link", { name: "Verify Organization" })).toHaveAttribute("href", `/verify-organization?status=${JSON.stringify(["1-completed"])}`)
  })

})