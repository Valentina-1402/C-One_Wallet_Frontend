import React from "react"

import { Typography } from "@/components/Typography"

interface ReviewAndVerifyOrganizationDetailsBadgeProps {
  label: string
}

const ReviewAndVerifyOrganizationDetailsBadge = React.memo(
  ({ label }: ReviewAndVerifyOrganizationDetailsBadgeProps) => {
    return (
      <div className="rounded-lg bg-accent-foreground px-4 py-3">
        <Typography className="font-semibold">{label}</Typography>
      </div>
    )
  }
)

ReviewAndVerifyOrganizationDetailsBadge.displayName =
  "ReviewAndVerifyOrganizationDetailsBadge"

export { ReviewAndVerifyOrganizationDetailsBadge }
