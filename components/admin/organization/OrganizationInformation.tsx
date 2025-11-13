import { AdminOrganizations } from "@/types/types"

import { Typography } from "../../Typography"
import { Card, CardContent } from "../../ui/card"

interface OrganizationInformationProps {
  organization: AdminOrganizations
}
const OrganizationInformation = ({
  organization,
}: OrganizationInformationProps) => {
  return (
    <Card>
      <CardContent className="py-10">
        <div className="mb-8">
          <Typography className="text-sm text-grey-alternate">
            Organization Name
          </Typography>
          <Typography className="text-base">{organization?.name}</Typography>
        </div>
        <div className="mb-8">
          <Typography className="text-sm text-grey-alternate">
            Organization Size
          </Typography>
          <Typography className="text-base">
            {organization?.size} People
          </Typography>
        </div>
        <div>
          <Typography className="text-sm text-grey-alternate">
            Organization Website
          </Typography>
          <Typography className="text-base">{organization?.website}</Typography>
        </div>
      </CardContent>
    </Card>
  )
}

export { OrganizationInformation }
