import { useContext, useState } from "react"
import { useGenerateApiKeys } from "@/api/organization/generate-api-keys"
import { useGetApiKeys } from "@/api/organization/get-api-keys"
import { OrganizationContext } from "@/context/OrganizationContext"
import { DialogTrigger } from "@radix-ui/react-dialog"

import { Button } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import IntegrationCard from "@/components/cards/IntegrationCard"
import { Icons } from "@/components/icons"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import { RequestApiKeys } from "@/components/modals/RequestApiKeys"
import DisabledInput from "@/components/utility/DisabledInput"
import { PageHeader } from "@/components/utility/PageHeaderContent"

export default function Integrations() {
  const [isOpen, setIsOpen] = useState(false)
  const { currentOrganization: organization } = useContext(OrganizationContext)
  const { data, isLoading } = useGetApiKeys(organization?.id as string)
  const { mutate: generateKeys, isLoading: generatingKeys } =
    useGenerateApiKeys(organization?.id as string)

  const handleGenerateKeys = (type: "test" | "live") => {
    generateKeys({
      organizationId: organization?.id as string,
      type,
    })
  }
  const ButtonContent = () => (
    <div className="flex items-center">
      <Icons.copy className="mr-[10px] h-4 w-4 text-grey" />
      <Typography className="text-base font-semibold">Copy ID</Typography>
    </div>
  )

  interface HeaderRightContentProps {
    type: "test" | "live"
  }
  const HeaderRightContent = ({ type }: HeaderRightContentProps) => (
    <div className="flex items-center">
      <Icons.refresh className="mr-2 h-4 w-4 text-red-foreground" />
      <Typography
        onClick={() => handleGenerateKeys(type)}
        className="cursor-pointer text-sm font-semibold text-red"
      >
        Reset All Keys
      </Typography>
    </div>
  )
  return (
    <DashboardLayout header={<PageHeader title="Integrations" />}>
      <section className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="mr-6 rounded-[8px] bg-secondary-lighter p-6">
            <Icons.rocketlaunch className="h-6 w-6 text-red" />
          </div>
          <div className="flex flex-col">
            <Typography variant="h2">{organization?.name}</Typography>
            <Typography className="mt-1 text-sm text-grey-alternate">
              Native
            </Typography>
          </div>
        </div>
        {/* should be flex, not hidden */}
        <div className="hidden">
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="mr-3 text-sm" variant="outline">
                Edit App
              </Button>
            </DialogTrigger>
            <RequestApiKeys close={() => setIsOpen(false)} isEdit />
          </Dialog>
          <Button variant="outline">
            <Icons.trash className="h-4 w-4 text-grey hover:text-red" />
          </Button>
        </div>
      </section>
      <section className="mt-16 grid grid-cols-2 gap-4">
        <IntegrationCard title="App ID">
          <DisabledInput
            className="mt-4"
            value={organization?.id as string}
            buttonContent={<ButtonContent />}
          />
        </IntegrationCard>
        <IntegrationCard title="Total API Calls">
          <Typography className="mt-4 font-medium" variant={"h2"}>
            {data?.apiCalls}
          </Typography>
        </IntegrationCard>
        <IntegrationCard
          headerRightContent={<HeaderRightContent type="live" />}
          title="Live Keys"
        >
          <div className="mt-6">
            <Typography className="mb-6 text-grey-alternate">
              Public Key
            </Typography>
            <DisabledInput
              isSecret
              value={data?.liveKeys.publicKey as string}
              buttonContent={<Icons.copy className="h-4 w-4 text-grey" />}
            />
          </div>
          <div className="mt-10 pb-4">
            <Typography className="mb-6 text-grey-alternate">
              Secret Key
            </Typography>
            <DisabledInput
              isSecret
              value={data?.liveKeys.privateKey as string}
              buttonContent={<Icons.copy className="h-4 w-4 text-grey" />}
            />
          </div>
        </IntegrationCard>
        <IntegrationCard
          headerRightContent={<HeaderRightContent type="test" />}
          title="Test Keys"
        >
          <div className="mt-6">
            <Typography className="mb-6 text-grey-alternate">
              Public Key
            </Typography>
            <DisabledInput
              isSecret
              value={data?.testKeys?.publicKey as string}
              buttonContent={<Icons.copy className="h-4 w-4 text-grey" />}
            />
          </div>
          <div className="mt-10 pb-4">
            <Typography className="mb-6 text-grey-alternate">
              Secret Key
            </Typography>
            <DisabledInput
              isSecret
              value={data?.testKeys?.privateKey as string}
              buttonContent={<Icons.copy className="h-4 w-4 text-grey" />}
            />
          </div>
        </IntegrationCard>
      </section>
      {isLoading || generatingKeys ? <Spinner /> : null}
    </DashboardLayout>
  )
}
