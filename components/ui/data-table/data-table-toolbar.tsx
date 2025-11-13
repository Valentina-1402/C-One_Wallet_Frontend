"use client"

import { SetStateAction } from "react"
import { Table } from "@tanstack/react-table"

import { FilterOption } from "@/types/types"
import Filter from "@/components/utility/Filter"

interface DataTableToolbarProps<TData> {
  searchKey?: string
  table: Table<TData>
  children?: React.ReactNode
  filterOptions: FilterOption[]
  setFilterOptions: React.Dispatch<SetStateAction<FilterOption[]>>
}

export function DataTableToolbar<TData>({
  table,
  searchKey,
  filterOptions,
  setFilterOptions,
  children,
}: DataTableToolbarProps<TData>) {
  return (
    <section className="mb-12">
      <Filter
        searchKey={searchKey}
        table={table}
        setFilterOptions={setFilterOptions}
        filterOptions={filterOptions}
        kind="organizations"
      >
        {children}
      </Filter>
    </section>
  )
}
