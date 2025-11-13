import React, { Fragment, type ReactNode } from "react"

interface IProps {
  children: ReactNode
  condition: boolean
}

const RenderIf = ({ condition, children }: IProps) => {
  if (!condition) {
    return null
  }

  return <Fragment>{children}</Fragment>
}

export default RenderIf
