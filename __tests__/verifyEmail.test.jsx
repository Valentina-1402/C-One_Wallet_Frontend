import { fireEvent, render, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import '@testing-library/jest-dom'
import VerifyEmail from "../pages/verify-email"
import { useRouter } from "next/router"
import { displayErrorMessage } from "../lib/utils";
import api from "../lib/http";


jest.mock("js-cookie");
jest.mock('next/router', () => ({
  useRouter: jest.fn()
}))
const queryClient = new QueryClient();
const MockVerifyEmail = () => (
  <QueryClientProvider client={queryClient}>
    <VerifyEmail />
  </QueryClientProvider>
)
const routerPush = jest.fn();
describe("VerifyEmail", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      query: {},
      push: routerPush,
    });
  })
  afterEach(() => {
    jest.clearAllMocks(); // Reset mock functions after each test
  });
  // Tests that the user is redirected to the account-created page when a valid OTP code is entered. 
  it("test_verify_otp_success", async () => {
    jest.spyOn(api, "post").mockResolvedValueOnce({ data: { data: "123" } })
    const { getByText, getByLabelText } = render(<MockVerifyEmail />)
    const codeInput = getByLabelText("Enter 6-digit Code")
    const verifyButton = getByText("Verify Email")
    fireEvent.change(codeInput, { target: { value: "123-456" } })
    fireEvent.click(verifyButton)
    await waitFor(() => expect(api.post).toHaveBeenCalled())
    expect(routerPush).toHaveBeenCalledWith("/account-created")
  })

  // Tests that an error message is displayed when an invalid OTP code is entered. 
  it("test_verify_otp_error", async () => {
    const error = {
        response: {
            data: {
              validationErrors: [{ description: "Invalid OTP code" }]
            }
        }
    }
    jest.spyOn(api, "post").mockRejectedValueOnce(error)
    const { getByText, getByLabelText } = render(<MockVerifyEmail />)
    const codeInput = getByLabelText("Enter 6-digit Code")
    const verifyButton = getByText("Verify Email")
    fireEvent.change(codeInput, { target: { value: "123-456" } })
    fireEvent.click(verifyButton)
    await waitFor(() => expect(api.post).toHaveBeenCalled())
    expect(displayErrorMessage(error)).toEqual("Invalid OTP code")
  })

  // Tests that the OTP code is formatted correctly. 
  it("test_verify_signin_incorrect_format", () => {
    // Render component
    const { getByLabelText } = render(<MockVerifyEmail />)

    // Enter OTP code without dashes
    const input = getByLabelText("Enter 6-digit Code")
    fireEvent.change(input, { target: { value: "123456" } })

    // Assert OTP code is formatted correctly
    expect(input).toHaveValue("123-456")
  })
})