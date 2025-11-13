import { useGetOrganizationSummary } from "@/api/admin/organization/get-organization-summary"
import { SelectIcon } from "@radix-ui/react-select"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { HomePageLineChart } from "@/components/charts/HomePageLineChart"
import { Icons } from "@/components/icons"
import { HomeCard } from "@/components/utility/HomeCard"
import { AdminPageHeader } from "@/components/utility/PageHeaderContent"

export default function IndexPage() {
  const { data, isLoading } = useGetOrganizationSummary()
  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader
          title="Home"
          description="Overview of all Organizations and Customers"
        />
      </section>
      {isLoading ? (
        <Spinner />
      ) : (
        <section className="mb-16 grid grid-cols-4 gap-5">
          <HomeCard
            label="Organizations"
            value={data?.data?.organizationsCount as number}
            tooltipMessage="Total onboarded organizations on Cafeone"
          />
          <HomeCard
            label="All Customers"
            value={data?.data?.customersCount as number}
            tooltipMessage="Total onboarded customers across all organizations using Cafeone"
          />
          <HomeCard
            label="All Wallets"
            value={data?.data?.walletCount as number}
            tooltipMessage="Total debit cards issued to customers across all organizations "
          />
          <HomeCard
            label="All Users"
            value={data?.data?.orgMembersCount as number}
            tooltipMessage="Total POS terminals issued to customers across all organizations "
          />
        </section>
      )}
      <section className="mb-10 hidden">
        <div className="mb-4 flex items-center justify-between">
          <Typography className="text-base">Transactions</Typography>

          <Select defaultValue="30">
            <SelectTrigger className="w-[190px] bg-white font-semibold text-primary-foreground">
              <SelectIcon className="mr-2">
                <Icons.calendar className="h-4 w-4" />
              </SelectIcon>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="w-[170px] bg-primary-white">
              <SelectItem value="30" id="30">
                Last 30 days
              </SelectItem>
              <SelectItem value="90" id="90">
                Last 90 days
              </SelectItem>
              <SelectItem value="365" id="365">
                Last 365 days
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <HomePageLineChart />
      </section>
    </AdminDashboardLayout>
  )
}
