import React from "react"
import { ChevronDownIcon } from "@heroicons/react/24/outline"

import { Typography } from "../Typography"
import { Button } from "../ui/button"
import { DropdownMenuTrigger } from "../ui/dropdown-menu"

interface UtilityDropdownMenuTriggerProps {
  label: string
}
const UtilityDropdownMenuTrigger = React.memo(
  ({ label }: UtilityDropdownMenuTriggerProps) => {
    return (
      <DropdownMenuTrigger className="bg-input focus-visible:ring-0" asChild>
        <div className="inline-flex divide-x divide-input rounded-2xl border-[1.75px] border-input">
          <div className="inline-flex items-center gap-x-1.5 rounded-l-2xl bg-primary-white px-3 py-2 text-primary-foreground">
            <Typography className="text-sm font-semibold">{label}</Typography>
          </div>
          <Button className="inline-flex items-center rounded-l-none rounded-r-2xl bg-input p-2 focus:outline-none focus:ring-0">
            <span className="sr-only">{label}</span>
            <ChevronDownIcon
              className="h-5 w-5 text-primary-alternate"
              aria-hidden="true"
            />
          </Button>
        </div>
      </DropdownMenuTrigger>
    )
  }
)

UtilityDropdownMenuTrigger.displayName = "UtilityDropdownMenuTrigger"

export { UtilityDropdownMenuTrigger }
