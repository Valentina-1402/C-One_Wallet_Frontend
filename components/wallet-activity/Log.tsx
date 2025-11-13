import { useRef, useState } from "react"
import { useRouter } from "next/router"
import {
  GetWalletActivityLog,
  TransactionCategory,
  TransactionType,
  useGetWalletActivityLog,
} from "@/api/wallet-activity/get-wallet-activity-log"
import { wallet_activity_log_columns } from "@/table-schemas/wallet-activity-log-schema"
import { DateRange } from "react-day-picker"

import { transactionTypeOptions } from "@/lib/data"
import { getOrgId } from "@/lib/get-token"
import BasicDataTable from "@/components/ui/data-table/basic-data-table"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import EmptyState from "@/components/utility/EmptyState"
import { DateFilter } from "@/components/wallet-activity/DateFilter"
import {
  FilterInput,
  FilterSelect,
} from "@/components/wallet-activity/FilterInput"

export default function WalletActivityLogComp() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: undefined,
    to: undefined,
  })
  const minimumAmountRef = useRef<HTMLInputElement>(null)
  const maximumAmountRef = useRef<HTMLInputElement>(null)
  const internalAccountIdRef = useRef<HTMLInputElement>(null)

  const [transactionTypeValue, setTransactionTypeValue] = useState<string>()
  const router = useRouter()
  const {
    internalAccountId,
    reportSummaryId,
    transactionCategory,
    type,
    minimumAmount,
    maximumAmount,
  } = router.query
  const orgId = getOrgId()
  const { data, isLoading: fetchingWalletLog } = useGetWalletActivityLog(
    orgId as string,
    {
      internalAccountId: (internalAccountId as string) ?? undefined,
      reportSummaryId: (reportSummaryId as string) ?? undefined,
      transactionCategory:
        (transactionCategory as TransactionCategory) ?? undefined,
      type: (type as TransactionType) ?? undefined,
      minimumAmount: minimumAmount ? +minimumAmount : undefined,
      maximumAmount: maximumAmount ? +maximumAmount : undefined,
      startDate: dateRange?.from?.toDateString() ?? undefined,
      endDate: dateRange?.to?.toDateString() ?? undefined,
    }
  )

  return (
    <>
      <section>
        <Typography variant="h3" className="mb-6 text-primary-foreground">
          Wallet Activity Log
        </Typography>
        <div className="flex items-center gap-4">
          <FilterInput
            inputRef={internalAccountIdRef}
            defaultValue={(internalAccountId as string) ?? undefined}
            filterKey="internalAccountId"
            placeholder="Internal Account ID"
          />
          <FilterInput
            inputRef={minimumAmountRef}
            defaultValue={(minimumAmount as string) ?? undefined}
            filterKey="minimumAmount"
            placeholder="Minimum Amount"
          />
          <FilterInput
            inputRef={maximumAmountRef}
            defaultValue={(maximumAmount as string) ?? undefined}
            filterKey="maximumAmount"
            placeholder="Maximum Amount"
          />
          <FilterSelect
            filterValue={transactionTypeValue}
            setFilterValue={setTransactionTypeValue}
            filterOptions={transactionTypeOptions}
            filterKey="type"
            filterItem={(type as string) ?? undefined}
            placeholder="Type"
          />
          <DateFilter date={dateRange as DateRange} setDate={setDateRange} />
        </div>
      </section>
      <section className="mt-5">
        {fetchingWalletLog ? (
          <Spinner />
        ) : data?.data?.length ? (
          <BasicDataTable
            kind="wallet-transaction"
            data={data?.data as GetWalletActivityLog[]}
            columns={wallet_activity_log_columns}
            hasPagination
            total={20}
          />
        ) : (
          <EmptyState kind="wallet-transaction" />
        )}
      </section>
      {fetchingWalletLog && <Spinner />}
    </>
  )
}
