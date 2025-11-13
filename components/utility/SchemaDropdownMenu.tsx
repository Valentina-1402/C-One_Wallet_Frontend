"use client"

import React, { HTMLAttributes } from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuPrimitive,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icons } from "@/components/icons"

interface SchemaDropdownMenuProps
  extends DropdownMenuPrimitive.DropdownMenuProps {
  trigger?: React.ReactNode
  contentProps?: HTMLAttributes<HTMLDivElement>
}

export function SchemaDropdownMenu({
  children,
  trigger,
  contentProps,
  ...props
}: SchemaDropdownMenuProps) {
  return (
    <DropdownMenu {...props}>
      {trigger ? (
        trigger
      ) : (
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <Icons.moreHorizontal className="h-4 w-4 text-primary-alternate" />
          </Button>
        </DropdownMenuTrigger>
      )}
      <DropdownMenuContent
        align="end"
        className={cn(contentProps?.className)}
        {...contentProps}
      >
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
