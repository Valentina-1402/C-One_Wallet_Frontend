import { useContext, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import { useLazyGetFormProgress } from "@/api/form-progress/get-form-progress"
import { useGetOrganizationQuery } from "@/api/organization/get-organization"
import { OrganizationContext } from "@/context/OrganizationContext"

import { cn } from "@/lib/utils"
import { ContactSupportButton } from "@/components/ui/ContactSupportButton"
import { Button, buttonVariants } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import OverviewCard from "@/components/cards/OverviewCard"
import { Icons } from "@/components/icons"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import { InviteMember } from "@/components/modals/InviteMember"
import { OverviewBadge } from "@/components/utility/OverviewBadge"

export default function IndexPage() {
  const router = useRouter()
  const { currentOrganization: organization } = useContext(OrganizationContext)
  const { isInitialLoading } = useGetOrganizationQuery(
    organization?.id as string
  )
  const { isInitialLoading: gettingFormProgress, refetch } =
    useLazyGetFormProgress("kyc_verification")
  const [isInviteMemberDialogOpen, setIsInviteMemberDialogOpen] =
    useState(false)

  const returnHeader = () => {
    if (organization?.verificationStatus === "approved") {
      return "Quick start guide"
    } else {
      return "Welcome to Cafe One"
    }
  }

  const hideIfApproved = () => {
    if (organization?.verificationStatus === "approved") {
      return false
    }
    return true
  }

  const showIfPendingOrUnderReview = () => {
    if (
      organization?.verificationStatus === "pending" ||
      organization?.verificationStatus === "under review"
    ) {
      return true
    }
    return false
  }

  const handleVerifyOrganization = async () => {
    try {
      const res = await refetch()
      if (res.data) {
        switch (res.data.progress) {
          case "1":
            router.push("/verify-organization/organization-documents")
            break
          case "2":
            router.push("/verify-organization/organization-representatives")
            break
          case "3":
            router.push("/verify-organization/review-details")
            break
          default:
            router.push("/verify-organization")
            break
        }
      } else {
        router.push("/verify-organization")
      }
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <DashboardLayout>
      {isInitialLoading && <Spinner />}
      <section className="flex">
        <div className="max-w-[542px]">
          <Typography
            role="heading"
            variant="h1"
            className="mb-3 font-semibold"
          >
            {returnHeader()}
          </Typography>
          {hideIfApproved() && (
            <Typography className="text-[16px] leading-6 text-primary-alternate">
              If you want to get started with integrating CafeOne Wallets to
              your apps, activate your account by filling in some basic
              information about your company. Incase you want to learn more
              about the options to integrate, have a look at the links below.
            </Typography>
          )}
          {organization?.verificationStatus === "awaiting" && (
            <Button
              size="lg"
              variant="secondary"
              className={`mt-[44px] rounded-lg`}
              onClick={handleVerifyOrganization}
              loading={gettingFormProgress}
            >
              Verify Organization
            </Button>
          )}
        </div>
      </section>
      <section className="mt-10 flex">
        {showIfPendingOrUnderReview() && (
          <OverviewBadge variant="info" className="basis-3/5">
            <div className="flex">
              <Icons.userSearch className="mr-3 w-5 text-blue" />
              <Typography className="text-primary-foreground">
                Your company account verification is under review, we’ll get
                back to you soon!
              </Typography>
            </div>
          </OverviewBadge>
        )}
        {organization?.verificationStatus === "rejected" && (
          <div className="flex basis-full items-center space-x-7">
            <OverviewBadge variant="danger" className="basis-4/5">
              <div className="flex items-center">
                <Icons.errorInfo className="mr-3 w-5 text-red" />
                <Typography className="text-primary-foreground">
                  We’re unable to verify your company, kindly reupload document
                  and make sure they are up to date.
                </Typography>
              </div>
            </OverviewBadge>
            <Link
              href="/verify-organization"
              className={cn(
                "w-[300px]",
                buttonVariants({ variant: "outline" })
              )}
            >
              Re-Upload Document
            </Link>
          </div>
        )}
      </section>
      <section
        className={cn(
          organization?.verificationStatus !== "approved"
            ? "mt-[84px]"
            : "mt-12"
        )}
      >
        <Typography className="mb-6 text-[16px] font-semibold">
          {organization?.verificationStatus !== "approved"
            ? "Quick start guide"
            : "Next steps to get started"}
        </Typography>
        <div className="grid grid-cols-2 gap-5">
          <Dialog
            open={isInviteMemberDialogOpen}
            onOpenChange={setIsInviteMemberDialogOpen}
          >
            <OverviewCard
              isDisabled={hideIfApproved()}
              title="Invite Team Members"
              buttonText="Invite Member"
              onClick={() => setIsInviteMemberDialogOpen(true)}
            >
              Collaborate seamlessly and customize team access for a smooth
              workflow.
            </OverviewCard>
            <InviteMember close={() => setIsInviteMemberDialogOpen(false)} />
          </Dialog>
          <OverviewCard
            isDisabled={hideIfApproved()}
            title="Create and Manage Customers"
            buttonText="Get Started"
            onClick={() => router.push("/dashboard/wallets")}
          >
            Efficiently handle and manage customer information
          </OverviewCard>
          <OverviewCard
            isDisabled={hideIfApproved()}
            title="Read API Documentation"
            buttonText="View Documentation"
            isLink={true}
            alertMessage="Documentation is coming soon. Please check back later."
          >
            Dive into details with our comprehensive API guide and equip your
            team for success.
          </OverviewCard>
        </div>
      </section>
      <section className="mt-[87px] flex items-center justify-between">
        <Typography className="text-base text-grey-alternate">
          <span className="text-primary-foreground">Have a question?</span>{" "}
          Contact our Help Center or contact us directly - We&apos;re here to
          help
        </Typography>
        <ContactSupportButton />
      </section>
    </DashboardLayout>
  )
}
