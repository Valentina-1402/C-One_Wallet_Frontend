import { useState } from "react"
import { useGetOrganizationQuery } from "@/api/organization/get-organization"
import { renderOrganizationStatus } from "@/table-schemas/organization_schema"

import {
  OrganizationTypes,
  OrganizationWallet,
  VerificationStatus,
} from "@/types/types"
import { getOrgId } from "@/lib/get-token"
import { Dialog } from "@/components/ui/dialog"
import NubanSettlementAccountTransferFundsForm from "@/components/Forms/NubanSettlementAccountTransferFundsForm"
import SettlementAccountTransferFundsForm from "@/components/Forms/SettlementAccountTransferFundsForm"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import {
  DetailsHeader,
  DetailsLeft,
  DetailsLeftIcon,
  DetailsLeftTexts,
  DetailsRight,
} from "@/components/layouts/DetailsHeader"
import TransferFunds from "@/components/modals/TransferFunds"
import { SettlementAccountInformation } from "@/components/settlement-account/SettlementAccountInformation"
import { PageHeader } from "@/components/utility/PageHeaderContent"

export default function SettlementAccount() {
  const [isOpen, setIsOpen] = useState(false)
  const orgId = getOrgId()
  const { data: organization, isLoading } = useGetOrganizationQuery(
    orgId as string
  )
  return (
    <DashboardLayout
      header={<PageHeader title="Organization Settlement Account" />}
    >
      {isLoading ? <Spinner /> : null}
      <DetailsHeader className="mb-[58px]">
        <DetailsLeft>
          <DetailsLeftIcon className="rounded-full bg-accent-foreground">
            <Icons.buildingColumns className="h-6 w-6 text-primary-alternate" />
          </DetailsLeftIcon>
          <DetailsLeftTexts>
            <Typography variant="h2">{organization?.name}</Typography>
            <Typography className="mt-1 text-sm text-grey-alternate">
              {renderOrganizationStatus(
                organization?.verificationStatus as VerificationStatus
              )}
            </Typography>
          </DetailsLeftTexts>
        </DetailsLeft>
      </DetailsHeader>
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SettlementAccountInformation
          organization={organization as OrganizationTypes}
        />
      </section>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <TransferFunds
          internalTransferForm={
            <SettlementAccountTransferFundsForm
              wallet={organization?.wallet as OrganizationWallet}
              close={() => setIsOpen(false)}
            />
          }
          externalTransferForm={
            <NubanSettlementAccountTransferFundsForm
              wallet={organization?.wallet as OrganizationWallet}
              close={() => setIsOpen(false)}
            />
          }
          close={() => setIsOpen(false)}
        />
      </Dialog>
    </DashboardLayout>
  )
}
