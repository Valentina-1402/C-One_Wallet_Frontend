import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"

import UpdateOrganizationCharges from "../modals/UpdateOrganizationCharges"

const WalletChargesAction = () => {
  const [isUpdateOrganizationChargesOpen, setIsUpdateOrganizationChargesOpen] =
    useState(false)
  return (
    <>
      <Button
        onClick={() => setIsUpdateOrganizationChargesOpen(true)}
        variant="secondary"
        rounded="lg"
      >
        Manage
      </Button>
      <Dialog
        open={isUpdateOrganizationChargesOpen}
        onOpenChange={setIsUpdateOrganizationChargesOpen}
      >
        <UpdateOrganizationCharges
          close={() => setIsUpdateOrganizationChargesOpen(false)}
        />
      </Dialog>
    </>
  )
}

export { WalletChargesAction }
