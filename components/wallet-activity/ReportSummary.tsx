import { useState } from "react"
import { useGetReportSummary } from "@/api/wallet-activity/get-report-summary"
import { format } from "date-fns"

import { getOrgId } from "@/lib/get-token"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import { HomeCard } from "@/components/utility/HomeCard"

export default function ReportSummaryComp() {
  const orgId = getOrgId()
  const [date, setDate] = useState<Date>()
  const { data: activities, isLoading } = useGetReportSummary(
    orgId as string,
    date?.toDateString()
  )

  return (
    <>
      <section className="mb-10 flex items-center justify-between">
        <Typography variant="h3" className="mb-1 text-primary-foreground">
          Report Summary (
          {activities?.data?.reportDate ?? "No report for the specified date"})
        </Typography>
        <div className="space-y-2">
          <Popover modal={true}>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-[350px] justify-start space-x-2 rounded-2xl px-5 py-[23px] text-left text-sm font-medium",
                  !date && "text-primary-alternate"
                )}
              >
                <Icons.calendar className="h-4 w-4" />
                {date ? (
                  <span className="ml-3">{format(date, "PPP")}</span>
                ) : (
                  <span className="ml-3">Filter by date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                captionLayout="dropdown"
                fromYear={1940}
                toYear={2025}
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(date) =>
                  date > new Date() || date < new Date("1900-01-01")
                }
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </section>
      <section className="mt-10 grid grid-cols-4 gap-4">
        <HomeCard
          label="Total Wallets"
          value={activities?.data?.totalWalletCount ?? 0}
          tooltipMessage="Total wallets as of this day"
        />
        <HomeCard
          label="Total Transactions"
          value={activities?.data?.transactionsCount ?? 0}
          tooltipMessage="Total transactions as of this day"
        />
        <HomeCard
          label="Total Credits"
          value={activities?.data?.totalCredits ?? 0}
          tooltipMessage="Total credits made on this day"
          isBalance
        />
        <HomeCard
          label="Total Debits"
          value={activities?.data?.totalDebits ?? 0}
          tooltipMessage="Total debits made on this day"
          isBalance
        />
        <HomeCard
          label="Active Wallets"
          value={activities?.data?.activeWalletCount ?? 0}
          tooltipMessage="Total number of active wallets as of this day"
        />
        <HomeCard
          label="Cummulative Transactions"
          value={activities?.data?.cummulativeTransactionsCount ?? 0}
          tooltipMessage="Total number of transactions"
        />
        <HomeCard
          label="Cummulative Credits"
          value={activities?.data?.cummulativeCredits ?? 0}
          tooltipMessage="Total number of credits"
          isBalance
        />
        <HomeCard
          label="Cummulative Debits"
          value={activities?.data?.cummulativeDebits ?? 0}
          tooltipMessage="Total number of debits"
          isBalance
        />
        {/* <HomeCard
          label="Opening Balance"
          value={activities?.data?.openingBalance ?? 0}
          tooltipMessage="Initial wallet balance"
          isBalance
        />
        <HomeCard
          label="Closing Balance"
          value={activities?.data?.closingBalance ?? 0}
          tooltipMessage="Current wallet balance"
          isBalance
        /> */}
      </section>
      {isLoading && <Spinner />}
    </>
  )
}
