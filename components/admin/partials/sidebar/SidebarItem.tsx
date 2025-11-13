import React, { HTMLAttributes } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import clsx from "clsx"
import { LucideProps } from "lucide-react"

import { checkRoutePathname } from "./sidebarhelpers"

export interface Item {
  name: string
  href: string
  icon: (props: LucideProps) => JSX.Element
  current: boolean
  category: string
}

interface SidebarItemProps extends HTMLAttributes<HTMLLIElement> {
  item: Item
}

const SidebarItem = React.memo(({ item, ...props }: SidebarItemProps) => {
  const { pathname } = useRouter()
  const isCurrentPath = checkRoutePathname(item.href, pathname)
  const IconComponent = item.icon
  return (
    <li {...props}>
      <Link
        href={item.href}
        className={clsx(
          isCurrentPath
            ? "font-semibold text-primary-foreground"
            : "font-medium text-primary-alternate hover:font-semibold",
          "group flex gap-x-3 rounded-md px-2 pb-4 text-sm leading-[26px]"
        )}
      >
        <IconComponent
          className={clsx(
            isCurrentPath ? "text-red" : "text-gray-400 group-hover:text-red",
            "h-5 w-5 shrink-0"
          )}
          aria-hidden="true"
        />
        {item.name}
      </Link>
    </li>
  )
})

SidebarItem.displayName = "SidebarItem"
export default SidebarItem
