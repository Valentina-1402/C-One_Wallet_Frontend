import { useRef, useState } from "react"
import { useQuery } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { downloadPdf } from "@/lib/utils"

const exportTransactions = async () => {
  const { data } = await api.get(`${API_ENDPOINTS.ADMIN}/transactions/export`, {
    responseType: "blob", // Important: This tells Axios to expect a binary response
  })
  return data
}

export const useExportTransactions = () => {
  const pdfRef = useRef<HTMLAnchorElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { refetch } = useQuery({
    queryKey: ["admin", "transactions", "export"],
    queryFn: () => exportTransactions(),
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
