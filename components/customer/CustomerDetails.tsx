import Link from "next/link"
import { useRouter } from "next/router"

import { AdminCustomer, Customer } from "@/types/types"
import { cn, findLatestCreatedAt } from "@/lib/utils"

import { Typography, typographyVariants } from "../Typography"
import { Card, CardContent } from "../ui/card"

interface CustomerDetailsRowTypes {
  value?: string
  title: string
  className?: string
  children?: React.ReactNode
  noValue?: boolean
}
const CustomerDetailsRow = ({
  value,
  title,
  className,
  children,
  noValue = false,
}: CustomerDetailsRowTypes) => {
  return (
    <div
      className={cn(
        "grid grid-cols-4 border-b border-input last:border-none",
        className
      )}
    >
      <Typography className="text-grey-alternate">{title}</Typography>
      {!noValue && (
        <Typography
          className={cn(
            "col-span-2",
            !value ? "text-grey-alternate" : "text-primary-foreground"
          )}
        >
          {value ?? "N/A"}
        </Typography>
      )}
      {children}
    </div>
  )
}

type CustomerDetailsCompPropsType = {
  data: Customer | AdminCustomer
}

export default function CustomerDetailsComp({
  data,
}: CustomerDetailsCompPropsType) {
  const router = useRouter()
  const isAdmin = router.pathname === "/admin/customers/[id]"

  const getUtilityBill = () => {
    if (data) {
      if ("utilityBill" in data) {
        return data.utilityBill
      }
    }

    return null
  }
  const getCurrentKyc = () => {
    if (!data) return;
    
    if (isAdmin) return;

    if ("kycs" in data) {
      if (!data?.kycs) return;
      return findLatestCreatedAt(data?.kycs)
    }
  }
  return (
    <section className="grid grid-cols-3">
      <Card className="col-span-2">
        <CardContent className="px-0 pb-[18px]">
          <CustomerDetailsRow
            className="px-6 pb-3 pt-6"
            title="First Name"
            value={data?.firstName}
          />
          <CustomerDetailsRow
            className="px-6 py-3"
            title="Last Name"
            value={data?.lastName}
          />
          <CustomerDetailsRow
            className="px-6 py-3"
            title="Phone Number"
            value={data?.phone?.phoneNumber}
          />
          <CustomerDetailsRow
            className="px-6 py-3"
            title="BVN"
            value={data?.bvnNumber}
          >
            {data?.bvnNumber ? null : (
              <Typography className="cursor-not-allowed text-end text-sm text-grey-dropdown underline">
                Add BVN
              </Typography>
            )}
          </CustomerDetailsRow>
          <CustomerDetailsRow
            className="px-6 py-3"
            title="NIN"
            value={data?.nin}
          />
          <CustomerDetailsRow
            className="px-6 py-3"
            title="Email Address"
            value={data?.email}
          >
            {data?.email ? null : (
              <Typography className="cursor-not-allowed text-end text-sm text-grey-dropdown underline">
                Add Email
              </Typography>
            )}
          </CustomerDetailsRow>
          <CustomerDetailsRow
            className="px-6 py-3"
            title="Date of Birth"
            value={data?.dob as string | undefined}
          />
          <CustomerDetailsRow
            className="px-6 py-3"
            title="Place of Birth"
            value={data?.placeOfBirth as string | undefined}
          />
          <CustomerDetailsRow
            className="px-6 py-3"
            title="Home Address"
            value={data?.address?.street as string | undefined}
          />
          <CustomerDetailsRow
            className="px-6 py-3"
            title="City"
            value={data?.address?.city as string | undefined}
          />
          <CustomerDetailsRow
            className="px-6 py-3"
            title="State"
            value={data?.address?.state as string | undefined}
          />
          <CustomerDetailsRow
            className="px-6 py-3"
            title="Country"
            value={data?.address?.country as string | undefined}
          />
          <CustomerDetailsRow
            className="px-6 py-3"
            title="Gender"
            value={data?.gender as string | undefined}
          />
          {!isAdmin && <CustomerDetailsRow
            className="px-6 py-3 capitalize"
            title="KYC Status"
            value={!getCurrentKyc() ? "Not Submitted" : `Tier ${getCurrentKyc()?.upgradeTo} - ${getCurrentKyc()?.status}`}
          />}
          {isAdmin && (
            <>
              <CustomerDetailsRow
                className="px-6 py-3"
                title="ID Type"
                value={data?.identity?.type}
              />
              <CustomerDetailsRow
                className="px-6 py-3"
                title="Photo"
                value={undefined}
                noValue={true}
              >
                {!data?.photo ? null : (
                  <Link
                    rel="noopener noreferrer"
                    href={data?.photo}
                    target="_blank"
                    className={cn(
                      typographyVariants({ variant: "p" }),
                      "text-sm text-black-alternate underline"
                    )}
                  >
                    Review
                  </Link>
                )}
              </CustomerDetailsRow>
              <CustomerDetailsRow
                className="px-6 py-3"
                title="Passport Front"
                value={undefined}
                noValue={true}
              >
                {!data?.identity?.front ? null : (
                  <Link
                    rel="noopener noreferrer"
                    href={data?.identity?.front}
                    target="_blank"
                    className={cn(
                      typographyVariants({ variant: "p" }),
                      "text-sm text-black-alternate underline"
                    )}
                  >
                    Review
                  </Link>
                )}
              </CustomerDetailsRow>
              <CustomerDetailsRow
                className="px-6 py-3"
                title="Passport Back"
                value={undefined}
                noValue={true}
              >
                {!data?.identity?.back ? null : (
                  <Link
                    rel="noopener noreferrer"
                    href={data?.identity?.back}
                    target="_blank"
                    className={cn(
                      typographyVariants({ variant: "p" }),
                      "text-sm text-black-alternate underline"
                    )}
                  >
                    Review
                  </Link>
                )}
              </CustomerDetailsRow>
              <CustomerDetailsRow
                className="px-6 py-3"
                title="Utility Bill"
                value={undefined}
                noValue={true}
              >
                {!getUtilityBill() ? null : (
                  <Link
                    rel="noopener noreferrer"
                    href={getUtilityBill() as string}
                    target="_blank"
                    className={cn(
                      typographyVariants({ variant: "p" }),
                      "text-sm text-black-alternate underline"
                    )}
                  >
                    Utility Bill
                  </Link>
                )}
              </CustomerDetailsRow>
            </>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
