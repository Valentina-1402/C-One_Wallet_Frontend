import { getCardRequests } from "@/api/admin/debit-cards/get-card-requests"
import { card_request_columns } from "@/table-schemas/card-request-schema"
import moment from "moment"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import DataTable from "@/components/ui/data-table/DataTable"
import DebitCardsLayout from "@/components/layouts/DebitCardsLayout"

const getExportFields = (kind: string) => {
  switch (kind) {
    case "admin-card-requests":
      return [
        {
          key: "createdAt",
          label: "Request Date",
          formatter: (value: string, row: any) => {
            const timestamp =
              value || row.delivery?.earliestDeliveryDate || "N/A"

            if (timestamp && timestamp !== "N/A") {
              return moment(parseInt(timestamp)).format("DD MMM YYYY")
            }
            return "N/A"
          },
        },
        {
          key: "requesterId",
          label: "Requested By",
          formatter: (value: string) => value || "N/A",
        },
        {
          key: "delivery.address",
          label: "Home or Office Address",
          formatter: (value: string, row: any) => {
            return row.delivery?.address || "N/A"
          },
        },
        {
          key: "delivery.state",
          label: "State",
          formatter: (value: string, row: any) => {
            return row.delivery?.state || "N/A"
          },
        },
        {
          key: "status",
          label: "Status",
          formatter: (value: string) => {
            if (!value) return "N/A"
            return value.charAt(0).toUpperCase() + value.slice(1)
          },
        },
      ]
    default:
      return undefined
  }
}

export default function DebitCardRequests() {
  const { cardRequestFilterOptions, setCardRequestFilterOptions } =
    useFilterOptions()

  return (
    <DebitCardsLayout>
      <DataTable
        kind="admin-card-requests"
        columns={card_request_columns}
        filterOptions={cardRequestFilterOptions}
        setFilterOptions={setCardRequestFilterOptions}
        fetchData={getCardRequests}
        queryKey={["admin", "card-requests"]}
        searchKey="status"
        showExportBtn
        getExportFields={getExportFields}
      ></DataTable>
    </DebitCardsLayout>
  )
}
