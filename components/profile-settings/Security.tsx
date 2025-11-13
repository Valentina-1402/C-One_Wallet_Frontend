import { useContext, useState } from "react"
import { useRouter } from "next/router"
import { useDisable2fa } from "@/api/auth/disable-2fa"
import { GeneralContext } from "@/context/GeneralContext"

import { CurrentUser } from "@/types/types"

import { Typography } from "../Typography"
import ChangePassword from "../modals/ChangePassword"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import { Dialog } from "../ui/dialog"
import { Separator } from "../ui/separator"
import { MaskedDots } from "../utility/MaskedDots"

export default function Security() {
  const router = useRouter()
  const { user: currentUser } = useContext(GeneralContext)
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false)
  const { mutate: disable2fa, isLoading: disabling2fa } = useDisable2fa()
  const handleDisable2fa = () => {
    disable2fa()
  }

  return (
    <section>
      <Typography variant="h3" className="mb-6 text-primary">
        Login Information
      </Typography>
      <Card>
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Typography className="mr-16 font-semibold">
                Your password
              </Typography>
              <MaskedDots defaultValue="00000000000000" />
            </div>
            <Button
              onClick={() => setIsChangePasswordOpen(true)}
              variant="secondary"
              rounded="lg"
            >
              Change Password
            </Button>
          </div>
        </CardContent>
      </Card>
      <Separator className="my-10" />
      <div className="flex items-center">
        <Typography variant="h3" className="text-primary">
          Two-factor authentication
        </Typography>
        {!currentUser?.twoFaEnabled && (
          <Badge
            className="ml-4 rounded-2xl bg-stepper px-3 py-[6px] text-sm font-medium text-primary-alternate"
            variant="default"
            noIcon={true}
          >
            Inactive
          </Badge>
        )}
      </div>
      <Typography className="mb-[25px] mt-1 text-grey-alternate">
        Keep your account secure with a two-factor authentication method.
      </Typography>
      <Card>
        <CardContent className="p-8">
          <div className="flex items-center justify-between opacity-40">
            <div>
              <Typography className="mb-1 text-base font-semibold">
                Email Address
              </Typography>
              <Typography className="text-grey-alternate">
                Use your account email address to receive security codes
              </Typography>
            </div>
            <Button disabled variant="secondary" rounded="lg">
              Enable
            </Button>
          </div>
          <Separator className="my-8" />
          <div className="flex items-center justify-between">
            <div>
              <Typography className="mb-1 text-base font-semibold">
                Authentication App
              </Typography>
              <Typography className="text-grey-alternate">
                Use an authenticator app to generate one-time codes
              </Typography>
            </div>
            {currentUser?.twoFaEnabled ? (
              <Button
                loading={disabling2fa}
                onClick={handleDisable2fa}
                variant="default"
                rounded="lg"
              >
                Disable
              </Button>
            ) : (
              <Button
                onClick={() =>
                  router.push(
                    "/setup-2fa?prev=/dashboard/profile-settings/security"
                  )
                }
                variant="secondary"
                rounded="lg"
              >
                Enable
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      <Dialog
        open={isChangePasswordOpen}
        onOpenChange={setIsChangePasswordOpen}
      >
        <ChangePassword
          user={currentUser as CurrentUser}
          close={() => setIsChangePasswordOpen(false)}
        />
      </Dialog>
    </section>
  )
}
