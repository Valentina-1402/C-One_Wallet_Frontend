import { getCards } from "@/api/admin/debit-cards/get-cards"
import { debit_card_columns } from "@/table-schemas/debit-card-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import DataTable from "@/components/ui/data-table/DataTable"
import DebitCardsLayout from "@/components/layouts/DebitCardsLayout"

const getExportFields = (kind: string) => {
  switch (kind) {
    case "admin-debit-cards":
      return [
        {
          key: "pan",
          label: "Debit Card Bin Number",
          formatter: (value: string) => {
            // Format PAN to show only first 6-8 digits (BIN) and mask the rest
            if (!value) return ""
            const binPart = value.substring(0, 6) // First 6 digits are the BIN
            return binPart
          },
        },
        {
          key: "walletId",
          label: "Associated Wallet",
          formatter: (value: string) => value || "N/A",
        },
        {
          key: "createdAt", // Assuming this exists in the actual data or would need to be mocked
          label: "Request Date",
          formatter: (value: string) => {
            if (!value) return "N/A"
            // Format date if available, otherwise show N/A
            try {
              const date = new Date(parseInt(value) || value)
              return date.toLocaleDateString()
            } catch (e) {
              return "N/A"
            }
          },
        },
        {
          key: "requestedBy", // Assuming this exists in the actual data or would need to be mocked
          label: "Requested By",
          formatter: (_: any) => "N/A", // Placeholder if data doesn't include this
        },
        {
          key: "status",
          label: "Status",
          formatter: (value: string) => {
            if (!value) return ""
            // Format status to be more readable
            return value.replace(/_/g, " ").replace("CARD_STATUS", "").trim()
          },
        },
      ]
    default:
      return undefined
  }
}

export default function DebitCards() {
  const { cardFilterOptions, setCardFilterOptions } = useFilterOptions()
  return (
    <DebitCardsLayout>
      <DataTable
        kind="admin-debit-cards"
        columns={debit_card_columns}
        filterOptions={cardFilterOptions}
        setFilterOptions={setCardFilterOptions}
        fetchData={getCards}
        queryKey={["admin", "cards"]}
        searchKey="pan"
        showExportBtn
        getExportFields={getExportFields}
      ></DataTable>
    </DebitCardsLayout>
  )
}
