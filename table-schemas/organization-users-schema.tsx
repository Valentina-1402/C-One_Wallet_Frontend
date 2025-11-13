import { useContext } from "react"
import { GeneralContext } from "@/context/GeneralContext"
import { ColumnDef } from "@tanstack/react-table"

import { OrganizationMember } from "@/types/types"
import { formatDate } from "@/lib/utils"
import OrganizationUsersSchemaDropdown from "@/components/dropdown-menus/OrganizationUsersSchemaDropdown"

export const org_members_columns: ColumnDef<OrganizationMember>[] = [
  {
    header: "User",
    cell: ({ row }) => {
      const user = row.original
      return <NameColumn user={user} />
    },
  },
  {
    header: "Status",
    cell: ({ row }) => {
      const user = row.original
      return <span className="capitalize">{user.status}</span>
    },
  },
  {
    header: "Role",
    cell: ({ row }) => {
      const user = row.original
      return (
        <span className="capitalize">{user.memberRole.replace("_", " ")}</span>
      )
    },
  },
  {
    header: "Last Log In",
    cell: ({ row }) => {
      const { user } = row.original
      return user?.lastLogin ? (
        <span>
          {formatDate(new Date(+user.lastLogin).toISOString(), "long")}
        </span>
      ) : (
        "-"
      )
    },
  },
  {
    header: "2FA",
    cell: ({ row }) => {
      const user = row.original
      return (
        <span
          style={{
            color: !user.user?.twoFaEnabled ? "var(--dropdown-border)" : "",
          }}
        >
          {user.user?.twoFaEnabled ? "Enabled" : "Disabled"}
        </span>
      )
    },
  },

  {
    id: "actions",
    cell: ({ row }) => {
      const user = row.original
      return (
        user.memberRole !== "owner" && (
          <OrganizationUsersSchemaDropdown user={user} />
        )
      )
    },
  },
]

interface props {
  user: OrganizationMember
}
const NameColumn = ({ user }: props) => {
  const { currentOrgMember } = useContext(GeneralContext)

  return (
    <>
      <>
        {user.memberRole === "owner" ? (
          <>
            <span className="mr-2">{user?.email}</span>
            {currentOrgMember?.userId === user?.userId && (
              <span className="rounded-xl bg-red-light px-2 py-1 text-xs text-red">
                You
              </span>
            )}
          </>
        ) : (
          <span>
            <span className="mr-2">
              {user.user?.firstName ?? user?.firstName}{" "}
              {user.user?.lastName ?? user?.lastName}{" "}
            </span>
            {currentOrgMember?.userId === user?.userId && (
              <span className="rounded-xl bg-red-light px-2 py-1 text-xs text-red">
                {" "}
                You
              </span>
            )}
          </span>
        )}
      </>
    </>
  )
}
