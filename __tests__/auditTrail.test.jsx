import { useRouter } from "next/router"
import { render, waitFor } from "@testing-library/react"

import "@testing-library/jest-dom"

import { useGetAuditTrails } from "../api/audit-trails/get-audit-trails"
import MockComponentWrapper from "../components/layouts/MockComponentWrapper"
import { formatDate } from "../lib/utils"
import AuditTrail from "../pages/dashboard/audit-trails"

jest.mock("next/router", () => ({
  useRouter: jest.fn(),
}))

const mockedUseGetAuditTrails = useGetAuditTrails
jest.mock("../api/audit-trails/get-audit-trails")

const MockAuditTrail = () => <MockComponentWrapper comp={<AuditTrail />} />
const routerPush = jest.fn()
describe("AuditTrail_function", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      pathname: "/audit-trails",
      query: {},
      push: routerPush,
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
    })
  })

  const mockAudit = [
    {
      id: "id",
      createdAt: "1687166688628",
      updatedAt: "1687174834293",
      deletedAt: null,
      userId: "user-id",
      organizationId: "org-id",
      action: "an action",
      timestamp: "2023-06-19T11:40:34.292Z",
      deleted_at: null,
      user: {
        firstName: "first",
        lastName: "last",
      },
    },
    {
      id: "id2",
      createdAt: "1687166688638",
      updatedAt: "1687174834283",
      deletedAt: null,
      userId: "user-id2",
      organizationId: "org-id2",
      action: "an action2",
      timestamp: "2023-07-19T11:40:34.292Z",
      deleted_at: null,
      user: {
        firstName: "first2",
        lastName: "last2",
      },
    },
  ]
  // Tests that the component renders without crashing
  it("test_render_component", () => {
    mockedUseGetAuditTrails.mockReturnValue({
      status: "success",
      data: mockAudit,
    })
    render(<MockAuditTrail />)
  })

  // Tests that the component displays no logs message when there are no logs
  it("test_display_correct_message_no_logs", async () => {
    const mockNoAudit = []
    mockedUseGetAuditTrails.mockReturnValue({
      status: "success",
      data: mockNoAudit,
      isLoading: false,
    })
    const { getByText } = render(<MockAuditTrail />)
    await waitFor(() => {
      expect(mockedUseGetAuditTrails).toHaveBeenCalled()
      expect(getByText("API Logs (0)")).toBeInTheDocument()
    })
  })

  // Tests that the component displays the correct number of API logs
  it("test_display_correct_number_of_logs", () => {
    mockedUseGetAuditTrails.mockReturnValue({
      status: "success",
      data: mockAudit,
    })
    const { getByText } = render(<MockAuditTrail />)
    expect(getByText("API Logs (2)")).toBeInTheDocument()
  })

  it("test_display_correct_data", () => {
    mockedUseGetAuditTrails.mockReturnValue({
      status: "success",
      data: mockAudit,
      isLoading: false,
    })
    const { getByText } = render(<MockAuditTrail />)
    mockAudit.map((audit) => {
      const date = audit.timestamp ? new Date(audit.timestamp) : new Date()
      const formattedDate = formatDate(date.toISOString(), "long")
      const name =
        audit.user?.firstName && audit.user?.lastName
          ? `${audit.user?.firstName} ${audit.user?.lastName}`
          : "-"
      expect(getByText(formattedDate)).toBeInTheDocument()
      expect(getByText(name)).toBeInTheDocument()
      expect(getByText(audit?.action)).toBeInTheDocument()
    })
  })
})
