import { getKycVerifications } from "@/api/admin/kyc-verification/get-kyc-verifications"
import { kyc_verification_columns } from "@/table-schemas/kyc-verification-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { Icons } from "@/components/icons"
import { AdminPageHeader } from "@/components/utility/PageHeaderContent"

export default function KycVerification() {
  const { kycVericationFilterOptions, setKycVericationFilterOptions } =
    useFilterOptions()
  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader
          title="KYC Verification"
          description="All customer KYC Verification submitted across all organizations on CafeOne"
        />
      </section>
      <DataTable
        kind="admin-kyc-verification"
        columns={kyc_verification_columns}
        filterOptions={kycVericationFilterOptions}
        setFilterOptions={setKycVericationFilterOptions}
        fetchData={getKycVerifications}
        queryKey={["admin", "kyc-verifications"]}
        searchKey="status"
      >
        <Button
          className="ml-3 flex items-center text-sm"
          variant="outline"
          rounded="lg"
        >
          <Icons.download className="mr-3 h-3 w-3" />
          Export All
        </Button>
      </DataTable>
    </AdminDashboardLayout>
  )
}
