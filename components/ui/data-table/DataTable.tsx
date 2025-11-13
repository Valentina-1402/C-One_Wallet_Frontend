import React, { SetStateAction, useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import {
  ColumnDef,
  Table,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"

import {
  FilterOption,
  GenericQueryResponse,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import usePagination from "@/hooks/usePagination"
import Spinner from "@/components/Spinner"

import { ExportButton } from "../export/ExportButton"
import { convertToFilterFormat } from "./data-table-helpers"
import { DataTablePagination } from "./data-table-pagination"
import { DataTableToolbar } from "./data-table-toolbar"
import TableComp from "./table-comp"

interface TablePropTypes<TData, TValue> {
  showToolbar?: boolean
  showPagination?: boolean
  onGetTable?: (table: Table<TData>) => void
  queryId?: string
  searchKey?: string
  children?: React.ReactNode
  kind?: string
  queryKey: string[]
  filterOptions: FilterOption[]
  setFilterOptions: React.Dispatch<SetStateAction<FilterOption[]>>
  columns: ColumnDef<TData, TValue>[]
  fetchData: (
    query: QueryPayload,
    id?: string
  ) => Promise<ResponseInterface<GenericQueryResponse<TData>>>
  showExportBtn?: boolean
  getExportFields?: any
}

export default function DataTable<TData, TValue>({
  showToolbar = true,
  showPagination = true,
  onGetTable,
  queryId,
  searchKey,
  children,
  fetchData,
  queryKey,
  filterOptions,
  setFilterOptions,
  columns,
  kind,
  showExportBtn,
  getExportFields,
}: TablePropTypes<TData, TValue>) {
  const { pageIndex, pageSize, columnFilters, filters } = usePagination()

  const isFiltered = columnFilters.length > 0

  const searchObject = isFiltered
    ? { [columnFilters[0]?.id]: `${columnFilters[0]?.value}` }
    : {}

  const defaultData = React.useMemo(() => [], [])
  const { data: queryData, isLoading } = useQuery({
    queryKey: [...queryKey, { pageIndex, pageSize }, columnFilters, filters],
    queryFn: () =>
      fetchData(
        {
          page: pageIndex,
          limit: pageSize,
          filter: JSON.stringify({
            ...searchObject,
            ...convertToFilterFormat(filters),
          }),
        },
        queryId
      ),
    keepPreviousData: true,
  })
  const table = useReactTable({
    data: queryData?.data?.data ?? defaultData,
    columns,
    pageCount: -1,
    state: {
      pagination: {
        pageIndex,
        pageSize,
      },
      columnFilters,
    },
    getCoreRowModel: getCoreRowModel(),
    manualFiltering: true,
    manualPagination: true,
    debugTable: true,
  })

  useEffect(() => {
    if (onGetTable) {
      onGetTable(table)
    }
  }, [])

  const exportFields =
    kind && getExportFields ? getExportFields(kind) : undefined

  if (isLoading) {
    return <Spinner />
  }
  return (
    <>
      {showToolbar ? (
        <DataTableToolbar
          searchKey={searchKey}
          filterOptions={filterOptions}
          setFilterOptions={setFilterOptions}
          table={table}
        >
          {showExportBtn && (
            <ExportButton
              data={queryData?.data?.data ?? []}
              fileName={kind}
              fields={exportFields}
              className="ml-3"
            >
              Export All
            </ExportButton>
          )}

          {children}
        </DataTableToolbar>
      ) : null}

      <TableComp table={table} columns={columns} kind={kind as string} />
      {table.getRowModel().rows?.length && showPagination ? (
        <DataTablePagination
          table={table}
          pagination={{ pageIndex, pageSize }}
          total={queryData?.data?.totalRecords ?? 0}
        />
      ) : null}
    </>
  )
}
