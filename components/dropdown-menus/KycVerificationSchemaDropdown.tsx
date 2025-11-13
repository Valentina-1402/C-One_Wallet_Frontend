import { useRouter } from "next/router"

import { GetKycVerification } from "@/types/types"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

interface KycVerificationSchemaDropdownPropsType {
  kycVerfication: GetKycVerification
}

export default function KycVerificationSchemaDropdown({
  kycVerfication,
}: KycVerificationSchemaDropdownPropsType) {
  const router = useRouter()
  return (
    <>
      <SchemaDropdownMenu modal={false}>
        <DropdownMenuItem
          onClick={() =>
            router.push(`/admin/kyc-verification/${kycVerfication.id}`)
          }
        >
          Review KYC details
        </DropdownMenuItem>
      </SchemaDropdownMenu>
    </>
  )
}
