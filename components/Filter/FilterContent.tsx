import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { useRouter } from "next/router"
import { SelectIcon } from "@radix-ui/react-select"
import { format, isValid } from "date-fns"
import { SingleValue } from "react-select"

import { FilterOperator, FilterOption, FilterValue } from "@/types/types"
import { cn } from "@/lib/utils"
import usePagination from "@/hooks/usePagination"

import { Typography } from "../Typography"
import { Icons } from "../icons"
import { SelectInput } from "../ui/ReactSelect"
import { Button } from "../ui/button"
import { Calendar } from "../ui/calendar"
import { Checkbox } from "../ui/checkbox"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import {
  applyFilter,
  handleCheckedChange,
  onSelectInputChange,
} from "./filter_helpers"

interface FilterContentPropTypes {
  currentFilter: FilterOption
  filterOptions: FilterOption[]
  setFilterOptions: Dispatch<SetStateAction<FilterOption[]>>
  setCurrentFilter: Dispatch<SetStateAction<FilterOption | undefined>>
}
const FilterContent = ({
  currentFilter,
  filterOptions,
  setFilterOptions,
  setCurrentFilter,
}: FilterContentPropTypes) => {
  const router = useRouter()
  const { pageIndex, pageSize, columnFilters, filters } = usePagination()

  const renderInput = {
    check: (filterValue: FilterValue) => (
      <CheckboxFilter
        currentFilter={currentFilter}
        key={filterValue?.value}
        filterValue={filterValue}
        filterOptions={filterOptions}
        setCurrentFilter={setCurrentFilter}
        setFilterOptions={setFilterOptions}
      />
    ),
    select: (filterValue: FilterValue) => (
      <SelectInputFilter
        currentFilter={currentFilter}
        key={filterValue?.value}
        filterValue={filterValue}
        filterOptions={filterOptions}
        setCurrentFilter={setCurrentFilter}
        setFilterOptions={setFilterOptions}
      />
    ),
    date: (filterValue: FilterValue) => (
      <DateFilter
        key={filterValue?.value}
        filterOptions={filterOptions}
        currentFilter={currentFilter}
        filterValue={filterValue}
        setFilterOptions={setFilterOptions}
      />
    ),
    amount: (filterValue: FilterValue) => (
      <AmountFilter
        key={filterValue?.value}
        filterOptions={filterOptions}
        currentFilter={currentFilter}
        filterValue={filterValue}
        setFilterOptions={setFilterOptions}
      />
    ),
  }

  return (
    <div
      className="flex h-full flex-col justify-between
    "
    >
      <div>
        {currentFilter?.title ? (
          <Typography className="mb-6 text-sm font-semibold">
            {currentFilter?.title}
          </Typography>
        ) : null}
        {currentFilter?.filterValues?.map((filterValue) =>
          renderInput[currentFilter.type as "check"](filterValue)
        )}
      </div>
      <div className="flex justify-end">
        <Button
          onClick={() =>
            applyFilter(
              router,
              pageIndex,
              pageSize,
              columnFilters,
              filterOptions,
              currentFilter,
              filters
            )
          }
          className="text-sm"
          variant="secondary"
        >
          Apply Filters
        </Button>
      </div>
    </div>
  )
}

FilterContent.displayName = "FilterContent"

interface CheckboxFilter {
  currentFilter: FilterOption
  filterValue: FilterValue
  filterOptions: FilterOption[]
  setFilterOptions: Dispatch<SetStateAction<FilterOption[]>>
  setCurrentFilter: Dispatch<SetStateAction<FilterOption | undefined>>
}
const CheckboxFilter = ({
  currentFilter,
  filterValue,
  filterOptions,
  setFilterOptions,
  setCurrentFilter,
}: CheckboxFilter) => {
  return (
    <div className="mb-4 flex items-center space-x-2">
      <Checkbox
        name={filterValue.value}
        checked={filterValue?.checked}
        onCheckedChange={(checked: boolean) =>
          handleCheckedChange(
            checked,
            filterOptions,
            setFilterOptions,
            currentFilter,
            filterValue
          )
        }
        value={filterValue.value}
        aria-labelledby="checkbox-label"
      />
      <label
        id="checkbox-label"
        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        {filterValue.label}
      </label>
    </div>
  )
}

