import React from "react"
import { useRouter } from "next/router"
import { verifyOrganization } from "@/api/organization"
import { useGeneralContext } from "@/context/GeneralContext"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import Cookies from "js-cookie"

import { OrganizationTypes } from "@/types/types"
import { getOrgId } from "@/lib/get-token"
import { cn, displayErrorMessage, getFile } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import SimpleSteps from "@/components/SimpleSteps"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import VerifyOrganizationLayout from "@/components/layouts/VerifyOrganizationLayout"
import useNotification from "@/components/useNotification"
import ShowSpinner from "@/components/utility/ShowSpinner"

export default function ReviewDetails() {
  const router = useRouter()
  const { existingData, mediaData } = useGeneralContext()
  const orgId = getOrgId()
  const { errorToast } = useNotification()

  const verifyOrganizationMutation = useMutation({
    mutationFn: verifyOrganization,
    onSuccess: async () => {
      location.href = "/dashboard"
      Cookies.remove("c1-verify")
      localStorage.removeItem("c1-organization-documents")
      localStorage.removeItem("c1-organization-representatives")
    },
    onError: (e: AxiosError) => {
      errorToast(displayErrorMessage(e))
    },
  })

  const handleVerifiOrganization = async () => {
    if (!orgId) return

    const organizations = localStorage.getItem("organizations")

    if (!organizations) return

    const orgs = JSON.parse(organizations) as OrganizationTypes[]
    const currentOrg = orgs.find((org) => org.id === orgId)

    if (!currentOrg) return

    if (!existingData?.listOfDirectors?.length) return

    verifyOrganizationMutation.mutate({
      address: {
        street: existingData?.street ?? "",
        city: existingData?.city ?? "",
        lgaName: existingData?.lgaName ?? "",
        phone: existingData?.phone ?? "",
        stateName: existingData?.stateName ?? "",
      },
      rcNumber: existingData?.cacNumber ?? "",
      businessType: existingData?.organizationType ?? "",
      businessInfo: {
        businessAddress: existingData?.street ?? "",
        businessName: currentOrg?.name,
        cacDocumentUrl: existingData?.cacDocument?.url ?? "",
        emailAddress: existingData?.emailAddress ?? "",
        memorandomAndArticlesOfAssociationUrls: [
          existingData?.memart?.url ?? "",
        ],
        natureOfBusiness: existingData?.natureOfBusiness ?? "",
        registeredAddress: existingData?.street ?? "",
        socialMediaHandles: [],
        taxIdNumber: existingData?.tin ?? "",
        listOfDirectors: existingData?.listOfDirectors?.map(
          ({ firstName, lastName, ...director }) => ({
            ...director,
            fullName: `${firstName} ${lastName}`,
            validIdUrl: director?.validIdUrl?.url,
          })
        ),
      },
      organizationId: orgId,
    })
  }

  const Attachment = ({
    name,
    url,
    className,
  }: {
    name: string
    url: string
    className?: string
  }) => (
    <div
      className={cn(
        "flex items-center justify-between border-b-[1.5px] border-solid border-input py-[16px]",
        className
      )}
    >
      <div className="flex items-center">
        <div className="mr-[24px] flex h-[40px] w-[40px] items-center justify-center rounded-lg bg-blue-light">
          <Icons.file fill="#018FEA" className="h-[20px] w-[15px]" />
        </div>
        <Typography className="text-primary-foreground">{name}</Typography>
      </div>
      <a
        target="_blank"
        href={url}
        className="text-[14px] font-medium text-blue"
        rel="noreferrer"
      >
        View
      </a>
    </div>
  )

  return (
    <VerifyOrganizationLayout step="3">
      <section className="mt-[34px] flex items-center justify-center px-[48px]">
        <div className="flex max-w-[430px] flex-col items-start">
          <Typography className="mb-[16px]" variant="h2">
            Review and Submit details
          </Typography>
          <Typography className="leading-[26px]" variant="muted">
            You are almost ready to verify your Organisation. Please double
            check that the information you provided is correct and up to date.
          </Typography>
          <div className="mb-[40px] mt-[50px]">
            <SimpleSteps />
          </div>
          <section className="mb-[32px] w-full">
            <div className="mb-[32px] flex items-center justify-between rounded-lg bg-accent-foreground px-[16px] py-[11px]">
              <Typography className="text-primary-forground text-[15px] font-semibold">
                Business Information
              </Typography>
              <span
                onClick={() => router.push("/verify-organization?from=review")}
                className="text-primary-forground cursor-pointer text-[15px] font-semibold underline"
              >
                Edit
              </span>
            </div>
            <div className="ml-[14px] border-b-[1.5px] border-solid border-input pb-[16px]">
              <Typography className="mb-[8px] text-primary-foreground">
                Registered Business Address
              </Typography>
              <Typography className="leading-[27px] text-grey-alternate">
                {existingData?.street}, <br />
                {existingData?.lgaName}. <br />
                {existingData?.city} <br />
                {existingData?.stateName} <br />
                {existingData?.phone} <br />
                {existingData?.emailAddress} <br />
              </Typography>
            </div>
            <div className="ml-[14px] space-y-4 pt-[16px]">
              <div className="space-y-2">
                <Typography className="text-primary-foreground">
                  Business Type
                </Typography>
                <Typography className="leading-[27px] text-grey-alternate">
                  {existingData?.organizationType}
                </Typography>
              </div>
              <div className="space-y-2">
                <Typography className="mb-[8px] text-primary-foreground">
                  Nature of Business Type
                </Typography>
                <Typography className="leading-[27px] text-grey-alternate">
                  {existingData?.natureOfBusiness}
                </Typography>
              </div>
            </div>
          </section>
          <section className="mb-[32px] w-full">
            <div className="mb-[32px] flex items-center justify-between rounded-lg bg-accent-foreground px-[16px] py-[11px]">
              <Typography className="text-primary-forground text-[15px] font-semibold">
                Business Document
              </Typography>
              <span
                onClick={() =>
                  router.push(
                    "/verify-organization/organization-documents?from=review"
                  )
                }
                className="text-primary-forground cursor-pointer text-[15px] font-semibold underline"
              >
                Edit
              </span>
            </div>
            <div className="ml-[14px] space-y-4 border-b-[1.5px] border-solid border-input pb-[16px]">
              <div className="space-y-2">
                <Typography className="mb-[8px] text-primary-foreground">
                  CAC (RC Number)
                </Typography>
                <Typography className="leading-[27px] text-grey-alternate">
                  {existingData?.cacNumber}
                </Typography>
              </div>
              <div className="space-y-2">
                <Typography className="mb-[8px] text-primary-foreground">
                  Tax ID Number
                </Typography>
                <Typography className="leading-[27px] text-grey-alternate">
                  {existingData?.tin}
                </Typography>
              </div>
            </div>
            <div className="ml-[14px]">
              <Attachment
                name="CAC Document"
                url={existingData?.cacDocument?.url ?? ""}
              />
              <Attachment
                name="Memart Document"
                url={existingData?.memart?.url ?? ""}
              />
            </div>
          </section>
          <section className="mb-[32px] w-full">
            <div className="mb-[32px] flex items-center justify-between rounded-lg bg-accent-foreground px-[16px] py-[11px]">
              <Typography className="text-primary-forground text-[15px] font-semibold">
                Business Representatives
              </Typography>
              <span
                onClick={() =>
                  router.push(
                    "/verify-organization/organization-representatives?from=review"
                  )
                }
                className="text-primary-forground cursor-pointer text-[15px] font-semibold underline"
              >
                Edit
              </span>
            </div>
            {existingData?.listOfDirectors?.map(
              (director, index, directors) => (
                <div className="mb-8" key={director?.bvn}>
                  <div className="ml-[14px] border-b-[1.5px] border-solid border-input pb-[16px]">
                    <Typography className="mb-[8px] text-primary-foreground">
                      Director’s Legal Name
                    </Typography>
                    <Typography className="leading-[27px] text-grey-alternate">
                      {director?.firstName} {director?.lastName}
                    </Typography>
                  </div>
                  <div className="ml-[14px] border-b-[1.5px] border-solid border-input py-[16px]">
                    <Typography className="mb-[8px] text-primary-foreground">
                      Bank Verification Number
                    </Typography>
                    <Typography className="leading-[27px] text-grey-alternate">
                      {director?.bvn}
                    </Typography>
                  </div>
                  <div className="ml-[14px] border-b-[1.5px] border-solid border-input py-[16px]">
                    <Typography className="mb-[8px] text-primary-foreground">
                      National Identification Number
                    </Typography>
                    <Typography className="leading-[27px] text-grey-alternate">
                      {director?.nin}
                    </Typography>
                  </div>
                  <div className="ml-[14px]">
                    <Attachment
                      className={cn(
                        directors?.length - 1 === index && "border-b-0"
                      )}
                      name="Identification Document"
                      url={director?.validIdUrl?.url}
                    />
                  </div>
                </div>
              )
            )}
          </section>
          <div className="ml-[14px] w-full">
            <Button
              className="w-full"
              type="button"
              size="lg"
              variant="secondary"
              onClick={handleVerifiOrganization}
              loading={verifyOrganizationMutation.isLoading}
            >
              Submit and Verify
            </Button>
          </div>
        </div>
        {verifyOrganizationMutation.isLoading ? (
          <Spinner text="Submitting Documents..." />
        ) : null}
        <ShowSpinner />
      </section>
    </VerifyOrganizationLayout>
  )
}
