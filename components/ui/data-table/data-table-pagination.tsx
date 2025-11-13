import { HTMLAttributes, useMemo } from "react"
import { useRouter } from "next/router"
import { PaginationState, Table } from "@tanstack/react-table"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

interface DataTablePaginationProps<TData>
  extends HTMLAttributes<HTMLDivElement> {
  table: Table<TData>
  pagination: PaginationState
  total: number
}
export function DataTablePagination<TData>({
  table,
  pagination,
  total,
  className,
  ...props
}: DataTablePaginationProps<TData>) {
  const router = useRouter()
  const canGoPrevious = useMemo(
    () => pagination?.pageIndex > 1,
    [pagination?.pageIndex]
  )
  const canGoNext = useMemo(
    () => pagination?.pageIndex < Math.ceil(total / pagination?.pageSize),
    [pagination?.pageIndex, total, pagination?.pageSize]
  )
  const getEndNumber = () => {
    if (!canGoNext) {
      return total
    }
    return pagination.pageSize * pagination.pageIndex
  }
  const getStartNumber = () => {
    if (!canGoPrevious) {
      return pagination.pageIndex
    } else if (!canGoNext) {
      return (pagination.pageIndex - 1) * pagination.pageSize + 1
    } else {
      return getEndNumber() + 1 - pagination.pageSize
    }
  }
  const goNext = () => {
    table.nextPage()
    router.push({
      pathname: router.pathname,
      query: {
        ...router.query,
        page: pagination.pageIndex + 1,
        limit: pagination.pageSize,
      },
    })
  }

  const goPrev = () => {
    table.previousPage()
    router.push({
      pathname: router.pathname,
      query: {
        ...router.query,
        page: pagination.pageIndex - 1,
        limit: pagination.pageSize,
      },
    })
  }

  return (
    <div
      className={cn("flex items-center justify-between py-12", className)}
      {...props}
    >
      <div className="flex items-center">
        <Button
          className="mr-12"
          variant="ghost"
          size="sm"
          onClick={goPrev}
          disabled={!canGoPrevious}
        >
          <Icons.prev className="h-3 w-3 text-grey-alternate" />
          <Typography className="ml-[10px] text-primary-foreground">
            Prev
          </Typography>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={goNext}
          disabled={!canGoNext}
        >
          <Typography className="mr-[10px] text-primary-foreground">
            Next
          </Typography>
          <Icons.next className="h-3 w-3 text-grey-alternate" />
        </Button>
        <div>
          <span className="text-[15px] font-medium text-primary-foreground">
            {getStartNumber()} - {getEndNumber()}
            <span className="text-grey-alternate "> of {total}</span>
          </span>
        </div>
      </div>
      <Select
        onValueChange={(val) => {
          router.push({
            pathname: router.pathname,
            query: {
              ...router.query,
              page: 1,
              limit: Number(val),
            },
          })
        }}
      >
        <SelectTrigger className="w-[170px] font-semibold text-primary-foreground">
          <SelectValue placeholder="Rows per page" />
        </SelectTrigger>
        <SelectContent className="w-[170px] bg-primary-white">
          <SelectItem value="10">10</SelectItem>
          <SelectItem value="20">20</SelectItem>
          <SelectItem value="50">50</SelectItem>
          <SelectItem value="100">100</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
