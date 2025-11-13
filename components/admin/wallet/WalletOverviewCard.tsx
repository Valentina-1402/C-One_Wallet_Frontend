import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Typography } from "@/components/Typography"

const WalletOverviewCard = () => {
  return (
    <Card>
      <CardContent className="px-0 py-9">
        <div className="px-6">
          <Typography className="text-sm">
            Available Balance Accross all Wallets
          </Typography>
          <Typography variant="h2" className="font-medium tracking-[-0.25px]">
            N78,000,898.000
          </Typography>
        </div>
        <Separator className="my-6 bg-input" />
        <div className="grid grid-cols-2 px-6">
          <div>
            <Typography className="text-sm">Total Wallets Created</Typography>
            <Typography variant="h2" className="font-medium tracking-[-0.25px]">
              100
            </Typography>
          </div>
          <div>
            <Typography className="text-sm">Total Acccounts Created</Typography>
            <Typography variant="h2" className="font-medium tracking-[-0.25px]">
              450
            </Typography>
          </div>
        </div>
        <Separator className="my-6 bg-input" />
        <div className="grid grid-cols-2 px-6">
          <div>
            <Typography className="text-sm">No. of Debit Cards</Typography>
            <Typography variant="h2" className="font-medium tracking-[-0.25px]">
              100
            </Typography>
          </div>
          <div>
            <Typography className="text-sm">No. of POS</Typography>
            <Typography variant="h2" className="font-medium tracking-[-0.25px]">
              100
            </Typography>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export { WalletOverviewCard }
