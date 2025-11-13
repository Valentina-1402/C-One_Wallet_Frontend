import React, { useState } from "react"
import { useAdminVerifyOrganization } from "@/api/admin/organization/verify-organization"

import { AdminOrganizations } from "@/types/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import useNotification from "@/components/useNotification"

import RejectKyc from "../modals/RejectKyc"

interface ReviewKycButtonsProps extends React.HTMLAttributes<HTMLDivElement> {
  organization: AdminOrganizations
}

const ReviewKycButtons = ({
  organization,
  className,
  ...props
}: ReviewKycButtonsProps) => {
  const { mutateAsync, isLoading } = useAdminVerifyOrganization(
    organization?.id as string
  )
  const { successToast } = useNotification()
  const [isOpen, setIsOpen] = useState(false)
  const approveKyc = async () => {
    try {
      await mutateAsync({
        id: organization?.id as string,
        verify: true,
      })
      successToast("Organization's KYC has been approved")
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <div className={cn("flex items-center", className)} {...props}>
      {isLoading && <Spinner text="Verifyng Organization..." />}
      <Button
        onClick={() => setIsOpen(true)}
        className="w-full"
        size="lg"
        variant="redOutline"
      >
        Reject KYC
      </Button>
      <Button
        onClick={approveKyc}
        className="w-full"
        size="lg"
        variant="success"
        disabled={organization?.verificationStatus === "approved"}
      >
        Approve KYC
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <RejectKyc organization={organization} close={() => setIsOpen(false)} />
      </Dialog>
    </div>
  )
}

interface ReviewAndVerifyOrganizationDetailsHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  organization: AdminOrganizations
}

const ReviewAndVerifyOrganizationDetailsHeader = ({
  organization,
  className,
  ...props
}: ReviewAndVerifyOrganizationDetailsHeaderProps) => {
  return (
    <div
      className={cn("flex items-center justify-between", className)}
      {...props}
    >
      <Typography className="text-primary" variant="h2">
        Review and Verify organization details
      </Typography>
      <ReviewKycButtons organization={organization} className="gap-[11px]" />
    </div>
  )
}

export { ReviewAndVerifyOrganizationDetailsHeader, ReviewKycButtons }
