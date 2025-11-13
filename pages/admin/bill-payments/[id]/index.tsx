import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function BillPayment() {
  return (
    <AdminDashboardLayout>
      <section className="my-11">
        <PageHeaderWithLink
          href={`/admin/bill-payments`}
          title="Back to all bill payments"
        />
      </section>
    </AdminDashboardLayout>
  )
}
