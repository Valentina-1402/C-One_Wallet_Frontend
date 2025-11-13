import Select, {
  DropdownIndicatorProps,
  GroupBase,
  Props,
  StylesConfig,
  components,
} from "react-select"
import AsyncSelect, { AsyncProps } from "react-select/async"

import { Icons } from "../icons"

type Option = any
type IsMulti = boolean
type Group = GroupBase<Option>

const DropdownIndicator = (
  props: DropdownIndicatorProps<Option, IsMulti, Group>
) => {
  return (
    <components.DropdownIndicator {...props}>
      <Icons.chevronDown className="h-[6px] w-[11px] text-primary-alternate" />
    </components.DropdownIndicator>
  )
}
export const styleOptions: StylesConfig<Option, IsMulti, Group> = {
  control: (baseStyles, state) => ({
    ...baseStyles,
    borderRadius: "1rem",
    border: "1.5px solid #E8E8E8",
    outline: "none",
    padding: "5px 20px",
    boxShadow: state.isFocused ? "none" : undefined,
    ":hover": {
      borderColor: "#E8E8E8",
    },
  }),
  indicatorSeparator: (baseStyles) => ({
    ...baseStyles,
    width: 0,
  }),
  indicatorsContainer: (baseStyles) => ({
    ...baseStyles,
    padding: 0,
  }),
  placeholder: (baseStyles) => ({
    ...baseStyles,
    fontSize: "14px",
    fontWeight: "500",
    color: "#858585",
    marginLeft: 0,
  }),
  valueContainer: (baseStyles) => ({
    ...baseStyles,
    paddingLeft: 0,
  }),
  input: (baseStyles) => ({
    ...baseStyles,
    marginLeft: 0,
  }),
  option: (baseStyles) => ({
    ...baseStyles,
    fontSize: "14px",
    fontWeight: "500",
    color: "#626262",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#FFF",
    ":hover": {
      backgroundColor: "#F7F7F7",
    },
  }),
  singleValue: (baseStyles) => ({
    ...baseStyles,
    color: "#101010",
    fontWeight: "500",
    fontSize: "14px",
  }),
  menu: (baseStyles) => ({
    ...baseStyles,
    borderRadius: "8px",
    boxShadow: "0px 0px 32px rgba(143, 143, 143, 0.16)",
    border: "1px solid #E8E8E8",
    padding: "20px 10px",
  }),
}

export function AsyncSelectInput(props: AsyncProps<Option, IsMulti, Group>) {
  return (
    <AsyncSelect
      components={{ DropdownIndicator }}
      styles={styleOptions}
      defaultOptions
      {...props}
    />
  )
}

export function SelectInput(props: Props<Option, IsMulti, Group>) {
  return (
    <Select
      components={{ DropdownIndicator }}
      styles={styleOptions}
      {...props}
    />
  )
}
