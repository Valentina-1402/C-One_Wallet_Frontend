import { FilterOption } from "@/types/types"
import { cn } from "@/lib/utils"

import { Typography } from "../Typography"
import { Icons } from "../icons"
import { Button } from "../ui/button"
import { PopoverClose } from "@radix-ui/react-popover"

interface FilterSidebarPropTypes {
  filterOptions: FilterOption[]
  handleSetCurrentFilter: (id: number) => void
}

const FilterSidebar = ({
  filterOptions,
  handleSetCurrentFilter,
}: FilterSidebarPropTypes) => {
  return (
    <div className="flex basis-[181px] flex-col justify-between">
      <div>
        <div className="p-6">
          <Typography className="text-base font-semibold">Filter By</Typography>
        </div>
        <div>
          {filterOptions.map((option: FilterOption) => (
            <div
              key={option.id}
              className={cn(
                "flex cursor-pointer items-center justify-between px-6 py-3",
                option.isActive
                  ? "border-l-4 border-red-foreground bg-secondary-lighter"
                  : ""
              )}
              onClick={() => handleSetCurrentFilter(option.id)}
            >
              <Typography
                className={cn(
                  "text-sm",
                  option.isActive
                    ? "font-semibold text-primary-foreground"
                    : "font-medium text-grey-alternate"
                )}
              >
                {option.name}
              </Typography>
              {option.isActive && (
                <Icons.chevronRight className="h-2.5 w-2.5 font-semibold text-primary-foreground" />
              )}
            </div>
          ))}
        </div>
      </div>
      <PopoverClose asChild>
        <Button className="mx-6 mb-6 text-sm" variant="grey">
          Cancel
        </Button>
      </PopoverClose>
    </div>
  )
}

FilterSidebar.displayName = "FilterSidebar"

export { FilterSidebar }
