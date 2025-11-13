import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { Icons } from "@/components/icons"
import {
  DetailsHeader,
  DetailsLeft,
  DetailsLeftIcon,
  DetailsLeftTexts,
} from "@/components/layouts/DetailsHeader"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function AdminProfile() {
  return (
    <AdminDashboardLayout>
      <section className="my-11">
        <PageHeaderWithLink
          href="/admin/system-settings/organization"
          title="Back to system settings"
        />
      </section>
      <DetailsHeader className="mt-12">
        <DetailsLeft className="gap-x-4">
          <DetailsLeftIcon className="m-0 rounded-full p-4">
            <Icons.wallets className="h-5 w-5 text-red" />
          </DetailsLeftIcon>
          <DetailsLeftTexts>
            <Typography variant="h3">Oluwafemi Fashikun</Typography>
          </DetailsLeftTexts>
          <div className="rounded-lg border border-grey-alternate bg-primary-white p-2 text-[13px] font-medium leading-5">
            Super Admin
          </div>
        </DetailsLeft>
      </DetailsHeader>
      <Separator className="my-6 bg-input" />
      <Card className="rounded-xl border border-input p-8 shadow-card-lighter">
        <CardContent className="flex items-center justify-between p-0">
          <div className="flex items-center gap-x-20">
            <Typography className="font-semibold">Email Address</Typography>
            <Typography>fashikunfemi10@gmail.com</Typography>
          </div>
          <Button rounded="lg" variant="secondary">
            Change Email
          </Button>
        </CardContent>
      </Card>
    </AdminDashboardLayout>
  )
}
