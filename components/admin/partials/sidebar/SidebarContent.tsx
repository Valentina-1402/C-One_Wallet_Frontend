import { Separator } from "@/components/ui/separator"

import SidebarHeader from "./SidebarHeader"
import SidebarItem from "./SidebarItem"
import SidebarSearch from "./SidebarSearch"
import { categorizedNavBarItem, showItemCategory } from "./sidebarhelpers"

const SidebarContent = () => {
  return (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white shadow-sidebar">
      <SidebarHeader />
      <Separator className="bg-stepper" />
      <SidebarSearch />
      <Separator className="bg-stepper" />
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li className="">
            {categorizedNavBarItem?.map((item) => (
              <ul
                key={item.name}
                role="list"
                className="-mx-2 border-b-[1.75px] border-stepper px-6 py-[15px] first:pt-0 last:border-0"
              >
                {showItemCategory(item.name) && (
                  <li className="mb-[18px] px-2 text-[13px] font-medium text-grey-alternate">
                    {item.name}
                  </li>
                )}
                {item.items.map((val) => (
                  <SidebarItem item={val} key={val.name} />
                ))}
              </ul>
            ))}
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default SidebarContent
