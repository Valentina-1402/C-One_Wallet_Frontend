import { Wallet } from "@/types/types"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/Typography"
import { TransferFundsDropdown } from "@/components/dropdown-menus/TransferFundsDropdown"
import { Icons } from "@/components/icons"
import {
  DetailsHeader,
  DetailsLeft,
  DetailsLeftIcon,
  DetailsLeftTexts,
  DetailsRight,
} from "@/components/layouts/DetailsHeader"

type SingleWalletHeaderPropsType = {
  wallet: Wallet
}
const SingleWalletHeader = ({ wallet }: SingleWalletHeaderPropsType) => {
  return (
    <DetailsHeader className="mb-[58px]">
      <DetailsLeft>
        <DetailsLeftIcon className="rounded-full bg-accent-foreground">
          <Icons.buildingColumns className="h-6 w-6 text-primary-alternate" />
        </DetailsLeftIcon>
        <DetailsLeftTexts>
          <Typography variant="h2">{wallet?.accountName}</Typography>
          <Typography className="mt-1 text-sm text-grey-alternate">
            Account Tier {wallet?.customer?.tier}
          </Typography>
        </DetailsLeftTexts>
      </DetailsLeft>
      <DetailsRight className="hidden items-center">
        {wallet?.status !== "blocked" ? (
          <>
            <TransferFundsDropdown data={wallet} />
            <Button className="ml-4 h-11 py-[12.5px]" variant="outline">
              <Icons.freeze className="h-5 w-5 text-grey hover:text-blue" />
            </Button>
          </>
        ) : (
          <Button
            className="text-sm"
            rounded="lg"
            variant="secondary"
            size="lg"
          >
            Unfreeze Wallet
          </Button>
        )}
        <Button className="ml-4 h-11 py-[12.5px]" variant="outline">
          <Icons.trash className="h-5 w-5 text-red hover:text-blue" />
        </Button>
      </DetailsRight>
    </DetailsHeader>
  )
}

export { SingleWalletHeader }
