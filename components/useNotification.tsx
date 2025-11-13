import { ToasterToast, useToast } from "./ui/use-toast"

const useNotification = () => {
  const { toast } = useToast()
  const successToast = (
    description: string,
    title = "Success!",
    additonalConfig?: ToasterToast
  ) => {
    toast({
      title,
      description,
      variant: "success",
      ...additonalConfig,
    })
  }

  const errorToast = (
    description: string,
    title = "Error!",
    additonalConfig?: ToasterToast
  ) => {
    toast({
      title,
      description,
      variant: "destructive",
      ...additonalConfig,
    })
  }

  return { toast, successToast, errorToast }
}

export default useNotification
