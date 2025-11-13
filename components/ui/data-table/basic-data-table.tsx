import React, { Dispatch, SetStateAction, useEffect } from "react"
import {
  ColumnDef,
  Table,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"

import usePagination from "@/hooks/usePagination"

import { DataTablePagination } from "./data-table-pagination"
import TableComp from "./table-comp"

interface TablePropTypes<TData, TValue> {
  data: TData[]
  kind?: string
  hasPagination?: boolean
  total?: number
  columns: ColumnDef<TData, TValue>[]
  onGetTable?: Dispatch<SetStateAction<Table<TData> | undefined>>
}
export default function BasicDataTable<TData, TValue>({
  data,
  columns,
  kind,
  hasPagination = false,
  total,
  onGetTable,
}: TablePropTypes<TData, TValue>) {
  const { pageIndex, pageSize, columnFilters } = usePagination()
  const table = useReactTable({
    data,
    columns,
    state: {
      pagination: {
        pageIndex,
        pageSize,
      },
      columnFilters,
    },
    getCoreRowModel: getCoreRowModel(),
    debugTable: true,
    manualFiltering: true,
    manualPagination: true,
    pageCount: -1,
  })

  useEffect(() => {
    if (onGetTable) {
      onGetTable(table)
    }
  }, [])

  return (
    <>
      <TableComp table={table} columns={columns} kind={kind as string} />
      {hasPagination && table.getRowModel().rows?.length ? (
        <DataTablePagination
          className="px-10"
          table={table}
          pagination={{ pageIndex, pageSize }}
          total={total ?? 0}
        />
      ) : null}
    </>
  )
}
