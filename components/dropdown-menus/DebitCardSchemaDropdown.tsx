import { useState } from "react"
import { useRouter } from "next/router"
import { Dialog } from "@radix-ui/react-dialog"

import { GetCardsInterface } from "@/types/types"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { AddUserToOrganization } from "@/components/admin/modals/AddUserToOrganization"
import BlockCard from "@/components/admin/modals/BlockCard"
import FreezeCard from "@/components/admin/modals/FreezeCard"
import { Icons } from "@/components/icons"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

interface DebitCardSchemaDropdownProps {
  card: GetCardsInterface
}

export default function DebitCardSchemaDropdown({
  card,
}: DebitCardSchemaDropdownProps) {
  const router = useRouter()
  const [isAddUserOpen, setIsAddUserOpen] = useState(false)
  const [isBlockCardOpen, setIsBlockCardOpen] = useState(false)
  const [isFreezeCardOpen, setIsFreezeCardOpen] = useState(false)
  return (
    <>
      <SchemaDropdownMenu modal={false}>
        <DropdownMenuItem
          onClick={() => router.push(`/admin/debit-cards/${card.id}`)}
        >
          View Information
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setIsFreezeCardOpen(true)}>
          <Icons.freeze className="mr-3 h-4 w-4 text-accent hover:text-blue" />{" "}
          Freeze Card
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            setIsBlockCardOpen(true)
          }}
        >
          <Icons.ban className="mr-3 h-4 w-4 text-grey-alternate" /> Block Card
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-red-foreground focus:bg-secondary-lighter focus:text-red-foreground">
          Delete Card
        </DropdownMenuItem>
      </SchemaDropdownMenu>
      <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
        <AddUserToOrganization close={() => setIsAddUserOpen(false)} />
      </Dialog>
      <Dialog open={isBlockCardOpen} onOpenChange={setIsBlockCardOpen}>
        <BlockCard
          close={() => setIsBlockCardOpen(false)}
          card={card as GetCardsInterface}
          onAdmin
        />
      </Dialog>
      <Dialog open={isFreezeCardOpen} onOpenChange={setIsFreezeCardOpen}>
        <FreezeCard
          close={() => setIsFreezeCardOpen(false)}
          card={card as GetCardsInterface}
          onAdmin
        />
      </Dialog>
    </>
  )
}
