import { SetStateAction, useState } from "react"
import { useRouter } from "next/router"
import { Table } from "@tanstack/react-table"

import { FilterOperator, FilterOption } from "@/types/types"
import usePagination from "@/hooks/usePagination"

import { FilterContent } from "../Filter/FilterContent"
import { FilterSidebar } from "../Filter/FilterSidebar"
import { Typography } from "../Typography"
import { Icons } from "../icons"
import { Button } from "../ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { Separator } from "../ui/separator"
import Search from "./Search"

interface FilterPropTypes<TData> {
  searchKey?: string
  table: Table<TData>
  children?: React.ReactNode
  kind?: string
  filterOptions: FilterOption[]
  setFilterOptions: React.Dispatch<SetStateAction<FilterOption[]>>
}

export default function Filter<TData>({
  searchKey,
  table,
  children,
  kind,
  filterOptions,
  setFilterOptions,
}: FilterPropTypes<TData>) {
  const router = useRouter()
  const { pageIndex, pageSize, columnFilters, filters } = usePagination()
  const [currentFilter, setCurrentFilter] = useState<FilterOption>()
  const handleSetCurrentFilter = (id: number) => {
    let tempOptions = [...filterOptions]
    tempOptions.forEach((option) => {
      if (option.id === id) {
        option.isActive = true
        setCurrentFilter(option)
      } else {
        option.isActive = false
      }
    })
    setFilterOptions(tempOptions)
  }

  const renderFilterBadge = () => {
    const signMap = {
      gt: ">",
      lt: "<",
      eq: "=",
      gte: ">=",
      lte: "<=",
      iLike: "iLike",
      like: "like",
      in: "in",
    }
    const getFilterValue = (filter: FilterOption) => {
      if (filter?.filterValues?.find((val) => val.checked && val.operator)) {
        return `${
          signMap[
            filter?.filterValues?.find((val) => val.checked && val.operator)
              ?.operator as FilterOperator
          ]
        } ${filter?.filterValues.find((val) => val.checked)?.label as string}`
      }
      return filter?.filterValues.find((val) => val.checked)?.label as string
    }
    return filters?.map((filter) => (
      <FilterBadge
        key={filter.id}
        id={filter.id}
        label={filter.name}
        value={getFilterValue(filter)}
        deleteFilter={deleteFilter}
      />
    ))
  }

  const deleteFilter = (id: number) => {
    router.push({
      pathname: router.pathname,
      query: {
        ...router.query,
        page: pageIndex,
        limit: pageSize,
        search: JSON.stringify(columnFilters),
        filters: JSON.stringify(filters.filter((val) => val.id !== id)),
      },
    })
    setFilterOptions(
      filterOptions.map((val) => {
        if (val.id === id) {
          val.filterValues.forEach((item) => {
            item.checked = false
          })
        }
        return val
      })
    )
  }

  return (
    <section className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center px-0 text-sm font-medium uppercase text-accent"
            >
              <Icons.filterList className="mr-3 h-4 w-4 text-primary-alternate" />
              Filter
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="h-[419px] w-[579px] rounded-2xl p-0"
            sideOffset={9.8}
            align="start"
          >
            <div className="flex h-full">
              <FilterSidebar
                filterOptions={filterOptions}
                handleSetCurrentFilter={handleSetCurrentFilter}
              />
              <Separator orientation="vertical" />
              <div className="basis-[390px] px-6 pb-6 pt-12">
                {currentFilter && (
                  <FilterContent
                    currentFilter={currentFilter}
                    filterOptions={filterOptions}
                    setCurrentFilter={setCurrentFilter}
                    setFilterOptions={setFilterOptions}
                  />
                )}
              </div>
            </div>
          </PopoverContent>
        </Popover>
        <Separator className="h-5" orientation="vertical" />
        {!filters.length ? (
          <Typography className="text-sm text-grey">
            No filter applied
          </Typography>
        ) : (
          renderFilterBadge()
        )}
      </div>
      <div className="flex basis-3/5 items-center justify-end">
        <div className="basis-3/4">
          <Search searchKey={searchKey} table={table} />
        </div>
        {children}
      </div>
    </section>
  )
}

const FilterBadge = ({
  value,
  label,
  id,
  deleteFilter,
}: {
  value: string
  label: string
  id: number
  deleteFilter: (id: number) => void
}) => {
  return (
    <span className="inline-flex items-center gap-x-0.5 rounded-2xl bg-blue-lighter px-3 py-1.5 text-sm font-medium tracking-[0.21px] text-primary-foreground">
      {label}: <span className="font-semibold capitalize">{value}</span>
      <button
        onClick={() => deleteFilter(id)}
        type="button"
        className="group relative ml-3 h-3.5 w-3.5 rounded-sm"
      >
        <span className="sr-only">Remove</span>
        <svg
          viewBox="0 0 14 14"
          className="h-3.5 w-3.5 stroke-primary-alternate group-hover:stroke-gray-600/75"
        >
          <path d="M4 4l6 6m0-6l-6 6" />
        </svg>
        <span className="absolute -inset-1" />
      </button>
    </span>
  )
}
