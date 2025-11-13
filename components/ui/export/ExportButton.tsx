import React from "react"
import { FileText } from "lucide-react"

import { Button, ButtonProps } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icons } from "@/components/icons"

interface ExportField {
  key: string
  label: string
  formatter?: (value: any, row: any) => string
}

interface ExportButtonProps extends Omit<ButtonProps, "onClick"> {
  data: any[]
  fileName?: string
  children?: React.ReactNode
  fields?: ExportField[]
}

export function ExportButton({
  data,
  fileName = "exported-data",
  children,
  fields,
  ...buttonProps
}: ExportButtonProps) {
  const handleCsvExport = () => {
    if (!data || data.length === 0) {
      console.error("No data to export")
      return
    }

    try {
      let headers: string[] = []
      let csvRows: string[][] = []

      if (fields && fields.length > 0) {
        headers = fields.map((field) => field.label)

        csvRows = data.map((row) =>
          fields.map((field) => {
            const value = field.formatter
              ? field.formatter(row[field.key], row)
              : row[field.key]

            const resolvedValue = field.key.includes(".")
              ? getNestedValue(row, field.key)
              : value

            return resolvedValue === null || resolvedValue === undefined
              ? ""
              : String(resolvedValue)
          })
        )
      } else {
        if (
          data.length > 0 &&
          typeof data[0] === "object" &&
          data[0] !== null
        ) {
          headers = Object.keys(data[0])
          csvRows = data.map((row) =>
            headers.map((header) => {
              const cellValue =
                row[header] === null || row[header] === undefined
                  ? ""
                  : row[header]
              return typeof cellValue === "string" && cellValue.includes(",")
                ? `"${cellValue}"`
                : String(cellValue)
            })
          )
        } else {
          console.error("Cannot export data: non-object items in array")
          return
        }
      }

      // Create CSV content
      let csvContent = headers.join(",") + "\n"
      csvContent += csvRows
        .map((row) =>
          row
            .map((cell) =>
              typeof cell === "string" && cell.includes(",")
                ? `"${cell}"`
                : cell
            )
            .join(",")
        )
        .join("\n")

      // Create and trigger download
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.setAttribute("href", url)
      link.setAttribute("download", `${fileName}.csv`)
      link.style.visibility = "hidden"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Error exporting CSV:", error)
    }
  }

  // Helper function to get values from nested objects (e.g., "organization.name")
  const getNestedValue = (obj: any, path: string): any => {
    const keys = path.split(".")
    return keys.reduce(
      (o, key) => (o && o[key] !== undefined ? o[key] : null),
      obj
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="flex items-center text-sm"
          variant="outline"
          rounded="lg"
          {...buttonProps}
        >
          <Icons.download className="mr-2 h-3 w-3" />
          {children || "Export"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleCsvExport}>
          <FileText className="mr-2 h-4 w-4" />
          Export as CSV
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
