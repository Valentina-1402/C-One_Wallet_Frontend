import { useRef, useState } from "react"
import { useQuery } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { downloadPdf } from "@/lib/utils"

const exportTransactions = async (organizationId: string) => {
  const { data } = await api.get(
    `${API_ENDPOINTS.WALLET}/transactions/by-organization/${organizationId}/export`,
    {
      responseType: "blob", // Important: This tells Axios to expect a binary response
    }
  )
  return data
}

export const useExportTransactions = (organizationId: string) => {
  const pdfRef = useRef<HTMLAnchorElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { refetch } = useQuery({
    queryKey: ["transactions", organizationId, "export"],
    queryFn: () => exportTransactions(organizationId),
    enabled: false,
  })

  return {
    isLoading,
    pdfRef,
    exportTransactions: () =>
      downloadPdf(
        refetch,
        setIsLoading,
        pdfRef,
        "Transactions exported successfully",
        "transactions.csv"
      ),
  }
}
