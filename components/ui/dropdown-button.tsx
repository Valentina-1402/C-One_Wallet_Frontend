import { useRouter } from "next/router"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Typography } from "../Typography"
import { Icons } from "../icons"
import { Button } from "./button"

interface DropdownOption {
  icon: (props: any) => JSX.Element
  name: string
  action?: () => void
}
interface DropdownOptions {
  dropdownOptions: DropdownOption[]
}

interface DropdownButtonPropTypes extends DropdownOptions {
  label: string
}
const DropDown = ({ dropdownOptions }: DropdownOptions) => {
  const router = useRouter()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="bg-input focus-visible:ring-0" asChild>
        <div className="flex h-full w-8 cursor-pointer items-center justify-center rounded-l-none rounded-r-2xl bg-primary-white">
          <span className="sr-only">Open menu</span>
          <Icons.chevronDown className="h-3 w-3 text-primary-alternate" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {dropdownOptions.map((option) => (
          <DropdownMenuItem
            onClick={option.action}
            key={option.name}
            className="rounded-lg hover:bg-accent-foreground"
          >
            <option.icon className="mr-3 h-4 w-4 text-grey-alternate" />
            {option.name}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="rounded-lg text-red-foreground hover:bg-secondary-lighter">
          Delete Customer
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
export const DropdownButton = ({
  label,
  dropdownOptions,
}: DropdownButtonPropTypes) => {
  return (
    <div className="flex items-center rounded-2xl border-[1.75px] border-input">
      <div className="border-r-[1.75px] py-[12.5px] pl-4 pr-3">
        <Typography className="text-sm font-semibold text-primary-foreground">
          {label}
        </Typography>
      </div>
      <DropDown dropdownOptions={dropdownOptions} />
    </div>
  )
}
