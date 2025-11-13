import { FilterOption } from "@/types/types"

import "@testing-library/jest-dom"
import {
  addObjectIfNotExists,
  applyFilter,
  handleCheckedChange,
  onSelectInputChange,
} from "../filter_helpers"

describe("addObjectIfNotExists", () => {
  // Tests that addObjectIfNotExists adds a new object to an empty array
  it("should add the new object to the empty array", () => {
    const newObject = {
      id: 1,
      name: "Test",
      field: "Test Field",
      type: "Test Type",
      filterValues: [],
      title: "Test Title",
      isActive: false,
    }
    const valuesToFilter: FilterOption[] = []
    const setValuesToFilter = jest.fn()
    addObjectIfNotExists(newObject, valuesToFilter, setValuesToFilter)
    expect(setValuesToFilter).toHaveBeenCalledTimes(1)
  })
  // Tests that addObjectIfNotExists adds a new object to a non-empty array
  it("should add the new object to the non-empty array", async () => {
    const newObject = {
      id: 1,
      name: "Test",
      field: "Test Field",
      type: "Test Type",
      filterValues: [],
      title: "Test Title",
      isActive: false,
    }
    const valuesToFilter = [
      {
        id: 2,
        name: "Test 2",
        field: "Test Field 2",
        type: "Test Type 2",
        filterValues: [],
        title: "Test Title 2",
        isActive: false,
      },
    ]
    const setValuesToFilter = jest.fn()
    addObjectIfNotExists(newObject, valuesToFilter, setValuesToFilter)
    expect(setValuesToFilter).toHaveBeenCalledTimes(1)
  })

  // Tests that addObjectIfNotExists updates an existing object in the array
  it("should update existing object in the array", () => {
    const newObject = {
      id: 1,
      name: "test",
      field: "test",
      type: "test",
      filterValues: [],
      title: "test",
      isActive: false,
    }
    const valuesToFilter = [
      {
        id: 1,
        name: "test2",
        field: "test2",
        type: "test2",
        filterValues: [],
        title: "test2",
        isActive: false,
      },
    ]
    const setValuesToFilter = jest.fn()
    addObjectIfNotExists(newObject, valuesToFilter, setValuesToFilter)
    expect(setValuesToFilter).toHaveBeenCalledTimes(1)
  })
})

describe("Apply filter", () => {
  // Tests that applyFilter adds filter option to valuesToFilter if filter value is checked
  it("should add filter option to valuesToFilter if filter value is checked", () => {
    const filterOptions: FilterOption[] = [
      {
        id: 1,
        name: "Option 1",
        field: "field1",
        type: "type1",
        filterValues: [
          {
            label: "Value 1",
            value: "value 1",
            checked: true,
          },
        ],
        title: "Title 1",
        isActive: false,
      },
    ]
    const currentFilter: FilterOption = {
      id: 1,
      name: "Option 1",
      field: "field1",
      type: "type1",
      filterValues: [
        {
          label: "Value 1",
          value: "value 1",
          checked: true,
        },
      ],
      title: "Title 1",
      isActive: false,
    }
    const valuesToFilter: FilterOption[] = []
    const setValuesToFilter = jest.fn()
    applyFilter(filterOptions, currentFilter, valuesToFilter, setValuesToFilter)
    expect(setValuesToFilter).toHaveBeenCalledTimes(1)
  })

  // Tests that applyFilter does not add filter option to valuesToFilter if filter value is not checked
  it("should not add filter option to valuesToFilter if filter value is not checked", () => {
    const filterOptions: FilterOption[] = [
      {
        id: 1,
        name: "Option 1",
        field: "field1",
        type: "type1",
        filterValues: [
          {
            label: "Value 1",
            value: "value 1",
            checked: false,
          },
        ],
        title: "Title 1",
        isActive: false,
      },
    ]
    const currentFilter = {
      id: 1,
      name: "Option 1",
      field: "field1",
      type: "type1",
      filterValues: [
        {
          label: "Value 1",
          value: "value 1",
          checked: false,
        },
      ],
      title: "Title 1",
      isActive: false,
    }
    const valuesToFilter: FilterOption[] = []
    const setValuesToFilter = jest.fn()
    applyFilter(filterOptions, currentFilter, valuesToFilter, setValuesToFilter)
    expect(setValuesToFilter).not.toHaveBeenCalled()
  })

  // Tests that applyFilter handles empty filterOptions array
  it("should handle empty filterOptions array", () => {
    const filterOptions: FilterOption[] = []
    const currentFilter = {
      id: 1,
      name: "Option 1",
      field: "field1",
      type: "type1",
      filterValues: [
        {
          label: "Value 1",
          value: "value 1",
          checked: true,
        },
      ],
      title: "Title 1",
      isActive: false,
    }
    const valuesToFilter: FilterOption[] = []
    const setValuesToFilter = jest.fn()
    applyFilter(filterOptions, currentFilter, valuesToFilter, setValuesToFilter)
    expect(setValuesToFilter).not.toHaveBeenCalled()
  })

  // Tests that applyFilter handles currentFilter being null or undefined
  it("should handle currentFilter being null or undefined", () => {
    const filterOptions = [
      {
        id: 1,
        name: "Option 1",
        field: "field1",
        type: "type1",
        filterValues: [
          {
            label: "Value 1",
            value: "value 1",
            checked: true,
          },
        ],
        title: "Title 1",
        isActive: false,
      },
    ]
    const currentFilter: any = null
    const valuesToFilter: FilterOption[] = []
    const setValuesToFilter = jest.fn()
    applyFilter(filterOptions, currentFilter, valuesToFilter, setValuesToFilter)
    expect(setValuesToFilter).not.toHaveBeenCalled()
  })
})

