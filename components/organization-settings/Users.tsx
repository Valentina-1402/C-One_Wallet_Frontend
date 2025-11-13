import { useState } from "react"
import { org_members_columns } from "@/table-schemas/organization-users-schema"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"

import Spinner from "../Spinner"
import { Icons } from "../icons"
import { InviteMember } from "../modals/InviteMember"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"
import BasicDataTable from "../ui/data-table/basic-data-table"
import EmptyState from "../utility/EmptyState"

interface PropTypes {
  data: any
  access: boolean
  isLoading: boolean
}

export default function OrganizationUsers({
  data: members,
  access,
  isLoading,
}: PropTypes) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="relative">
      {access === false && (
        <div
          className="z-2 absolute h-full w-full bg-white opacity-60"
          data-testid="deniedOverlay"
        ></div>
      )}

      <Card className="pt-8">
        <CardHeader className="flex-row items-center justify-between pb-6 pt-0">
          <div>
            <CardTitle>Users</CardTitle>
            <CardDescription className="font-medium text-grey-alternate">
              These are people part of your organization
            </CardDescription>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button
                disabled={!access}
                className="ml-3 flex items-center text-sm"
                variant="secondary"
                rounded="lg"
                data-testid="inviteMember"
              >
                <Icons.plus className="mr-3 h-3 w-3" />
                Invite Member
              </Button>
            </DialogTrigger>
            <InviteMember close={() => setIsOpen(false)} />
          </Dialog>
        </CardHeader>
        <CardContent className={cn("px-0 pb-12")}>
          {members?.length ? (
            <BasicDataTable
              kind="orgMembers"
              data={members}
              columns={org_members_columns}
            />
          ) : (
            <EmptyState kind="orgMembers" />
          )}
        </CardContent>
      </Card>
      {isLoading && <Spinner />}
    </section>
  )
}
