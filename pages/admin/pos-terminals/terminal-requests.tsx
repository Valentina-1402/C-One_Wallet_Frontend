import { useGetTerminalRequests } from "@/api/admin/pos-terminal/get-terminal-requests"
import { terminal_request_columns } from "@/table-schemas/terminal-request-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import Spinner from "@/components/Spinner"
import { Icons } from "@/components/icons"
import PosTerminalsLayout from "@/components/layouts/PosTerminalsLayout"
import Filter from "@/components/utility/Filter"

export default function TerminalRequests() {
  const { organizationFilterOptions, setOrganizationFilterOptions } =
    useFilterOptions()
  const { data: terminalRequests, isLoading } = useGetTerminalRequests()
  return (
    <PosTerminalsLayout length={terminalRequests?.length}>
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
          kind="admin-terminal-requests"
          data={terminalRequests}
          columns={terminal_request_columns}
        />
      )} */}
    </PosTerminalsLayout>
  )
}
