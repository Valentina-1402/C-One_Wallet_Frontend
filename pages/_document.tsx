import { Head, Html, Main, NextScript } from "next/document"

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <div className="flex h-screen items-center justify-center lg:hidden">
          <p className="text-center text-[30px] font-semibold">
            Not available on smaller screens yet
          </p>
        </div>
        <div className="hidden lg:block">
          <Main />
        </div>
        <NextScript />
      </body>
    </Html>
  )
}
