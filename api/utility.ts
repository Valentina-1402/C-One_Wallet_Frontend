import { GetSignedUrlPayload } from "@/types/types"
import api from "@/lib/http"

interface UploadFileToSignedUrlPayloadTypes {
  url: string
  file: File
}

export interface GetFileURLResponse {
  data: FileURL
  statusCode: number
  status: string
  message: string
}

export interface FileURL {
  url: string
}

export interface UploadToSignedURLResponse {
  Key: string
}

export const getSignedUrl = async (payload: GetSignedUrlPayload) => {
  const { data } = await api.post("utility/signed-url", payload)
  return data.data
}

export const uploadFileToSignedUrl = async ({
  url,
  file,
}: UploadFileToSignedUrlPayloadTypes) => {
  const response = await api.put<UploadToSignedURLResponse>(url, file, {
    headers: { "Content-Type": file?.type },
    transformRequest: [
      function (data, headers) {
        delete headers.Authorization
        return data
      },
    ],
  })
  return response
}

export const getFileUrl = async (fileName: string) => {
  const { data } = await api.get<GetFileURLResponse>(
    `utility/file-url/${fileName}`
  )
  return data.data
}
