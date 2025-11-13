import { useState } from "react"
import {
  ReportSummary,
  useGetSummaryList,
} from "@/api/wallet-activity/get-summary-list"
import { report_summary_list_columns } from "@/table-schemas/report-summary-list-schema"
import { DateRange } from "react-day-picker"

import { getOrgId } from "@/lib/get-token"
import { addCommasToNumber } from "@/lib/utils"
import BasicDataTable from "@/components/ui/data-table/basic-data-table"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import EmptyState from "@/components/utility/EmptyState"
import { DateFilter } from "@/components/wallet-activity/DateFilter"

export default function SummaryListComp() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: undefined,
    to: undefined,
  })
  const orgId = getOrgId()
  const { data, isLoading: fetchingSummaryList } = useGetSummaryList(
    orgId as string,
    {
      startDate: dateRange?.from?.toDateString() ?? undefined,
      endDate: dateRange?.to?.toDateString() ?? undefined,
    }
  )

  return (
    <>
      <section>
        <Typography variant="h3" className="mb-6 text-primary-foreground">
          Report Summary List (
          {addCommasToNumber(data?.data?.activeWalletCount ?? 0)} active wallet
          {(data?.data?.activeWalletCount ?? 0) > 1 ? "s" : ""})
        </Typography>
        <div className="flex items-center gap-4">
          <DateFilter date={dateRange as DateRange} setDate={setDateRange} />
        </div>
      </section>
      <section className="mt-5">
        {fetchingSummaryList ? (
          <Spinner />
        ) : data?.data?.reportSummaries?.length ? (
          <BasicDataTable
            kind="wallet-transaction"
            data={data?.data?.reportSummaries as ReportSummary[]}
            columns={report_summary_list_columns}
            hasPagination
            total={20}
          />
        ) : (
          <EmptyState kind="wallet-transaction" />
        )}
      </section>
    </>
  )
}
