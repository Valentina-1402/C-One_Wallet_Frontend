import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { useRouter } from "next/router"
import { CompanySizeInputTypes } from "@/pages/create-organization"

import { cn } from "@/lib/utils"

interface CompanySizeInputPropTypes
  extends React.HTMLAttributes<HTMLDivElement> {
  setCompanySize: Dispatch<SetStateAction<CompanySizeInputTypes | undefined>>
  activeSize?: string
}

const CompanySizeInput = ({
  className,
  setCompanySize,
  activeSize,
  ...props
}: CompanySizeInputPropTypes) => {
  const router = useRouter()
  const [companySizeOptions, setCompanySizeOptions] = useState([
    {
      id: 1,
      size: "1-49",
      active: false,
    },
    {
      id: 2,
      size: "50-200",
      active: false,
    },
    {
      id: 3,
      size: "201-999",
      active: false,
    },
    {
      id: 4,
      size: "1000+",
      active: false,
    },
  ])
  const selectCompanySize = (id: number) => {
    let newArr = [...companySizeOptions]
    newArr.forEach((companySize) => {
      if (companySize.id === id) {
        companySize.active = true
        setCompanySize(companySize)
      } else {
        companySize.active = false
      }
    })
    setCompanySizeOptions(newArr)
  }
  useEffect(() => {
    if (activeSize) {
      let newArr = [...companySizeOptions]
      newArr.forEach((companySize) => {
        if (companySize.size === activeSize) {
          companySize.active = true
          setCompanySize(companySize)
        } else {
          companySize.active = false
        }
      })
      setCompanySizeOptions(newArr)
    }
  }, [activeSize])
  return (
    <div
      className={cn(
        "mt-[16px] flex justify-items-stretch rounded-2xl",
        className
      )}
      {...props}
    >
      {companySizeOptions.map((companySize) => (
        <div
          onClick={() => selectCompanySize(companySize.id)}
          key={companySize.id}
          className={cn(
            "grow cursor-pointer border-[1.5px] border-r-0 px-[25px] py-[10px] first:rounded-l-2xl last:rounded-r-2xl last:border-r-[1.5px]",
            companySize.active &&
              "border-r-[1.5px] border-secondary bg-secondary-light"
          )}
        >
          <span className="text-[14px] font-medium text-grey-alternate">
            {companySize.size}
          </span>
        </div>
      ))}
    </div>
  )
}

export default CompanySizeInput
