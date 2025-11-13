import { useState } from "react"

import { Button, ButtonProps } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import { ContactSupport } from "@/components/modals/ContactSupport"

interface ContactSupportButtonProps extends Omit<ButtonProps, "children"> {
  text?: string
}

export function ContactSupportButton({
  text = "Contact Support",
  variant = "outline",
  rounded = "lg",
  ...props
}: ContactSupportButtonProps) {
  const [isContactSupportDialogOpen, setIsContactSupportDialogOpen] =
    useState(false)

  return (
    <Dialog
      open={isContactSupportDialogOpen}
      onOpenChange={setIsContactSupportDialogOpen}
    >
      <Button
        variant={variant}
        rounded={rounded}
        onClick={() => setIsContactSupportDialogOpen(true)}
        {...props}
      >
        {text}
      </Button>
      <ContactSupport close={() => setIsContactSupportDialogOpen(false)} />
    </Dialog>
  )
}
