import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface OverviewcCardPropTypes {
  children: React.ReactNode
  title: string
  isDisabled?: boolean
  headerRightContent?: JSX.Element | string
  loading?: boolean
}

export default function IntegrationCard({
  children,
  title,
  isDisabled = false,
  headerRightContent,
  loading = false,
}: OverviewcCardPropTypes) {
  return (
    <Card
      data-testid="card"
      className={`${
        isDisabled ? "opacity-40" : ""
      } border-[1.75px] border-input p-6 shadow-none`}
    >
      <CardHeader
        className={cn(
          "p-0 pb-2",
          headerRightContent && "flex flex-row items-center justify-between"
        )}
      >
        <CardTitle className="font-medium">{title}</CardTitle>
        {headerRightContent}
      </CardHeader>
      <CardContent className="p-0">
        {loading ? <Loader2 className="mt-3 h-4 w-4 animate-spin" /> : children}
      </CardContent>
    </Card>
  )
}
