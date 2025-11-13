import { forwardRef } from "react"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"

interface DialogItemProps {
  triggerChildren: string
  onSelect?: () => void
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
  variant?: string
}

export const DialogItem = forwardRef<HTMLDivElement, DialogItemProps>(
  (props, ref) => {
    const {
      triggerChildren,
      children,
      onSelect,
      onOpenChange,
      variant,
      ...itemProps
    } = props
    return (
      <Dialog onOpenChange={onOpenChange}>
        <DialogTrigger asChild>
          <DropdownMenuItem
            {...itemProps}
            ref={ref}
            className={`rounded-lg hover:bg-accent-foreground ${
              variant ? variant : ""
            }`}
            onSelect={(event) => {
              event.preventDefault()
              onSelect && onSelect()
            }}
          >
            {triggerChildren}
          </DropdownMenuItem>
        </DialogTrigger>
        {children}
      </Dialog>
    )
  }
)

DialogItem.displayName = "DialogItem"