describe("handle checked change", () => {
  // Tests that the checked property of the selected filter value is updated to the provided value
  it("should update checked property of selected filter value", () => {
    const filterOptions = [
      {
        id: 1,
        name: "Option 1",
        field: "field1",
        type: "type1",
        filterValues: [
          {
            value: "value1",
            label: "Value 1",
            checked: false,
          },
          {
            value: "value2",
            label: "Value 2",
            checked: false,
          },
        ],
        title: "Title 1",
        isActive: true,
      },
    ]
    const currentFilter = filterOptions[0]
    const filterValue = currentFilter.filterValues[0]
    const checked = true
    const setFilterOptions = jest.fn()
    handleCheckedChange(
      checked,
      filterOptions,
      setFilterOptions,
      currentFilter,
      filterValue
    )
    expect(filterValue.checked).toBe(checked)
  })

  // Tests that the checked property of all other filter values in the same filter option is updated to the opposite of the provided value
  it("should update checked property of all other filter values in the same filter option", () => {
    const filterOptions = [
      {
        id: 1,
        name: "Option 1",
        field: "field1",
        type: "type1",
        filterValues: [
          {
            value: "value1",
            label: "Value 1",
            checked: false,
          },
          {
            value: "value2",
            label: "Value 2",
            checked: false,
          },
        ],
        title: "Title 1",
        isActive: true,
      },
    ]
    const currentFilter = filterOptions[0]
    const filterValue = currentFilter.filterValues[0]
    const checked = true
    const setFilterOptions = jest.fn()
    handleCheckedChange(
      checked,
      filterOptions,
      setFilterOptions,
      currentFilter,
      filterValue
    )
    expect(currentFilter.filterValues[1].checked).toBe(!checked)
  })

  // Tests that setFilterOptions is called with the updated filter options
  it("should call setFilterOptions with the updated filter option", () => {
    const filterOptions = [
      {
        id: 1,
        name: "Option 1",
        field: "field1",
        type: "type1",
        filterValues: [
          {
            value: "value1",
            label: "Value 1",
            checked: false,
          },
          {
            value: "value2",
            label: "Value 2",
            checked: false,
          },
        ],
        title: "Title 1",
        isActive: true,
      },
    ]
    const currentFilter = filterOptions[0]
    const filterValue = currentFilter.filterValues[0]
    const checked = true
    const setFilterOptions = jest.fn()
    handleCheckedChange(
      checked,
      filterOptions,
      setFilterOptions,
      currentFilter,
      filterValue
    )
    expect(setFilterOptions).toHaveBeenCalledWith(filterOptions)
  })
})

describe("onSelectInputChange", () => {
  // Tests that the label of the selected filter value is updated
  it("should update the label of the selected filter value", () => {
    const selectedOption = { value: "new label", label: "New Label" }
    const filterOptions: FilterOption[] = [
      {
        id: 1,
        name: "Option 1",
        field: "field1",
        type: "type1",
        filterValues: [
          {
            value: "Old Label",
            label: "Old Label",
            checked: false,
          },
        ],
        title: "Title 1",
        isActive: false,
      },
    ]
    const currentFilter = filterOptions[0]
    const setFilterOptions = jest.fn()

    onSelectInputChange(
      selectedOption,
      filterOptions,
      currentFilter,
      setFilterOptions
    )

    expect(filterOptions[0].filterValues[0].label).toBe("new label")
  })

  // Tests that the checked property of the selected filter value is set to true
  it("should set the checked property of the selected filter value to true", () => {
    const selectedOption = { value: "new label", label: "New Label" }
    const filterOptions: FilterOption[] = [
      {
        id: 1,
        name: "Option 1",
        field: "field1",
        type: "type1",
        filterValues: [
          {
            value: "Old Label",
            label: "Old Label",
            checked: false,
          },
        ],
        title: "Title 1",
        isActive: false,
      },
    ]
    const currentFilter = filterOptions[0]
    const setFilterOptions = jest.fn()

    onSelectInputChange(
      selectedOption,
      filterOptions,
      currentFilter,
      setFilterOptions
    )

    expect(filterOptions[0].filterValues[0].checked).toBe(true)
  })

  // Tests that setFilterOptions is called with the updated filter options
  it("should call setFilterOptions with the updated filter options", () => {
    const selectedOption = { value: "new label", label: "New Label" }
    const filterOptions = [
      {
        id: 1,
        name: "Option 1",
        field: "field1",
        type: "type1",
        filterValues: [
          {
            value: "Old Label",
            label: "Old Label",
            checked: false,
          },
        ],
        title: "Title 1",
        isActive: false,
      },
    ]
    const currentFilter = filterOptions[0]
    const setFilterOptions = jest.fn()

    onSelectInputChange(
      selectedOption,
      filterOptions,
      currentFilter,
      setFilterOptions
    )

    expect(setFilterOptions).toHaveBeenCalledWith(filterOptions)
  })
})