const SelectInputFilter = ({
  currentFilter,
  filterOptions,
  setFilterOptions,
}: CheckboxFilter) => {
  const onChange = (val: SingleValue<{ value: string; label: string }>) => {
    let tempOptions = [...filterOptions]
    tempOptions?.map((option) => {
      if (option.id === currentFilter?.id) {
        option.filterValues[0].label = val?.value as string
        option.filterValues[0].checked = true
      }
    })
    setFilterOptions(tempOptions)
  }
  return (
    <SelectInput
      className="rounded-lg"
      placeholder="Select specific account"
      onChange={(selectedOption) =>
        onSelectInputChange(
          selectedOption,
          filterOptions,
          currentFilter,
          setFilterOptions
        )
      }
      options={[
        { value: "0291929192", label: "0291929192" },
        { value: "12312124112", label: "12312124112" },
      ]}
    />
  )
}
type DateFilterProps = {
  currentFilter: FilterOption
  filterOptions: FilterOption[]
  filterValue: FilterValue
  setFilterOptions: Dispatch<SetStateAction<FilterOption[]>>
}
const DateFilter = ({
  currentFilter,
  filterOptions,
  filterValue,
  setFilterOptions,
}: DateFilterProps) => {
  const { filters } = usePagination()
  const daysToFilter = [
    {
      label: "Last 30 days",
      value: "last_30_days",
    },
    {
      label: "Last 90 days",
      value: "last_90_days",
    },
    {
      label: "Last 365 days",
      value: "last_365_days",
    },
  ]
  const [fromDate, setFromDate] = useState<Date>()
  const [toDate, setToDate] = useState<Date>()
  const onValueChange = (val: string) => {
    let tempOptions = [...filterOptions]
    tempOptions?.map((option) => {
      if (option.id === currentFilter?.id) {
        option.filterValues[0].value = val
        option.filterValues[0].label = val
        option.filterValues[0].checked = true
      }
    })
    setFilterOptions(tempOptions)
  }

  const getDefaultValue = () => {
    if (filterValue?.value !== "") {
      if (!filterValue?.value.match(/last_(\d+)_days/)) {
        return undefined
      }
      return filterValue?.value
    }
    if (filters.find((filter) => filter.field === "createdAt")) {
      return filters
        .find((filter) => filter.field === "createdAt")
        ?.filterValues.find((val) => val.checked)?.value
    }
    return undefined
  }

  const getFromDate = () => {
    if (fromDate) {
      return fromDate
    }
    if (filterValue?.value !== "") {
      if (filterValue?.value.match(/last_(\d+)_days/)) {
        return undefined
      }
      const fromDateValue = (filterValue?.value as string).split(",")[0]
      setFromDate(new Date(fromDateValue))
      return new Date(fromDateValue)
    }
    if (filters.find((filter) => filter.field === "createdAt")) {
      const dateRangeString = filters
        .find((filter) => filter.field === "createdAt")
        ?.filterValues.find((val) => val.checked)?.value

      const fromDateValue = (dateRangeString as string).split(",")[0]
      setFromDate(new Date(fromDateValue))
      return new Date(fromDateValue)
    }
    return undefined
  }

  const getToDate = () => {
    if (toDate) {
      return toDate
    }
    if (filterValue?.value !== "") {
      if (filterValue?.value.match(/last_(\d+)_days/)) {
        return undefined
      }
      const toDateValue = (filterValue?.value as string).split(",")[1]
      setToDate(new Date(toDateValue))
      return new Date(toDateValue)
    }
    if (filters.find((filter) => filter.field === "createdAt")) {
      const dateRangeString = filters
        .find((filter) => filter.field === "createdAt")
        ?.filterValues.find((val) => val.checked)?.value

      const toDateValue = (dateRangeString as string).split(",")[1]
      setToDate(new Date(toDateValue))
      return new Date(toDateValue)
    }
    return undefined
  }

  useEffect(() => {
    if (isValid(fromDate) && isValid(toDate)) {
      onValueChange(
        `${format(fromDate as Date, "yyyy-MM-dd")},${format(
          toDate as Date,
          "yyyy-MM-dd"
        )}`
      )
    }
  }, [fromDate, toDate])

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Typography className="text-sm text-primary-alternate">
          Show Transactions for
        </Typography>
        <Select onValueChange={onValueChange} value={getDefaultValue()}>
          <SelectTrigger>
            <div className="flex items-center gap-3">
              <SelectIcon>
                <Icons.calendar className="h-4 w-4" />
              </SelectIcon>
              <SelectValue placeholder="Select an option" />
            </div>
          </SelectTrigger>
          <SelectContent className="bg-primary-white">
            {daysToFilter.map((day) => (
              <SelectItem key={day.label} value={day.value} id={day.value}>
                {day.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-input" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-background px-2 font-medium text-primary-alternate">
            Or filter date
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-primary-alternate">From</Label>
          <Popover modal={true}>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start space-x-2 rounded-2xl px-5 py-[23px] text-left text-sm font-medium",
                  !getFromDate() && "text-primary-alternate"
                )}
              >
                <Icons.calendar className="h-4 w-4" />
                {isValid(getFromDate()) ? (
                  <span>{format(getFromDate() as Date, "MMM d, yyyy")}</span>
                ) : (
                  <span>Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                captionLayout="dropdown"
                fromYear={1940}
                toYear={2025}
                mode="single"
                selected={getFromDate()}
                onSelect={setFromDate}
                disabled={(date) =>
                  date > new Date() || date < new Date("1900-01-01")
                }
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="space-y-2">
          <Label className="text-primary-alternate">To</Label>
          <Popover modal={true}>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start space-x-2 rounded-2xl px-5 py-[23px] text-left text-sm font-medium",
                  !getToDate() && "text-primary-foreground"
                )}
              >
                <Icons.calendar className="h-4 w-4" />
                {isValid(getToDate()) ? (
                  <span>{format(getToDate() as Date, "MMM d, yyyy")}</span>
                ) : (
                  <span>Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                captionLayout="dropdown"
                fromYear={1940}
                toYear={2025}
                mode="single"
                selected={getToDate()}
                onSelect={setToDate}
                disabled={(date) =>
                  date > new Date() || date < new Date("1900-01-01")
                }
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  )
}

const AmountFilter = ({
  currentFilter,
  filterOptions,
  filterValue,
  setFilterOptions,
}: DateFilterProps) => {
  const { filters } = usePagination()
  const onValueChange = (val: string, operator: FilterOperator) => {
    let tempOptions = [...filterOptions]
    tempOptions?.map((option) => {
      if (option.id === currentFilter?.id) {
        option.filterValues[0].value = val
        option.filterValues[0].label = val
        option.filterValues[0].checked = true
        option.filterValues[0].operator = operator
      }
    })
    setFilterOptions(tempOptions)
  }

  const getSpecificAmountInput = (op: FilterOperator) => {
    if (filterValue?.value !== "" && filterValue?.operator === op) {
      return filterValue?.value
    }
    if (filters.find((filter) => filter.type === "amount")) {
      return filters
        .find((filter) => filter.field === "amount")
        ?.filterValues.find((val) => val.checked && val.operator === op)?.value
    }
    return undefined
  }
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label>Specific Amount</Label>
        <Input
          defaultValue={getSpecificAmountInput("eq")}
          onBlur={(e) => onValueChange(e.target.value, "eq")}
          placeholder="= N 0.00"
        />
      </div>
      <div className="space-y-2">
        <Label>At least...</Label>
        <Input
          defaultValue={getSpecificAmountInput("gt")}
          onBlur={(e) => onValueChange(e.target.value, "gt")}
          placeholder="> N 0.00"
        />
      </div>
      <div className="space-y-2">
        <Label>No more than...</Label>
        <Input
          defaultValue={getSpecificAmountInput("lt")}
          onBlur={(e) => onValueChange(e.target.value, "lt")}
          placeholder="< N 0.00"
        />
      </div>
    </div>
  )
}
export { FilterContent }
