import React, { useContext, useEffect } from "react"
import { useRouter } from "next/router"
import { useGetActivitiesQuery } from "@/api/activity/get-activities"
import { useGetWalletBalanceAggregate } from "@/api/wallet/get-wallet-balance-aggregate"
import { OrganizationContext } from "@/context/OrganizationContext"
import { SelectIcon } from "@radix-ui/react-select"

import { convertCurrency, convertToIsoString, formatDate } from "@/lib/utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import IntegrationCard from "@/components/cards/IntegrationCard"
import LineChart from "@/components/charts/LineChart"
import { Icons } from "@/components/icons"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import useNotification from "@/components/useNotification"
import { PageHeader } from "@/components/utility/PageHeaderContent"

export default function Activity() {
  const router = useRouter()
  const { currentOrganization } = useContext(OrganizationContext)
  const { data: activities, isLoading, isError } = useGetActivitiesQuery()
  const { data: aggregate, isLoading: fetchingBalanceAggregate } =
    useGetWalletBalanceAggregate(currentOrganization?.id ?? "")
  const { errorToast } = useNotification()

  const apiCalls = activities?.apiCalls ?? []

  useEffect(() => {
    if (currentOrganization?.verificationStatus) {
      if (currentOrganization?.verificationStatus !== "approved") {
        errorToast("Company account verification is not complete")
        router.push("/dashboard")
      }
    }
  }, [])

  // group by date
  const groupDate: { [key: string]: any[] } = apiCalls.reduce(
    (groups, calls) => {
      const date = calls.timestamp.split("T")[0]
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(calls)
      return groups
    },
    {} as { [key: string]: any[] }
  )

  // group by date and count
  const chartDataArr = Object.keys(groupDate).map((date) => {
    return {
      date: formatDate(convertToIsoString(date), "short"),
      count: groupDate[date].length,
    }
  })

  // count total api calls
  const countAll = (items: any[], prop: string): number => {
    return items.reduce((accumulator: number, currentValue: any) => {
      return accumulator + currentValue[prop]
    }, 0)
  }

  const chartData = {
    labels: chartDataArr?.map((item) => item.date) || [],
    datasets: [
      {
        fill: true,
        label: "API Calls",
        data:
          chartDataArr?.map((data) =>
            Math.floor((data.count / countAll(chartDataArr, "count")) * 100)
          ) ?? [],
        backgroundColor: "#FFEAEA",
        borderColor: "#FF4242",
        borderWidth: 1,
      },
    ],
  }
  if (isError) {
    return <div>Something went wrong</div>
  }
  return (
    <DashboardLayout header={<PageHeader title="Activity" />}>
      <section className="mb-10">
        <Typography variant="h2" className="mb-3 text-primary-foreground">
          API Overview
        </Typography>
      </section>
      <section className="mt-14 grid grid-cols-3 gap-4">
        <IntegrationCard title="Total API Calls">
          <Typography className="mt-3 font-medium" variant={"h2"}>
            {activities?.totalApiCalls ?? 0}
          </Typography>
        </IntegrationCard>
        <IntegrationCard title="Total Wallets">
          <Typography className="mt-3 font-medium" variant={"h2"}>
            {activities?.wallets ?? 0}
          </Typography>
        </IntegrationCard>
        <IntegrationCard
          loading={fetchingBalanceAggregate}
          title="Cumulative Wallet Balance"
        >
          <Typography className="mt-3 font-medium" variant={"h2"}>
            {convertCurrency(aggregate?.data?.balance ?? 0)}
          </Typography>
        </IntegrationCard>
      </section>
      <section className="mt-16">
        <div className="mb-8 flex items-center justify-between">
          <Typography variant="h3" className="font-medium text-grey-alternate">
            API Calls
          </Typography>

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

        <div className="relative">
          <LineChart data={chartData} />
        </div>
      </section>
      {isLoading && <Spinner />}
    </DashboardLayout>
  )
}
