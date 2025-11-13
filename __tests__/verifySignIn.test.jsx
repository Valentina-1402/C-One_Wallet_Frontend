import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"

import { Dialog, VerifySignIn } from "@/components/modals/VerifySignIn"
import { useRouter } from "next/router"


import "@testing-library/jest-dom"
import api from "../lib/http"

import Cookies from "js-cookie";

jest.mock('next/router', () => ({
  useRouter: jest.fn()
}))
jest.mock("js-cookie");
const queryClient = new QueryClient()
const tempToken = "123141ew"
const MockVerifySignIn = () => (
  <QueryClientProvider client={queryClient}>
    <Dialog open={true}>
      <VerifySignIn tempToken={tempToken} />
    </Dialog>
  </QueryClientProvider>
)

const routerPush = jest.fn();
describe("VerifySignIn", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      query: {email: "odey@gmail.com", otp: "1234"},
      push: routerPush,
    });
  })
  // Tests that the user can successfully sign in with a valid OTP code.
  it("test_verify_signin_successfully", async () => {
    Object.defineProperty(window, 'location', {
      value: {
        href: ""
      },
      writable: true // possibility to override
    });
    // Mock successful response from verifySignIn functio
    const mockResponse = { data: "success" }

    jest.spyOn(api, "post").mockResolvedValueOnce(mockResponse)
    // Render component
    render(<MockVerifySignIn />)

    // Enter valid OTP code
    const input = screen.getByLabelText("Enter Authenticator Code")
    fireEvent.change(input, { target: { value: "123-456" } })

    // Click verify button
    const verifyButton = screen.getByText("Verify & Sign In")
    fireEvent.click(verifyButton)

    await waitFor(() => {
      expect(Cookies.set).toHaveBeenCalledWith("token", tempToken)
    })
  })

  // Tests that an error message is displayed when the user enters an invalid OTP code. 
  it("test_verify_signin_invalid_code", async () => {
    // Mock error response from verifySignIn function
    const mockError = {
      response: {
        data: {
          validationErrors: [{ description: "Invalid OTP code" }],
        },
      },
    }
    jest.spyOn(api, "post").mockRejectedValueOnce(mockError)

    // Render component
    render(<MockVerifySignIn />)

    // Enter invalid OTP code
    const input = screen.getByLabelText("Enter Authenticator Code")
    fireEvent.change(input, { target: { value: "123-456" } })

    // Click verify button
    const verifyButton = screen.getByText("Verify & Sign In")
    fireEvent.click(verifyButton)

    // Assert error message is displayed
    await waitFor(() => expect(screen.getByText("Invalid OTP code")).toBeInTheDocument())
  })

  // Tests that the OTP code is formatted correctly. 
  it("test_verify_signin_incorrect_format", () => {
    // Render component
    render(<MockVerifySignIn />)

    // Enter OTP code without dashes
    const input = screen.getByLabelText("Enter Authenticator Code")
    fireEvent.change(input, { target: { value: "123456" } })

    // Assert OTP code is formatted correctly
    expect(input).toHaveValue("123-456")
  })

  // Tests that the user can toggle the use of backup code correctly. 
  it("test_verify_signin_use_backup_code", () => {
    // Render component
    render(<MockVerifySignIn />)

    // Click "use backup code" link
    const link = screen.getByText("backup code")
    fireEvent.click(link)

    // Assert backup code input is displayed
    expect(screen.getByLabelText("Backup Code")).toBeInTheDocument()

    // Click "authenticator code" link
    fireEvent.click(screen.getByText("authenticator code"))

    // Assert authenticator code input is displayed
    expect(screen.getByLabelText("Enter Authenticator Code")).toBeInTheDocument()
  })

  // Tests that axios.post is called correctly. 
  it("test_verify_signin_axios_mock", async () => {
    // Mock verifySignIn function
    jest.spyOn(api, "post").mockResolvedValueOnce({ data: "success" })

    // Render component
    render(<MockVerifySignIn />)

    // Enter valid OTP code
    const input = screen.getByLabelText("Enter Authenticator Code")
    fireEvent.change(input, { target: { value: "123456" } })

    // Click verify button
    const verifyButton = screen.getByText("Verify & Sign In")
    fireEvent.click(verifyButton)

    // Assert verifySignIn function is called with correct arguments
    await waitFor(() => expect(api.post).toHaveBeenCalledWith("auth/2fa/validate", { token: "123456" }, { headers: { Authorization: `Bearer ${tempToken}` } }))
  })
})
