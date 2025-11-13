import Link from "next/link"

import { cn } from "@/lib/utils"

import { Typography, typographyVariants } from "../../Typography"
import { Icons } from "../../icons"
import { Card, CardContent } from "../../ui/card"
import { HTMLAttributes } from "react"

interface OrganizationDetailsCardProps extends HTMLAttributes<HTMLDivElement> {
  label: string
  path: string
  value: string
}

const OrganizationDetailsCard = ({
  label,
  path,
  value,
  className,
  ...props
}: OrganizationDetailsCardProps) => {
  return (
    <Card className={className} {...props}>
      <CardContent className="px-6 py-4">
        <div className="mb-2 flex items-center justify-between">
          <Typography className="text-grey-alternate">{label}</Typography>
          <Link
            href={path}
            className={cn(
              typographyVariants({ variant: "p" }),
              "flex cursor-not-allowed items-center gap-2 text-sm text-grey-dropdown"
            )}
          >
            View all <Icons.chevronRight className="h-2.5 w-3 text-grey-dropdown" />
          </Link>
        </div>
        <Typography className="text-lg">{value}</Typography>
      </CardContent>
    </Card>
  )
}

export { OrganizationDetailsCard }
