import { FilterOption } from "@/types/types"

const getDataTypeFormat = (dataType?: "array" | "string") => {
  if (dataType === "array") {
    return ":"
  }

  if (dataType === "string") {
    return "__"
  }

  return "__"
}
export const convertToFilterFormat = (valuesToFilter: FilterOption[]) => {
  const newVal = valuesToFilter.map((val) => {
    if (val.type === "date") {
      if (
        val.filterValues?.find((v) => v.checked)?.value.match(/last_(\d+)_days/)
      ) {
        return {
          [val.field]: val.filterValues.find((v) => v.checked)?.value,
        }
      }
      return {
        [val.field]: `between:${
          val.filterValues.find((v) => v.checked)?.value
        }`,
      }
    }
    if (val.type === "amount") {
      return {
        [val.field]: `${
          val.filterValues.find((v) => v.checked)?.operator
        }${getDataTypeFormat(val?.dataType)}${
          val.filterValues.find((v) => v.checked)?.value
        }`,
      }
    }
    return {
      [val.field]: `${val.operator}${getDataTypeFormat(val?.dataType)}${
        val.filterValues.find((v) => v.checked)?.value
      }`,
    }
  })
  return convertToSingleObject(newVal)
}

export const convertToSingleObject = (
  arr: { [x: string]: string | undefined }[]
) => {
  return arr.reduce((acc, obj) => {
    const [key, value] = Object.entries(obj)[0]

    return { ...acc, [key]: value }
  }, {})
}
