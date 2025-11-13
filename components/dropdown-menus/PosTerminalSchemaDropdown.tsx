import { useState } from "react"
import { useRouter } from "next/router"
import { FakeGetPosTerminalsResponse } from "@/api/admin/pos-terminal/get-pos-terminals"
import { Dialog } from "@radix-ui/react-dialog"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icons } from "@/components/icons"

import { AddUserToOrganization } from "../admin/modals/AddUserToOrganization"
import { Button } from "../ui/button"

interface PosTerminalSchemaDropdownProps {
  posTerminal: FakeGetPosTerminalsResponse
}

export default function PosTerminalSchemaDropdown({
  posTerminal,
}: PosTerminalSchemaDropdownProps) {
  const router = useRouter()
  const [isAddUserOpen, setIsAddUserOpen] = useState(false)
  const [isDeleteOrganizationOpen, setIsDeleteOrganizationOpen] =
    useState(false)
  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-8 w-8 rounded-sm border-grey-dropdown p-0"
          >
            <span className="sr-only">Open menu</span>
            <Icons.moreHorizontal className="h-4 w-4 text-primary-alternate" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            className="rounded-lg hover:bg-accent-foreground"
            onClick={() =>
              router.push(`/admin/pos-terminals/${posTerminal.id}`)
            }
          >
            View Information
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="rounded-lg hover:bg-accent-foreground">
            <Icons.ban className="mr-3 h-4 w-4 text-accent hover:text-blue" />{" "}
            Disable POS
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => setIsDeleteOrganizationOpen(true)}
            className="rounded-lg text-red-foreground hover:bg-secondary-lighter"
          >
            Delete POS Terminal
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
        <AddUserToOrganization close={() => setIsAddUserOpen(false)} />
      </Dialog>
      {/* <Dialog
        open={isEditOrganizationOpen}
        onOpenChange={setIsEditOrganizationOpen}
      >
        <EditOrganization
          organization={organization}
          close={() => setIsEditOrganizationOpen(false)}
        />
      </Dialog>
      <Dialog
        open={isDeleteOrganizationOpen}
        onOpenChange={setIsDeleteOrganizationOpen}
      >
        <DeleteOrganization
          organization={organization}
          close={() => setIsDeleteOrganizationOpen(false)}
        />
      </Dialog> */}
    </>
  )
}
