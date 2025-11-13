import { useRouter } from "next/router"
import { useBlockWalletMutation } from "@/api/wallet/block-wallet"

import { Button } from "@/components/ui/button"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

export default function FreezeWallet() {
  const { mutate: blockWallet, isLoading } = useBlockWalletMutation()
  const router = useRouter()
  const { wallet } = router.query
  const handleBlockWallet = () => {
    blockWallet({ accountNumber: wallet as string })
  }
  return (
    <section className="flex h-screen justify-center bg-page-background">
      <div className="flex max-w-[485px] flex-col justify-center">
        <div className="mb-[45px] flex items-center justify-center">
          <Icons.freeze className="h-16 w-14 text-blue" />
        </div>
        <Typography className="mb-[16px] text-center" variant="h2">
          Debit Freeze Wallet Account
        </Typography>
        <Typography className="text-center leading-[26px]" variant="muted">
          You are about to freeze your wallet account, you won’t be able to
          perform transactions while account is frozen until you unfreeze.
        </Typography>
        <div className="mt-10 flex flex-col px-10">
          <Button
            loading={isLoading}
            onClick={handleBlockWallet}
            variant="primary"
            size="lg"
          >
            Freeze Account
          </Button>
          <Button
            onClick={() => router.back()}
            className="mt-3"
            variant="ghost"
            size="lg"
          >
            Cancel
          </Button>
        </div>
      </div>
    </section>
  )
}
