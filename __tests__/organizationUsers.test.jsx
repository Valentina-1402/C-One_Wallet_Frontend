import { useRouter } from "next/router"
import { render, renderHook, waitFor } from "@testing-library/react"

import "@testing-library/jest-dom"
import { useEffect, useState } from "react"

import { useOrganizationMemberQuery } from "../api/organization-member/get-organization-member"
import MockComponentWrapper from "../components/layouts/MockComponentWrapper"
import { checkUserAccess } from "../lib/utils"
import OrganizationSetting from "../pages/dashboard/organization-settings"

jest.mock("next/router", () => ({
  useRouter: jest.fn(),
}))

const mockedUseSingleMemberQuery = useOrganizationMemberQuery
jest.mock("../api/organization-member/get-organization-member")

const MockOrganizationUsersPage = () => (
  <MockComponentWrapper comp={<OrganizationSetting />} />
)

const routerPush = jest.fn()

const mockOrgMembers = [
  {
    user: {
      firstName: "John",
      lastName: "Doe",
      emailAddress: "john@doe.com",
      twoFaEnabled: true,
      lastLogin: "1687336508107",
    },
    memberRole: "owner",
    id: "1",
  },
  {
    user: {
      firstName: "Jane",
      lastName: "Doe",
      emailAddress: "jane@doe.com",
      twoFaEnabled: true,
      lastLogin: "1687336542107",
    },
    memberRole: "developer",
    id: "2",
  },
]
// The hook to test sorting of members
const useSortedMembers = (currentMember) => {
  const [sortedMembers, setSortedMembers] = useState([])

  const isLoading = false

  const mem = JSON.stringify(mockOrgMembers)
  useEffect(() => {
    if (mockOrgMembers?.length && currentMember) {
      const newArray = mockOrgMembers.sort((x) =>
        x.id === currentMember?.id ? -1 : 0
      )
      setSortedMembers(newArray)
    }
  }, [isLoading, currentMember, mem])

  return sortedMembers
}

describe("Organization_Users_function", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      pathname: "/organization-settings",
      query: {},
      push: routerPush,
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
    })
  })
  // Test that the component renders without crashing
  it("test_render_users", () => {
    mockedUseSingleMemberQuery.mockReturnValue({
      status: "success",
      data: {
        user: {
          firstName: "Jane",
          lastName: "Doe",
          emailAddress: "jane@doe.com",
          twoFaEnabled: true,
          lastLogin: "1687336542107",
        },
        memberRole: "accountant",
        id: "2",
      },
      isLoading: false,
    })
    render(<MockOrganizationUsersPage />)
  })

  // Test that checkAccess returns true when user is admin or owner
  it("test_check_access", () => {
    const currentMember = { memberRole: "admin" }
    expect(checkUserAccess(currentMember)).toBe(true)
  })

  // // Test page becomes disabled when user is not admin or owner
  it("test_disabled overlay_when_access_is_false", async () => {
    mockedUseSingleMemberQuery.mockReturnValue({
      status: "success",
      data: {
        user: {
          firstName: "Jane",
          lastName: "Doe",
          emailAddress: "jane@doe.com",
          twoFaEnabled: true,
          lastLogin: "1687336542107",
        },
        memberRole: "accountant",
        id: "2",
      },
      loading: false,
    })
    const { queryByTestId, getByText } = render(<MockOrganizationUsersPage />)
    expect(mockedUseSingleMemberQuery).toHaveBeenCalled()
    await waitFor(() => {
      expect(queryByTestId("deniedOverlay")).toBeInTheDocument()
      expect(
        getByText(
          "Your current role does not have permission to configure this page. Please contact your organization Administrator to get access."
        )
      ).toBeInTheDocument()
    })
  })

  // Test that the sort function works
  it("test_sort_members", () => {
    const mockCurrentMember = {
      user: {
        firstName: "Jane",
        lastName: "Doe",
      },
      memberRole: "developer",
      id: "2",
    }
    const { result } = renderHook(() => useSortedMembers(mockCurrentMember))

    const checkId = (arr) => {
      return arr.id === "2"
    }

    // Run the effect
    renderHook(() => useSortedMembers(mockCurrentMember))
    expect(result.current.findIndex(checkId)).toEqual(0)
  })
})
