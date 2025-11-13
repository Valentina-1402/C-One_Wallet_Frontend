import React, { useState } from "react"
import { useDownloadTransactionReceipt } from "@/api/transactions/download-transaction-receipt"

import { AdminWalletTransaction, Transaction } from "@/types/types"
import {
  cn,
  convertCurrency,
  formatAmount,
  formatDate,
  removeUnderscore,
} from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import FileUpload from "@/components/FileUpload"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

interface TransactionReceiptPropTypes {
  transaction: Transaction & AdminWalletTransaction
  kind?: "admin" | "user"
}

interface TransactionRowPropTypes {
  title: string
  children: React.ReactNode
  className?: string
}
const TransactionRow = ({
  title,
  children,
  className,
}: TransactionRowPropTypes) => {
  return (
    <div className={cn("mb-5 flex items-center justify-between", className)}>
      <Typography className="text-grey-alternate">{title}</Typography>
      {children}
    </div>
  )
}

const TransactionReceipt = ({
  transaction,
  kind = "user",
}: TransactionReceiptPropTypes) => {
  const { downloadReceipt, pdfRef, isLoading } = useDownloadTransactionReceipt(
    transaction?.id
  )
  const [_receipt, setReceipt] = useState<Pick<File, "name" | "size">[]>([])
  const getFromAccount = (
    transaction: Transaction & AdminWalletTransaction
  ): string | null => {
    if (transaction?.fromAccount) {
      return transaction?.fromAccount?.name
    }

    if (transaction?.externalAccountDetail) {
      return `${transaction?.externalAccountDetail?.accountName} - ${transaction?.externalAccountDetail?.bankName}`
    }

    return "-"
  }

  const getToAccount = (
    transaction: Transaction & AdminWalletTransaction
  ): string | null => {
    if (transaction?.toAccount) {
      return transaction?.toAccount?.name
    }

    if (transaction?.externalAccountDetail) {
      return `${transaction?.externalAccountDetail?.accountName} - ${transaction?.externalAccountDetail?.bankName}`
    }

    return "-"
  }
  const paymentMethodIcon = {
    bank_transfer: (
      <Icons.buildingColumns className="h-5 w-5 text-primary-alternate" />
    ),
    wallet_to_wallet: (
      <Icons.transactions className="h-5 w-5 text-primary-alternate" />
    ),
    card: <Icons.creditCard className="h-5 w-5 text-primary-alternate" />,
    pos: <Icons.terminal className="h-5 w-5 text-primary-alternate" />,
  }
  return (
    <>
      <Card className="px-8 py-10">
        <div className="flex flex-row items-center justify-between">
          <div>
            <Typography className="mb-1 text-base text-grey-alternate">
              Spent
            </Typography>
            <Typography variant="h1">
              {convertCurrency(+transaction?.amount)}
            </Typography>
          </div>
          <div className="mt-0">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-grey-bubble">
              {transaction?.paymentMethod
                ? paymentMethodIcon[transaction?.paymentMethod]
                : null}
            </div>
            <Typography className="text-sm capitalize text-grey-alternate">
              {removeUnderscore(transaction?.paymentMethod)}
            </Typography>
          </div>
        </div>
        <Separator className="mb-8 mt-5" />
        <CardContent className="px-0 pb-0">
          <Typography className="mb-5 text-base font-semibold">
            Transaction Details
          </Typography>
          <TransactionRow title="Transaction Date">
            <Typography>
              {formatDate(new Date(transaction?.createdAt), "long")}
            </Typography>
          </TransactionRow>
          <TransactionRow title="Transaction From">
            <Typography className="text-right">
              {getFromAccount(transaction)}
            </Typography>
          </TransactionRow>
          <TransactionRow title="Transaction To">
            <Typography>{getToAccount(transaction)}</Typography>
          </TransactionRow>
          <TransactionRow title="Description">
            <Typography>{transaction?.memo ?? "-"}</Typography>
          </TransactionRow>
          <TransactionRow className="break-words" title="Reference ID">
            <Typography className="max-w-[350px] !leading-4">
              {transaction?.sessionId ?? "-"}
            </Typography>
          </TransactionRow>
          <TransactionRow title="Client ID">
            <Typography>{transaction?.yourTnxRef ?? "-"}</Typography>
          </TransactionRow>
          <TransactionRow title="C-One Ref">
            <Typography>{transaction?.id ?? "-"}</Typography>
          </TransactionRow>
          <TransactionRow className="hidden" title="Additional Notes">
            <Typography className="flex items-center">
              <Icons.plus className="mr-2 h-3 w-3 text-red-foreground" />
              Add a Note
            </Typography>
          </TransactionRow>
          <Typography className="mb-5 hidden text-grey-alternate">
            Attachment
          </Typography>
          <FileUpload
            className="hidden rounded-2xl border border-input bg-white"
            fileUploadkey="receipt"
            onFileUpload={(file) => setReceipt(file)}
            fileTypes={{ "image/*": [], "application/pdf": [] }}
            title="Upload File"
            subTitle="PDF, Jpeg or Png"
          />
        </CardContent>
      </Card>
      <Button
        loading={isLoading}
        variant={kind === "admin" ? "default" : "secondary"}
        className="mt-6 w-full rounded-[40px]"
        size="lg"
        onClick={downloadReceipt}
      >
        Download Receipt
      </Button>
      <a ref={pdfRef} style={{ display: "none" }} />
    </>
  )
}

export default TransactionReceipt
