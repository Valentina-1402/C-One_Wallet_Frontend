import React, { HTMLAttributes } from "react"
import { useRouter } from "next/router"
import { Table } from "@tanstack/react-table"
import { DebounceInput } from "react-debounce-input"

import { cn } from "@/lib/utils"
import usePagination from "@/hooks/usePagination"
import { Icons } from "@/components/icons"

interface SearchTypes<TData> extends HTMLAttributes<HTMLDivElement> {
  searchKey?: string
  table: Table<TData>
  kind?: string
  inputClasses?: string
  iconClasses?: string
  disabled?: boolean
}

export default function Search<TData>({
  searchKey,
  table,
  kind,
  inputClasses,
  iconClasses,
  disabled,
  ...props
}: SearchTypes<TData>) {
  const router = useRouter()
  const { pageIndex, pageSize, columnFilters } = usePagination()

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    router.push({
      pathname: router.pathname,
      query: {
        ...router.query,
        page: pageIndex,
        limit: pageSize,
        search:
          event.target.value !== ""
            ? JSON.stringify([{ id: searchKey, value: event.target.value }])
            : "",
      },
    })
  }

  return (
    <div className="relative rounded-xl bg-accent-foreground" {...props}>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
        <Icons.search
          className={cn("h-4 w-4 text-primary-alternate", iconClasses)}
          aria-hidden="true"
        />
      </div>
      <DebounceInput
        disabled={disabled}
        type="text"
        className={cn(
          "block h-10 w-full rounded-2xl border-[1.5px] border-none border-input bg-transparent px-[20px] py-[23px] pl-12 text-sm font-medium text-accent file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-sm placeholder:font-medium placeholder:text-accent focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-accent-foreground disabled:text-black-alternate",
          inputClasses
        )}
        minLength={1}
        debounceTimeout={400}
        value={(columnFilters[0]?.value as string) ?? ""}
        onChange={onChange}
        placeholder={`Search ${kind ? kind : ""}`}
      />
    </div>
  )
}
