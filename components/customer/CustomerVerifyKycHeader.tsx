import React, { useState } from "react"
import { useVerifyCustomer } from "@/api/admin/customer/verify-customer"
import { useVerifyKyc } from "@/api/admin/kyc-verification/verify-kyc"

import { AdminCustomer, GetKycVerification } from "@/types/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import useNotification from "@/components/useNotification"

import RejectCustomerKyc from "../admin/modals/RejectCustomerKyc"
import { Dialog } from "../ui/dialog"

interface ReviewKycButtonsProps extends React.HTMLAttributes<HTMLDivElement> {
  customer?: AdminCustomer
  kycVerification?: GetKycVerification
}

const CustomerReviewKycButtons = ({
  kycVerification,
  customer,
  className,
  ...props
}: ReviewKycButtonsProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const { successToast } = useNotification()
  const { mutateAsync: verifyCustomer, isLoading } = useVerifyCustomer(
    customer?.id as string
  )
  const { mutateAsync: verifyKyc, isLoading: verifyingKyc } = useVerifyKyc()
  const approveKyc = async () => {
    try {
      if (customer) {
        await verifyCustomer({
          customerId: customer?.id as string,
          verify: true,
        })
        successToast("Customer's KYC has been approved")
      } else {
        await verifyKyc({
          verificationId: kycVerification?.id ?? "",
          data: {
            customerTier: kycVerification?.upgradeTo ?? "",
            reason: "",
            accepted: true,
            status: "approved",
          },
        })
        successToast("KYC has been approved")
      }
    } catch (e) {
      console.error(e)
    }
  }

  const rejectKyc = async () => {
    try {
      if (customer) {
        await verifyCustomer({
          customerId: customer?.id as string,
          verify: false,
        })
        successToast("Customer's KYC has been rejected")
      } else {
        setIsOpen(true)
      }
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <div className={cn("flex items-center", className)} {...props}>
      {isLoading || verifyingKyc ? <Spinner text="Verifyng KYC..." /> : null}
      <Button
        onClick={rejectKyc}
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
      >
        Approve KYC
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <RejectCustomerKyc
          kycVerification={kycVerification as GetKycVerification}
          close={() => setIsOpen(false)}
        />
      </Dialog>
    </div>
  )
}

interface CustomerVerifyKycHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  customer?: AdminCustomer
  kycVerification?: GetKycVerification
}

const CustomerVerifyKycHeader = ({
  kycVerification,
  customer,
  className,
  ...props
}: CustomerVerifyKycHeaderProps) => {
  const getTier = () => {
    if (customer) {
      return customer?.tier
    }
    return kycVerification?.upgradeTo
  }
  return (
    <div
      className={cn("flex items-center justify-between", className)}
      {...props}
    >
      <Typography className="text-primary" variant="h2">
        Review and Verify KYC (Tier {getTier()})
      </Typography>
      {customer ? (
        <CustomerReviewKycButtons customer={customer} className="gap-[11px]" />
      ) : (
        <CustomerReviewKycButtons
          kycVerification={kycVerification}
          className="gap-[11px]"
        />
      )}
    </div>
  )
}

export { CustomerVerifyKycHeader, CustomerReviewKycButtons }
