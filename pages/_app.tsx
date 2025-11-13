import "@/styles/globals.css"
import type { AppProps } from "next/app"
import { useRouter } from "next/router"
import { CustomerContextProvider } from "@/context/CustomerContext"
import { GeneralContextProvider } from "@/context/GeneralContext"
import { OrganizationContextProvider } from "@/context/OrganizationContext"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import NextTopLoader from "nextjs-toploader"

import { Toaster } from "@/components/ui/toaster"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false },
  },
})
export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter()

  return (
    <QueryClientProvider client={queryClient}>
      <GeneralContextProvider>
        <OrganizationContextProvider>
          <CustomerContextProvider>
            <NextTopLoader color="#E43A3F" />
            <Component {...pageProps} key={router.asPath} />
          </CustomerContextProvider>
        </OrganizationContextProvider>
      </GeneralContextProvider>
      <Toaster />
      <ReactQueryDevtools />
    </QueryClientProvider>
  )
}
