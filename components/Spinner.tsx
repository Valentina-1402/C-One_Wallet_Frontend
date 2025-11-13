import { Typography } from "./Typography"

interface SpinnerPropTypes {
  text?: string
}
const Spinner = ({ text }: SpinnerPropTypes) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-spinner transition-all duration-100 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:fade-in">
      <div className="flex flex-col items-center">
        <div className="first-line:after:content-[' '] inline-block h-[64px] w-[64px] animate-spin rounded-full bg-white shadow-spinner after:m-[8px] after:block after:h-[48px] after:w-[48px] after:rounded-[50%] after:border-[4px] after:border-solid after:border-input after:border-l-red"></div>
        <Typography
          variant="p"
          className="mt-[16px] text-center text-black-alternate"
        >
          {text}
        </Typography>
      </div>
    </div>
  )
}

export default Spinner
