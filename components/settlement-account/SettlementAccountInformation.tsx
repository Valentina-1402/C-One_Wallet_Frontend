import { useEffect } from "react"
import { useSyncWallet } from "@/api/wallet-providers/sync-wallet"

import { OrganizationTypes } from "@/types/types"

import Spinner from "../Spinner"
import { Typography } from "../Typography"
import { Icons } from "../icons"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import DisabledInput from "../utility/DisabledInput"

interface SettlementAccountInformationPropsType {
  organization: OrganizationTypes
}

export const SettlementAccountInformation = ({
  organization,
}: SettlementAccountInformationPropsType) => {
  const { mutate: syncWallet, isLoading } = useSyncWallet()
  useEffect(() => {
    if (!organization?.wallet) {
      return
    }
    if (!organization?.wallet?.walletProviders?.length) {
      syncWallet({
        accountName: organization?.wallet?.accountName,
        accountNumber: organization?.wallet?.internalAccountId,
      })
    }
  }, [organization])
  return (
    <Card>
      {isLoading && <Spinner />}
      <CardHeader>
        <CardTitle className="font-medium text-grey-alternate">
          Account Information
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <Typography className="text-primary-forground text-lg">
            {organization?.wallet?.walletProviders?.length
              ? organization?.wallet?.walletProviders[0].providerAccountName
              : "-"}
          </Typography>
          <Typography className="text-[28px] font-semibold">
            N{organization?.wallet?.balance}
          </Typography>
        </div>

        <div className="mb-3 mt-8 flex items-center justify-between">
          <Typography className="text-base text-primary-foreground">
            Bank Name
          </Typography>
          <DisabledInput
            value="Sterling Bank"
            buttonContent={<Icons.copy className="h-4 w-4 text-grey" />}
          />
        </div>
        <div className="flex items-center justify-between">
          <Typography className="text-base text-primary-foreground">
            Account Number
          </Typography>
          <DisabledInput
            value={organization?.wallet?.walletProviders[0]?.accountNumber}
            buttonContent={<Icons.copy className="h-4 w-4 text-grey" />}
          />
        </div>
      </CardContent>
    </Card>
  )
}
