import { useEffect } from "react"
import { useGetFormProgress } from "@/api/form-progress/get-form-progress"
import { useGeneralContext } from "@/context/GeneralContext"

const useFetchExistingFormData = () => {
  const { data: formProgressData, isLoading } =
    useGetFormProgress("kyc_verification")
  const { existingData, setExistingData, mediaData, setMediaData } =
    useGeneralContext()
  useEffect(() => {
    if (formProgressData) {
      setExistingData(JSON.parse(formProgressData.data))
      setMediaData(JSON.parse(formProgressData.media))
    }
  }, [formProgressData])
  return {
    existingData,
    mediaData,
    isLoading,
    formProgressData,
  }
}

export default useFetchExistingFormData
