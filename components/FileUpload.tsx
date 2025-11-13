import React, { useState } from "react"
import { Loader2 } from "lucide-react"
import Dropzone, { Accept, FileRejection } from "react-dropzone"

import { FileProp, FileToUpload } from "@/types/types"
import { cn } from "@/lib/utils"
import useFileUpload from "@/hooks/useFileUpload"

import { Typography } from "./Typography"
import { Icons } from "./icons"
import { notify } from "./ui/toast"

interface FileUploadPropTypes {
  file?: FileProp
  fileTypes: Accept
  values?: File[]
  className?: string
  title?: string
  subTitle?: string
  icon?: any
  onFileUpload: (file: Pick<File, "name" | "size">[], url?: string) => void
  fileUploadkey: string
}
const FileUpload = ({
  file,
  fileTypes,
  values,
  className,
  title = "Drag and drop a file here",
  subTitle = "or, click to browse (1MB max)",
  icon = <Icons.file fill="#858585" className="h-[30px] w-[30px]" />,
  onFileUpload,
  fileUploadkey,
}: FileUploadPropTypes) => {
  const { upload, fileUpLoading } = useFileUpload()
  const maxSize = 1048576 //  1MB

  const [files, setFiles] = useState<Pick<File, "name" | "size">[]>(
    !values?.length ? [] : values
  )
  const onDrop = async (
    acceptedFiles: File[],
    rejectedFiles: FileRejection[]
  ) => {
    if (rejectedFiles.length) {
      rejectedFiles.forEach((rej) => {
        rej.errors.forEach((err) => {
          if (err.code === "file-too-large") {
            notify.error("File too large")
            return
          }
          notify.error(err.message)
        })
      })
      return
    }
    const filesToUpload: FileToUpload[] = [
      { [fileUploadkey]: acceptedFiles[0] },
    ]
    await Promise.all(upload(filesToUpload)).then((res) => {
      setFiles(acceptedFiles)
      onFileUpload(acceptedFiles, res?.[0].url)
    })
  }
  const deleteFile = (filename: string) => {
    setFiles(files.filter((file) => file.name !== filename))
    onFileUpload(files.filter((file) => file.name !== filename))
  }

  React.useEffect(() => {
    if (!file?.url) return
    setFiles([file])
  }, [file])
  return (
    <>
      <Dropzone accept={fileTypes} onDrop={onDrop} maxSize={maxSize}>
        {({ getRootProps, getInputProps }) => (
          <section>
            <div {...getRootProps()}>
              <input {...getInputProps()} />
              <div
                className={cn(
                  "h-40 cursor-pointer rounded-xl bg-accent-foreground",
                  className,
                  !files.length ? "py-[40px]" : "",
                  !fileUpLoading && files.length ? "p-2" : ""
                )}
              >
                {fileUpLoading ? (
                  <div className="flex flex-col items-center justify-center space-y-4 px-16">
                    <Typography className="text-sm" variant="muted">
                      Uploading...
                    </Typography>
                    <Loader2 className="h-4 w-4 animate-spin text-secondary" />
                  </div>
                ) : null}
                {!fileUpLoading && !files.length ? (
                  <div className="flex flex-col items-center justify-center">
                    {icon}
                    <Typography className="mt-[16px] text-[14px] font-semibold text-primary-foreground">
                      {title}
                    </Typography>
                    <span className="mt-[4px] text-[13px] font-medium text-primary-alternate">
                      {subTitle}
                    </span>
                  </div>
                ) : null}
                {!fileUpLoading && files.length ? (
                  <div className="flex h-full flex-col justify-between rounded-xl bg-success-uploaded p-4">
                    <div className="flex justify-between">
                      <div className="">
                        <Typography className="text-sm text-primary-white">
                          {files[0].name}
                        </Typography>
                        <Typography className="text-xs font-normal text-primary-white">
                          {files[0].size} bytes
                        </Typography>
                      </div>
                      <Icons.greenClose
                        onClick={() => deleteFile(files[0].name)}
                        className="h-6 w-6"
                      />
                    </div>
                    <Typography className="text-xs font-semibold text-primary-white">
                      Upload Complete
                    </Typography>
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        )}
      </Dropzone>
    </>
  )
}

export default FileUpload
