import React from "react"
import Link from "next/link"

import { AdminOrganizations, IdentityEnum } from "@/types/types"
import { cn, identityType } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import {
  Typography,
  TypographyProps,
  typographyVariants,
} from "@/components/Typography"
import { Icons } from "@/components/icons"

import { ReviewAndVerifyOrganizationDetailsBadge } from "./ReviewAndVerifyOrganizationDetailsBadge"
import { ReviewKycButtons } from "./ReviewAndVerifyOrganizationDetailsHeader"

interface DetailsTitleProps extends TypographyProps {
  title: string
}

const DetailsTitle = React.memo(({ title, ...props }: DetailsTitleProps) => (
  <Typography className="mb-2" {...props}>
    {title}
  </Typography>
))

DetailsTitle.displayName = "DetailsTitle"

interface DetailsContent extends TypographyProps {
  children: React.ReactNode
}
const DetailsContent = React.memo(({ children, ...props }: DetailsContent) => (
  <Typography
    variant="muted"
    className="text-[15px] leading-6 tracking-[0.6px]"
    {...props}
  >
    {children}
  </Typography>
))

DetailsContent.displayName = "DetailsContent"

interface DetailsDocumentProps extends React.HTMLAttributes<HTMLDivElement> {
  documentName: string
  documentPath: string
}
export const DetailsDocument = ({
  documentName,
  documentPath,
  className,
  ...props
}: DetailsDocumentProps) => {
  return (
    <div
      className={cn("flex items-center justify-between", className)}
      {...props}
    >
      <div className="flex items-center gap-6">
        <figure className="flex h-[40px] w-[40px] items-center justify-center rounded-lg bg-blue-light">
          <Icons.file fill="#018FEA" className="h-[20px] w-[15px]" />
        </figure>
        <Typography className="text-primary-foreground">
          {documentName}
        </Typography>
      </div>
      <Link
        rel="noopener noreferrer"
        href={documentPath}
        target="_blank"
        className={cn(
          typographyVariants({ variant: "p" }),
          "text-sm text-black-alternate underline"
        )}
      >
        Review
      </Link>
    </div>
  )
}

DetailsDocument.displayName = "DetailsDocument"

interface ReviewAndVerifyKycDetailsContentProps {
  organization: AdminOrganizations
}

const ReviewAndVerifyKycDetailsContent = ({
  organization,
}: ReviewAndVerifyKycDetailsContentProps) => {
  const getUser = (role: "director" | "owner") => {
    return organization?.shareholders.find(
      (shareholder) => shareholder.roles[0] === role
    )
  }

  return (
    <section>
      <ReviewAndVerifyOrganizationDetailsBadge label="Business Information" />
      <div className="mb-8 mt-7 pl-4">
        <DetailsTitle title="Registered Business Address" />
        <DetailsContent>
          {organization?.kycMeta?.businessInfo?.businessAddress
            ? organization?.kycMeta?.businessInfo?.businessAddress
            : "N/A"}{" "}
          <br />
          {organization?.kycMeta?.businessInfo?.emailAddress
            ? organization?.kycMeta?.businessInfo?.emailAddress
            : "N/A"}{" "}
          <br />
          {organization?.kycMeta?.address?.lgaName ?? "N/A"} <br />
          {organization?.kycMeta?.address?.cityName ?? "N/A"} <br />
          {organization?.kycMeta?.address?.stateName ?? "N/A"}
        </DetailsContent>
        <Separator className="my-4 border-t-[1.5px] border-input" />
        <DetailsTitle title="Business Type" />
        <DetailsContent>
          {organization?.kycMeta?.address?.businessType ?? "N/A"}
        </DetailsContent>
        <Separator className="my-4 border-t-[1.5px] border-input" />
        <DetailsTitle title="Nature of Business" />
        <DetailsContent>
          {organization?.kycMeta?.businessInfo?.natureOfBusiness
            ? organization?.kycMeta?.businessInfo?.natureOfBusiness
            : "N/A"}
        </DetailsContent>
      </div>
      <ReviewAndVerifyOrganizationDetailsBadge label="Business Document" />
      <div className="mb-8 mt-7 pl-4">
        <DetailsTitle title="CAC (RC Number)" />
        <DetailsContent>
          {organization?.kycMeta?.address?.rcNumber
            ? organization?.kycMeta?.address?.rcNumber
            : "N/A"}
        </DetailsContent>
        <Separator className="my-4 border-t-[1.5px] border-input" />
        <DetailsTitle title="TIN" />
        <DetailsContent>
          {organization?.kycMeta?.businessInfo?.taxIdNumber
            ? organization?.kycMeta?.businessInfo?.taxIdNumber
            : "N/A"}
        </DetailsContent>
        <Separator className="my-4 border-t-[1.5px] border-input" />
        <DetailsDocument
          documentName="Memart"
          documentPath={
            organization?.kycMeta?.businessInfo
              ?.memorandomAndArticlesOfAssociationUrls[0] ?? "N/A"
          }
        />
        <Separator className="my-4 border-t-[1.5px] border-input" />
        <DetailsDocument
          documentName="CAC Document"
          documentPath={
            organization?.kycMeta?.businessInfo?.cacDocumentUrl ?? "N/A"
          }
        />
      </div>
      <ReviewAndVerifyOrganizationDetailsBadge label="Business Representatives" />
      {organization?.kycMeta?.businessInfo?.listOfDirectors?.length ? (
        organization?.kycMeta?.businessInfo?.listOfDirectors?.map(
          (director, index, directors) => (
            <div key={index} className="mb-8 mt-7 pl-4">
              <DetailsTitle title="Director’s Legal Name" />
              <DetailsContent>{director?.fullName}</DetailsContent>
              <Separator className="my-4 border-t-[1.5px] border-input" />
              <DetailsTitle title="Bank Verification Number" />
              <DetailsContent>{director?.bvn}</DetailsContent>
              <Separator className="my-4 border-t-[1.5px] border-input" />
              <DetailsTitle title="National Identification Number" />
              <DetailsContent>{director?.nin}</DetailsContent>
              <Separator className="my-4 border-t-[1.5px] border-input" />
              <DetailsDocument
                className="mt-6"
                documentName="Identification Document"
                documentPath={director?.validIdUrl ?? ""}
              />
              {directors?.length - 1 === index && (
                <Separator className="my-4 border-t-[1.5px] border-input" />
              )}
            </div>
          )
        )
      ) : (
        <div className="mb-8 mt-7 pl-4">
          <DetailsTitle className="mb-9" title="No Directors" />
        </div>
      )}
      <ReviewKycButtons
        organization={organization}
        className="justify-between gap-[33px]"
      />
    </section>
  )
}

export { ReviewAndVerifyKycDetailsContent, DetailsTitle, DetailsContent }
