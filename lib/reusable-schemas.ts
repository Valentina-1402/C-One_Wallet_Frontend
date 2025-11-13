import * as yup from "yup"

export const fileSchema = yup.object().shape({
  name: yup.string().required(),
  url: yup.string().required(),
  size: yup.number().required(),
})
