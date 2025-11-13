import {
  ColumnDef,
  Table as TableProp,
  flexRender,
} from "@tanstack/react-table"

import { cn } from "@/lib/utils"
import EmptyState from "@/components/utility/EmptyState"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table"

interface TableCompProp<TData, TValue> {
  table: TableProp<TData>
  columns: ColumnDef<TData, TValue>[]
  kind: string
}
export default function TableComp<TData, TValue>({
  table,
  columns,
  kind,
}: TableCompProp<TData, TValue>) {
  const rowPadding = () => {
    switch (kind) {
      case "account":
      case "orgMembers":
      case "wallet-transaction":
      case "admin-organization-members":
      case "card-transaction":
      case "terminal-transaction":
      case "admin-team-members":
        return "first:pl-10 last:pr-10"
      default:
        break
    }
  }
  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow
            className={cn(
              kind === "account" || kind === "wallet-transaction"
                ? "bg-accent-foreground"
                : ""
            )}
            key={headerGroup.id}
          >
            {headerGroup.headers.map((header) => {
              return (
                <TableHead className={cn(rowPadding())} key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              )
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows?.length ? (
          table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              data-state={row.getIsSelected() && "selected"}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell className={cn(rowPadding())} key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow className="hover:bg-white">
            <TableCell colSpan={columns.length} className="pt-16">
              <EmptyState kind={kind} />
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
