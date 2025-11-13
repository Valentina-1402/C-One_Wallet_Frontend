import { getFileUrl, getSignedUrl, uploadFileToSignedUrl } from "@/api/utility"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"

import { FileToUpload } from "@/types/types"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const useFileUpload = () => {
  const { errorToast } = useNotification()
  const getSignedUrlMutation = useMutation({
    mutationFn: getSignedUrl,
    onError: (e: AxiosError) => {
      errorToast(displayErrorMessage(e))
    },
  })
  const uploadFileMutation = useMutation({
    mutationFn: uploadFileToSignedUrl,
    onError: (e: AxiosError) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })

  const getFileUrlMutation = useMutation({
    mutationFn: getFileUrl,
    onError: (e: AxiosError) => {
      errorToast(displayErrorMessage(e))
    },
  })

  const isLoading =
    getSignedUrlMutation.isLoading ||
    uploadFileMutation.isLoading ||
    getFileUrlMutation.isLoading
  const filesToStoreInUrl: any[] = []
  const upload = (filesToUpload: FileToUpload[]) => {
    const filesToUploadPromises = filesToUpload.map(async (file) => {
      const res = await getSignedUrlMutation.mutateAsync({
        name: Object.values(file)[0].name + "-" + new Date().getTime(),
        type: Object.values(file)[0].type,
      })
      const uploadFileRes = await uploadFileMutation.mutateAsync({
        url: res.url,
        file: Object.values(file)[0],
      })
      const getFileUrlResponse = await getFileUrlMutation.mutateAsync(
        uploadFileRes.data?.Key.split("/")[1]
      )
      filesToStoreInUrl.push({
        [Object.keys(file)[0]]:
          Object.values(file)[0].name + "-" + new Date().getTime(),
      })

      return getFileUrlResponse
    })

    return filesToUploadPromises
  }

  // must be called after upload
  const getFileName = (key: string) => {
    return filesToStoreInUrl.find((file) => Object.keys(file)[0] === key)[key]
  }
  return {
    upload,
    filesToStoreInUrl,
    getFileName,
    fileUpLoading: isLoading,
  }
}

export default useFileUpload
