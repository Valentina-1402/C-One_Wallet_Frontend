import React from "react"

import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

interface ContactSupportProps {
  close: () => void
}

export function ContactSupport({ close }: ContactSupportProps) {
  // WhatsApp and email information
  const whatsappNumber = "+2349161690512"
  const whatsappUrl = `https://wa.me/${whatsappNumber}`
  const emailAddress = "Embedly@sterling.ng"

  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>
          <Typography variant="h3" className="font-semibold">
            Contact Support
          </Typography>
        </DialogTitle>
        <Typography className="text-grey-alternate mt-2">
          Choose your preferred method to contact our support team
        </Typography>
      </DialogHeader>

      <div className="grid grid-cols-2 gap-4 mt-4">
        {/* WhatsApp Card */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div className="bg-[#25D366] p-3 rounded-full mb-3">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.6 6.32A7.85 7.85 0 0 0 12 4.02C7.58 4.02 4 7.6 4 12.02C4 13.54 4.39 15.02 5.14 16.32L4 20.02L7.8 18.92C9.08 19.62 10.52 20.02 12 20.02C16.42 20.02 20 16.44 20 12.02C20 9.42 19.12 7.02 17.6 6.32ZM12 18.62C10.72 18.62 9.46 18.26 8.38 17.58L8.12 17.42L5.9 18.08L6.56 15.92L6.38 15.64C5.64 14.52 5.24 13.28 5.24 12.02C5.24 8.28 8.26 5.26 12 5.26C14.08 5.26 16.02 6.12 17.34 7.66C18.68 9.2 19.34 11.14 19.34 12.92C19.38 16.66 16.34 18.62 12 18.62ZM15.78 13.46C15.56 13.36 14.5 12.84 14.3 12.76C14.1 12.7 13.96 12.66 13.82 12.86C13.68 13.08 13.28 13.56 13.16 13.7C13.04 13.84 12.92 13.86 12.7 13.76C11.38 13.1 10.52 12.58 9.64 11.08C9.4 10.66 9.76 10.7 10.12 9.98C10.2 9.84 10.16 9.72 10.1 9.62C10.04 9.52 9.68 8.46 9.5 8.02C9.32 7.6 9.14 7.66 9.02 7.66C8.9 7.66 8.76 7.66 8.62 7.66C8.48 7.66 8.26 7.72 8.06 7.92C7.86 8.14 7.3 8.66 7.3 9.72C7.3 10.78 8.06 11.8 8.16 11.94C8.26 12.08 9.68 14.24 11.82 15.16C13.2 15.76 13.72 15.8 14.36 15.7C14.76 15.64 15.62 15.18 15.82 14.66C16.02 14.14 16.02 13.7 15.94 13.6C15.88 13.56 15.74 13.5 15.52 13.4L15.78 13.46Z"
                fill="white"
              />
            </svg>
          </div>
          <Typography className="font-medium">WhatsApp</Typography>
          <Typography className="text-sm text-grey-alternate text-center mt-1">
            Chat with us directly on WhatsApp
          </Typography>
        </a>

        {/* Email Card */}
        <a
          href={`mailto:${emailAddress}`}
          className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div className="bg-[#EA4335] p-3 rounded-full mb-3">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z"
                fill="white"
              />
            </svg>
          </div>
          <Typography className="font-medium">Email</Typography>
          <Typography className="text-sm text-grey-alternate text-center mt-1">
            Send us an email message
          </Typography>
        </a>
      </div>
    </DialogContent>
  )
}
