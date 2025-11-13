import { useRef, useState } from "react"
import { useQuery } from "@tanstack/react-query"

import api from "@/lib/http"
import { downloadPdf } from "@/lib/utils"

const downloadTransactionReceipt = async (transactionId: string) => {
  const { data } = await api.get(`receipt/${transactionId}`, {
    responseType: "blob", // Important: This tells Axios to expect a binary response
  })
  return data
}

export const useDownloadTransactionReceipt = (id: string) => {
  const pdfRef = useRef<HTMLAnchorElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { refetch } = useQuery({
    queryKey: ["transactions", id, "receipt"],
    queryFn: () => downloadTransactionReceipt(id),
    enabled: false,
  })

  return {
    isLoading,
    pdfRef,
    downloadReceipt: () =>
      downloadPdf(
        refetch,
        setIsLoading,
        pdfRef,
        "Receipt downloaded",
        "receipt.pdf"
      ),
  }
}
