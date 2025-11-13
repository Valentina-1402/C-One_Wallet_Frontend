import { RefObject } from "react"
import { useRouter } from "next/router"
import { Filter, X } from "lucide-react"

import { cn } from "@/lib/utils"

import { Button } from "../ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"

export type FilterProp =
  | "internalAccountId"
  | "reportSummaryId"
  | "transactionCategory"
  | "type"
  | "minimumAmount"
  | "maximumAmount"

interface FilterInputProps {
  inputRef: RefObject<HTMLInputElement>
  defaultValue: string | undefined
  filterKey: FilterProp
  placeholder?: string
}
export const FilterInput = ({
  inputRef,
  defaultValue,
  filterKey,
  placeholder = "Filter Item",
}: FilterInputProps) => {
  const router = useRouter()
  const filter = (value: FilterProp) => {
    router.push({
      pathname: router.pathname,
      query: {
        ...router.query,
        [value]: inputRef?.current?.value,
      },
    })
  }

  return (
    <div className={cn("flex rounded-md shadow-sm")}>
      <div className="relative flex grow items-stretch focus-within:z-10">
        <input
          ref={inputRef}
          defaultValue={defaultValue}
          type="text"
          className="block w-full rounded-none rounded-l-md border-0 py-0.5 pl-4 text-xs font-medium text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-xs placeholder:font-medium placeholder:text-gray-400 focus:ring-1 focus:ring-inset focus:ring-transparent sm:text-sm sm:leading-6"
          placeholder={placeholder}
        />
      </div>
      <button
        onClick={() => filter(filterKey)}
        type="button"
        className="relative -ml-px inline-flex items-center gap-x-1.5 rounded-r-md px-3 py-1.5 text-xs font-medium text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
      >
        <Filter className="-ml-0.5 h-3 w-3 text-gray-400" aria-hidden="true" />
        Filter
      </button>
    </div>
  )
}

type FilterSelectProps = {
  filterValue: string | undefined
  setFilterValue: React.Dispatch<React.SetStateAction<string | undefined>>
  filterOptions: { value: string; label: string }[]
  filterKey: FilterProp
  filterItem: string | undefined
  placeholder?: string
}

export const FilterSelect = ({
  filterValue,
  setFilterValue,
  filterOptions,
  filterKey,
  filterItem,
  placeholder = "Select filter",
}: FilterSelectProps) => {
  const router = useRouter()
  const filter = (value: FilterProp) => {
    router.push({
      pathname: router.pathname,
      query: {
        ...router.query,
        [value]: filterValue,
      },
    })
  }

  const resetFilter = () => {
    router.push({
      pathname: router.pathname,
    })
    setFilterValue(undefined)
  }
  return (
    <div className={cn("flex rounded-md shadow-sm")}>
      <div className="relative flex grow items-stretch focus-within:z-10">
        <Select
          onValueChange={(value) => setFilterValue(value)}
          value={filterValue}
        >
          <SelectTrigger className="border-1 h-fit w-full rounded-none rounded-l-md py-1.5 pl-4 !text-xs font-medium text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-xs placeholder:font-medium focus:ring-1 focus:ring-inset focus:ring-transparent sm:text-sm sm:leading-6">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {filterOptions?.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <button
        onClick={() => filter(filterKey)}
        type="button"
        className="relative -ml-px inline-flex items-center gap-x-1.5 rounded-r-md px-3 py-1.5 text-xs font-medium text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
      >
        <Filter className="-ml-0.5 h-3 w-3 text-gray-400" aria-hidden="true" />
        Filter
      </button>
      {filterItem ? (
        <Button
          variant="ghost"
          onClick={resetFilter}
          className="h-7 px-2 text-xs font-medium lg:px-3"
        >
          {filterItem}
          <X className="ml-2 h-4 w-4" />
        </Button>
      ) : null}
    </div>
  )
}
