import { SetStateAction } from "react"
import { NextRouter } from "next/router"
import { ColumnFiltersState } from "@tanstack/react-table"
import { SingleValue } from "react-select"

import { FilterOption, FilterValue } from "@/types/types"

export const addObjectIfNotExists = (
  router: NextRouter,
  pageIndex: number,
  pageSize: number,
  columnFilters: ColumnFiltersState,
  newObject: FilterOption,
  valuesToFilter: FilterOption[]
) => {
  // Check if an object with the same "id" already exists in the array
  const existingObjectIndex = valuesToFilter.findIndex(
    (item: FilterOption) => item.id === newObject.id
  )
  // If the object doesn't exist, add it to the state array
  if (existingObjectIndex === -1) {
    router.push({
      pathname: router.pathname,
      query: {
        ...router.query,
        page: pageIndex,
        limit: pageSize,
        search: JSON.stringify(columnFilters),
        filters: JSON.stringify([...valuesToFilter, newObject]),
      },
    })
  } else {
    const newData = [...valuesToFilter]
    newData[existingObjectIndex] = newObject
    router.push({
      pathname: router.pathname,
      query: {
        ...router.query,
        page: pageIndex,
        limit: pageSize,
        search: JSON.stringify(columnFilters),
        filters: JSON.stringify(newData),
      },
    })
  }
}

export const applyFilter = (
  router: NextRouter,
  pageIndex: number,
  pageSize: number,
  columnFilters: ColumnFiltersState,
  filterOptions: FilterOption[],
  currentFilter: FilterOption,
  valuesToFilter: FilterOption[]
) => {
  console.log("here: ")
  let tempOptions = [...filterOptions]
  tempOptions?.map((option) => {
    console.log("optionid: ", option.id)
    console.log("currentFilterId: ", currentFilter.id)
    if (option.id === currentFilter?.id) {
      console.log("in here?")
      option.filterValues.forEach((value) => {
        console.log("calue: ", value.checked)
        if (value.checked) {
          addObjectIfNotExists(
            router,
            pageIndex,
            pageSize,
            columnFilters,
            option,
            valuesToFilter
          )
        }
      })
    }
  })
}

export const handleCheckedChange = (
  checked: boolean,
  filterOptions: FilterOption[],
  setFilterOptions: React.Dispatch<SetStateAction<FilterOption[]>>,
  currentFilter: FilterOption,
  filterValue: FilterValue
) => {
  let tempOptions = [...filterOptions]
  tempOptions?.map((option) => {
    if (option.id === currentFilter?.id) {
      option.filterValues.forEach((value) => {
        if (value.value === filterValue?.value) {
          value.checked = checked
        } else {
          value.checked = !checked
        }
      })
    }
  })
  setFilterOptions(tempOptions)
}

export const onSelectInputChange = (
  selectedOption: SingleValue<{ value: string; label: string }>,
  filterOptions: FilterOption[],
  currentFilter: FilterOption,
  setFilterOptions: React.Dispatch<SetStateAction<FilterOption[]>>
) => {
  let tempOptions = [...filterOptions]
  tempOptions?.map((option) => {
    if (option.id === currentFilter?.id) {
      option.filterValues[0].value = selectedOption?.value as string
      option.filterValues[0].label = selectedOption?.value as string
      option.filterValues[0].checked = true
    }
  })
  setFilterOptions(tempOptions)
}
