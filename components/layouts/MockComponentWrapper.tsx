import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

interface MockComponentWrapper {
  children: React.ReactNode
}
export default function MockComponentWrapper({
  children,
}: MockComponentWrapper) {
  const queryClient = new QueryClient()
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
