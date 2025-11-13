import VerificationSuccessful from "../pages/verification-successful";
import '@testing-library/jest-dom'
import { useRouter } from "next/router"
import { render, fireEvent } from "@testing-library/react";



jest.mock('next/router', () => ({
  useRouter: jest.fn()
}))

const routerPush = jest.fn();
describe("VerificationSuccessful", () => {
  beforeAll(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: jest.fn(),
      },
    });
  });
  beforeEach(() => {
    useRouter.mockReturnValue({
      query: { metadata: JSON.stringify(["code1", "code2"]) },
      push: routerPush,
      isReady: true
    });
  })
  afterEach(() => {
    useRouter.mockReset();
  })
  // Tests that metadata is successfully parsed and set to state when present in router query.
  it("test_verification_successful_metadata_present", () => {
    const { getByText } = render(<VerificationSuccessful />)
    expect(getByText("Two-factor authentication enabled. If you have copied the backup codes, you may safely proceed.")).toBeInTheDocument()
    expect(getByText("code1")).toBeInTheDocument()
    expect(getByText("code2")).toBeInTheDocument()
  })

  // Tests that copyCodes function successfully copies codes to clipboard.
  it("test_verification_successful_copy_codes", () => {
    const { getByText } = render(<VerificationSuccessful />)
    const copyButton = getByText("Copy codes")
    fireEvent.click(copyButton)
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("code1\ncode2")
  })
})