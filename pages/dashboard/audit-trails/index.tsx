import React from "react"
import { getAuditTrails } from "@/api/audit-trails/get-audit-trails"
import { audit_columns } from "@/table-schemas/audit-trails-schema"

import useCheckOrgVerification from "@/hooks/useCheckOrgVerification"
import { useFilterOptions } from "@/hooks/useFilterOptions"
import DataTable from "@/components/ui/data-table/DataTable"
import { Typography } from "@/components/Typography"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import { PageHeader } from "@/components/utility/PageHeaderContent"

const getExportFields = (kind: string) => {
  switch (kind) {
    case "audit":
      return [
        {
          key: "timestamp",
          label: "Date & Time",
        },
        {
          key: "user",
          label: "Member",
          formatter: (_: any, row: any) =>
            `${row.user?.firstName || ""} ${row.user?.lastName || ""}`.trim(),
        },
        {
          key: "action",
          label: "Action/Event",
        },
      ]
    default:
      return undefined
  }
}

export default function AuditTrail() {
  const { auditTrailsFilterOptions, setAuditTrailsFilterOptions } =
    useFilterOptions()
  useCheckOrgVerification()
  return (
    <DashboardLayout header={<PageHeader title="Audit Trails / Logs" />}>
      <section className="mb-10">
        <Typography variant="h2" className="mb-3 text-primary-foreground">
          API Logs
        </Typography>
        <Typography className="text-base text-primary-alternate">
          Detailed breakdown of all API calls and requests that have happened
          against this organization
        </Typography>
      </section>

      <DataTable
        kind="audit"
        columns={audit_columns}
        filterOptions={auditTrailsFilterOptions}
        setFilterOptions={setAuditTrailsFilterOptions}
        fetchData={getAuditTrails}
        queryKey={["auditTrails"]}
        searchKey="action"
        showExportBtn
        getExportFields={getExportFields}
      ></DataTable>
    </DashboardLayout>
  )
}
