import "@testing-library/jest-dom"
import { render, waitFor, screen, fireEvent, act } from "@testing-library/react"
import MockComponentWrapper from "../components/layouts/MockComponentWrapper"
import Filter from "../components/utility/Filter"
import { GeneralContext } from "../context/GeneralContext"

const mockFilterOptions = [
  {
    id: 1,
    name: "KYC status",
    field: "kycStatus",
    type: "check",
    filterValues: [
      { value: "verified", label: "Verified", checked: false },
      { value: "unverified", label: "Unverified", checked: false },
    ],
    title: "Select KYC Status",
    isActive: false,
  },
  {
    id: 2,
    name: "Accounts",
    field: "account",
    type: "select",
    filterValues: [{ value: "", label: "", checked: false, inputValue: "" }],
    title: "Associated Accounts",
    isActive: false,
  },
]
class ResizeObserver {
  observe() {}
  disconnect() {}
}
const openFilter =  async() => {
  const filterButton = screen.getByRole('button', { name: /filter/i });
  fireEvent.click(filterButton);

  await waitForPosition();
}

const clickOption = (option) => {
  const optionButton = screen.getByText(option);
  fireEvent.click(optionButton);
}
const waitForPosition = () => act(async () => {}); // flush the microtask queue before the test finishes
const MockFilter = () =>  <MockComponentWrapper comp={<Filter setFilterOptions={() => {}} filterOptions={mockFilterOptions} />} />
describe("Filter", () => {
  window.ResizeObserver = ResizeObserver;
  it("should open the popover when the filter button is clicked", async () => {
    render(<MockFilter />)
    const filterButton = screen.getByRole('button', { name: /filter/i });
    fireEvent.click(filterButton);
    
    await waitForPosition();

    const popoverContent = screen.getByRole('dialog');
    expect(popoverContent).toBeInTheDocument();
  })
  
  // Tests that the filter sidebar is displayed when the popover is opened
  it('should display the filter sidebar when the popover is opened', async () => {
    render(<MockFilter />);
    const filterButton = screen.getByRole('button', { name: /filter/i });
    fireEvent.click(filterButton);

    await waitForPosition()

    const filterSidebar = screen.getByText(/filter by/i);
    expect(filterSidebar).toBeInTheDocument();
  });

  // Tests that the filter content is displayed when a filter option is selected
  it('should display the filter content when a filter option is selected', async () => {
    render(<MockFilter />);
    await openFilter()

    clickOption("KYC status")

    const filterContent = screen.queryAllByText(/verified/i);
    expect(filterContent.length).toBe(2);
  });

  // Tests that filter badges are displayed when filters are applied
  it('should display filter badges when filters are applied', async () => {
    const valuesToFilter = [
      {
        id: 1,
        name: "KYC status",
        field: "kycStatus",
        type: "check",
        filterValues: [
          { value: "verified", label: "Verified", checked: true },
          { value: "unverified", label: "Unverified", checked: false },
        ],
        title: "Select KYC Status",
        isActive: true,
      },
    ];
    render(<GeneralContext.Provider value={{ valuesToFilter, setValuesToFilter: () => {} }}><MockFilter /></GeneralContext.Provider>);
    
    expect(screen.queryByText(/no filter applied/i)).not.toBeInTheDocument();
    expect(screen.getByText("Remove")).toBeInTheDocument()
  });

  // Tests that the component handles no filter options provided
  it('should handle no filter options provided', async () => {
    render(<GeneralContext.Provider value={{ valuesToFilter: [], setValuesToFilter: () => {} }}><MockFilter /></GeneralContext.Provider>);
    await openFilter();
    
    const noFilterMessage = screen.getByText(/no filter applied/i);
    expect(noFilterMessage).toBeInTheDocument();
  });
})