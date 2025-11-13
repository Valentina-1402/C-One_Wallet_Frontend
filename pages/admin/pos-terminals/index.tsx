import { useGetPosTerminals } from "@/api/admin/pos-terminal/get-pos-terminals"
import { pos_terminal_columns } from "@/table-schemas/pos-terminal-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import Spinner from "@/components/Spinner"
import { Icons } from "@/components/icons"
import PosTerminalsLayout from "@/components/layouts/PosTerminalsLayout"
import Filter from "@/components/utility/Filter"

export default function PosTerminals() {
  const { organizationFilterOptions, setOrganizationFilterOptions } =
    useFilterOptions()
  const { data: posTermnals, isLoading } = useGetPosTerminals()
  return (
    <PosTerminalsLayout>
      {/* <section className="my-12">
        <Filter
          setFilterOptions={setOrganizationFilterOptions}
          filterOptions={organizationFilterOptions}
          kind="pos terminals"
        >
          <Button
            className="ml-3 flex items-center text-sm"
            variant="outline"
            rounded="lg"
          >
            <Icons.download className="mr-3 h-3 w-3" />
            Export All
          </Button>
        </Filter>
      </section>
      {isLoading ? (
        <Spinner />
      ) : (
        <DataTable
          kind="admin-pos-terminals"
          data={posTermnals}
          columns={pos_terminal_columns}
        />
      )} */}
    </PosTerminalsLayout>
  )
}
