import "@testing-library/jest-dom"
import { render, waitFor, screen, fireEvent, act } from "@testing-library/react"
import { FilterContent } from "../components/Filter/FilterContent"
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


describe("Filter Content", () => {
  // Tests that the component renders without throwing any errors
  it('should render without errors', () => {
    render(<FilterContent currentFilter={{}} filterOptions={[]} setFilterOptions={() => {}} setCurrentFilter={() => {}} />)
  });

  // Tests that the name of the current filter is displayed on the component
  it('should display the name of the current filter', () => {
    const currentFilter = { id: 1, name: 'Test Filter', type: 'check', filterValues: [], title: '', isActive: false }
    const { getByText } = render(<FilterContent currentFilter={currentFilter} filterOptions={[]} setFilterOptions={() => {}} setCurrentFilter={() => {}} />)
    expect(getByText('Test Filter')).toBeInTheDocument()
  });

  // Tests that the component applies the filter when the 'Apply Filters' button is clicked and add new object to array if it does not already exist
  it('should apply the filter when the button is clicked and add new object to array if it does not already exist', () => {
    const currentFilter = { id: 1, name: 'Test Filter', type: 'check', filterValues: [{ value: 'test', label: 'Test', checked: true }], title: '', isActive: false }
    const setFilterOptions = jest.fn()
    const setValuesToFilter = jest.fn()
    const { getByText } = render(<GeneralContext.Provider value={{ setValuesToFilter, valuesToFilter: [] }}><FilterContent currentFilter={currentFilter} filterOptions={[currentFilter]} setFilterOptions={setFilterOptions} setCurrentFilter={() => {}} /></GeneralContext.Provider>)
    fireEvent.click(getByText('Apply Filters'))
    expect(setValuesToFilter).toHaveBeenCalled()
  });

  // Tests that the component applies the filter when the 'Apply Filters' button is clicked and modify object in array if it already exist
  it('should apply the filter when the button is clicked and add modify object in array if it already exist', () => {
    const currentFilter = {
      id: 1,
      name: "KYC status",
      field: "kycStatus",
      type: "check",
      filterValues: [
        { value: "verified", label: "Verified", checked: true },
        { value: "unverified", label: "Unverified", checked: false },
      ],
      title: "Select KYC Status",
      isActive: false,
    }
    const setFilterOptions = jest.fn()
    const setValuesToFilter = jest.fn()
    const { getByText } = render(<GeneralContext.Provider value={{ setValuesToFilter, valuesToFilter: [{
      id: 1,
      name: "KYC status",
      field: "kycStatus",
      type: "check",
      filterValues: [
        { value: "verified", label: "Verified", checked: false },
        { value: "unverified", label: "Unverified", checked: false },
      ],
      title: "Select KYC Status",
      isActive: true,
    },] }}><FilterContent currentFilter={currentFilter} filterOptions={[currentFilter]} setFilterOptions={setFilterOptions} setCurrentFilter={() => {}} /></GeneralContext.Provider>)
    fireEvent.click(getByText('Apply Filters'))
    expect(setValuesToFilter).toHaveBeenCalled()
  });
})