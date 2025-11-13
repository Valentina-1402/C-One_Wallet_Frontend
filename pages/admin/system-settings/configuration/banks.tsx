import { useState } from "react"
import { useGetBanksQuery } from "@/api/bank/get-banks"

import { Button } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { BanksCard } from "@/components/admin/system-settings/BanksCard"
import { Icons } from "@/components/icons"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"
import { Banks } from "@/types/types"
import AddBank from "@/components/admin/modals/AddBank"

export default function Banks() {
  const { data: banks, isLoading } = useGetBanksQuery()
  const [isAddBankOpen, setIsAddBankOpen] = useState(false)

  return (
    <AdminDashboardLayout>
      <section className="my-11">
        <PageHeaderWithLink
          href="/admin/system-settings/configuration"
          title="Back to system settings"
        />
      </section>
      <section className="mb-16 space-y-10">
        <div className="flex items-center justify-between">
          <Typography variant="h3">All Banks</Typography>
          <Button
            className="flex items-center text-sm"
            variant="secondary"
            rounded="lg"
            onClick={() => setIsAddBankOpen(true)}
          >
            <Icons.plus className="mr-3 h-3 w-3" />
            Add Bank
          </Button>
        </div>
        {isLoading ? <Spinner /> : <BanksCard banks={banks as Banks[]} />}
      </section>
      <Dialog open={isAddBankOpen} onOpenChange={setIsAddBankOpen}>
        <AddBank close={() => setIsAddBankOpen(false)} />
      </Dialog>
    </AdminDashboardLayout>
  )
}
