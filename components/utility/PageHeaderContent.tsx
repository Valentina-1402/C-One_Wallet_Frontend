import React from "react"
import Link from "next/link"

import { Typography } from "../Typography"
import { Icons } from "../icons"

interface PageHeaderContentPropTypes {
  href?: string
  title: string
  description?: string
}

const PageHeaderWithLink = React.memo(
  ({ href, title }: PageHeaderContentPropTypes) => (
    <Link href={href as string}>
      <div className="flex items-center">
        <Icons.backArrow className="mr-3 h-4 w-4 text-grey" />
        <Typography className="text-sm font-medium text-primary-alternate">
          {title}
        </Typography>
      </div>
    </Link>
  )
)

PageHeaderWithLink.displayName = "PageHeaderWithLink"

const PageHeader = React.memo(({ title }: PageHeaderContentPropTypes) => (
  <Typography variant="h3" className="font-medium text-primary-alternate">
    {title}
  </Typography>
))

PageHeader.displayName = "PageHeader"

const AdminPageHeader = React.memo(
  ({ title, description }: Omit<PageHeaderContentPropTypes, "href">) => (
    <div className="my-11">
      <Typography variant="h3">{title}</Typography>
      <Typography className="mt-2 text-sm text-primary-alternate">
        {description}
      </Typography>
    </div>
  )
)

AdminPageHeader.displayName = "AdminPageHeader"

export { PageHeader, PageHeaderWithLink, AdminPageHeader }
