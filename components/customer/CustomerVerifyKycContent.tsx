"use client"

import React from "react"
import Image from "next/image"

import { AdminCustomer, GetKycVerification } from "@/types/types"
import { cn } from "@/lib/utils"

import { Typography } from "../Typography"
import {
  DetailsContent,
  DetailsDocument,
  DetailsTitle,
} from "../admin/organization/ReviewAndVerifyKycDetailsContent"
import { ReviewAndVerifyOrganizationDetailsBadge } from "../admin/organization/ReviewAndVerifyOrganizationDetailsBadge"
import { Icons } from "../icons"
import {
  DetailsHeader,
  DetailsLeft,
  DetailsLeftTexts,
} from "../layouts/DetailsHeader"
import { Separator } from "../ui/separator"
import { CustomerReviewKycButtons } from "./CustomerVerifyKycHeader"

type CustomerVerifyKycContentPropsType = {
  customer?: AdminCustomer
  kycVerification?: GetKycVerification
}
type BodySeparatorPropsType = {
  className?: string
}
const BodySeparator = ({ className }: BodySeparatorPropsType) => (
  <Separator className={cn("my-4 border-t-[1.5px] border-input", className)} />
)

type ContentHeaderData = AdminCustomer | GetKycVerification

type ContentHeaderPropsType = {
  data: ContentHeaderData
}
const ContentHeader = ({ data }: ContentHeaderPropsType) => {
  const returnPhoto = (value: ContentHeaderData) => {
    if ("photo" in value) {
      return value.photo
    }
    return value?.customer.photo
  }

  const returnName = (value: ContentHeaderData) => {
    if ("customer" in value) {
      return `${value.customer?.firstName} ${value.customer?.lastName}`
    }
    return `${value?.firstName} ${value?.lastName}`
  }
  const returnVerificationStatus = (value: ContentHeaderData) => {
    if ("status" in value) {
      return value.status
    } else {
      if (value?.tier === "0") {
        return "Unverified"
      }
      return "Verified"
    }
  }
  return (
    <div>
      <div className="flex items-center">
        {returnPhoto(data) ? (
          <Image
            className="h-auto w-auto"
            src={returnPhoto(data)}
            width={231}
            height={248}
            alt="Customer Image"
            priority
          />
        ) : null}
        <DetailsHeader className="mb-[58px] mt-12">
          <DetailsLeft>
            <DetailsLeftTexts>
              <div className="flex items-center">
                <Typography variant="h2">{returnName(data)}</Typography>
                <Separator
                  orientation="vertical"
                  className="mx-4 h-8 border border-input"
                />
                <div className="flex items-center gap-2">
                  <div
                    style={{ backgroundColor: "#F2F2F2" }}
                    className="flex h-7 w-7 items-center justify-center rounded-full"
                  >
                    <Icons.buildings className="h-3 w-3 text-grey" />
                  </div>
                  <Typography className="text-grey-alternate">
                    {data?.organization?.name}
                  </Typography>
                </div>
              </div>
              <Typography className="mt-1 flex items-center text-grey-alternate">
                KYC Status
                <span className="ml-2 text-primary-alternate">
                  {returnVerificationStatus(data)}
                </span>
              </Typography>
            </DetailsLeftTexts>
          </DetailsLeft>
        </DetailsHeader>
      </div>
    </div>
  )
}
const CustomerVerifyKycContent: React.FC<CustomerVerifyKycContentPropsType> = ({
  customer,
  kycVerification,
}) => {
  const returnCustomer = () => {
    if (customer) {
      return customer
    }
    return kycVerification?.customer
  }
  const returnHeaderData = () => {
    if (customer) {
      return customer
    }
    return kycVerification
  }

  const returnTier = () => {
    if (kycVerification) {
      return kycVerification?.upgradeTo
    } else {
      return customer?.tier
    }
  }
  return (
    <section>
      {returnTier() === "1" ? (
        <>
          <ContentHeader
            data={returnHeaderData() as AdminCustomer | GetKycVerification}
          />
          <DetailsTitle title="Date of Birth" />
          <DetailsContent>
            {returnCustomer()?.dob ?? "no record"}
          </DetailsContent>
          <BodySeparator />
          <DetailsTitle title="Gender" />
          <DetailsContent>
            {returnCustomer()?.gender ?? "no record"}
          </DetailsContent>
          <BodySeparator />
          <DetailsTitle title="Place of Birth" />
          <DetailsContent>
            {returnCustomer()?.placeOfBirth ?? "no record"}
          </DetailsContent>
          <BodySeparator />
          <DetailsTitle title="Address" />
          <DetailsContent>
            {returnCustomer()?.address1 ?? "no record"}
          </DetailsContent>
          <BodySeparator />
          <DetailsTitle title="Country" />
          <DetailsContent>
            {returnCustomer()?.country ?? "no record"}
          </DetailsContent>
        </>
      ) : null}
      {returnTier() === "2" ? (
        <>
          <ReviewAndVerifyOrganizationDetailsBadge label="Government Issued ID and Bank Verification Number" />
          <div className="mb-8 mt-7 pl-4">
            <DetailsTitle title="Government Issued ID" />
            <DetailsContent>
              {kycVerification?.customer?.identity?.type}
            </DetailsContent>
            <BodySeparator />
            <DetailsDocument
              documentName="Passport Front"
              documentPath={kycVerification?.identity?.front ?? ""}
            />
            <BodySeparator />
            <DetailsDocument
              documentName="Passport Back"
              documentPath={kycVerification?.identity?.back ?? ""}
            />
          </div>
          <ReviewAndVerifyOrganizationDetailsBadge label="Bank Verification Number" />
          <div className="mb-8 mt-7 pl-4">
            <DetailsTitle title="BVN" />
            <DetailsContent>
              {kycVerification?.customer?.bvnNumber}
            </DetailsContent>
          </div>
        </>
      ) : null}
      {returnTier() === "3" ? (
        <>
          <ReviewAndVerifyOrganizationDetailsBadge label="Utility Bill Document" />
          <div className="mb-8 mt-7 pl-4">
            <DetailsTitle title="Utility Bill" />
            <DetailsDocument
              documentName="Utility Bill"
              documentPath={returnCustomer()?.utilityBill ?? ""}
            />
          </div>
        </>
      ) : null}
      {customer ? (
        <CustomerReviewKycButtons
          customer={customer}
          className="mt-12 justify-between gap-[33px]"
        />
      ) : (
        <CustomerReviewKycButtons
          kycVerification={kycVerification}
          className="mt-12 justify-between gap-[33px]"
        />
      )}
    </section>
  )
}

export { CustomerVerifyKycContent }
