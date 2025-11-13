import Setup2fa from "../pages/setup-2fa";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import '@testing-library/jest-dom'
import { render, waitFor, screen, fireEvent } from "@testing-library/react";
import { useRouter } from "next/router"
import api from "../lib/http"

jest.mock("../lib/http")
jest.mock("qrcode.react");
jest.mock('next/router', () => ({
  useRouter: jest.fn()
}))
const queryClient = new QueryClient();
const MockSetup2fa = () => (
  <QueryClientProvider client={queryClient}>
    <Setup2fa />
  </QueryClientProvider>
)
const routerPush = jest.fn();
describe("Setup2fa", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      query: { prev: "/profile-settings/security" },
      push: routerPush,
    });
  })
  afterEach(() => {
    jest.resetAllMocks();
  })
  it("test_successful_2fa_setup_generation", async () => {
    const mockData = {
      data: {
        data: {
          base32: "ABC123",
          backupCode: ["123456", "789012"],
        }
      }
    }
    api.get.mockResolvedValue(mockData)

    render(<MockSetup2fa />)

    const base32Input = screen.getByTestId("base32");
    const backupCodesInput = screen.getByTestId("backupCodes");

    await waitFor(() => expect(api.get).toHaveBeenCalledWith("auth/2fa/generate"));
    await waitFor(() => {
      expect(base32Input).toHaveValue("ABC123")
      expect(backupCodesInput).toHaveValue(["123456", "789012"].join("\n"))
    })
  })

  it("test_successful_2fa_validation", async () => {
    const mockData = {
      data: {
        data: {
          "twoFaValidation": true
        }
      }
    }
    api.post.mockResolvedValue(mockData)

    render(<MockSetup2fa />)

    const authCodeInput = screen.getByLabelText("Authentication Code");
    const submitButton = screen.getByRole("button", { name: "Submit Code & Enable 2FA" })

    fireEvent.change(authCodeInput, { target: { value: "123456" } });
    fireEvent.submit(submitButton);

    await waitFor(() => expect(api.post).toHaveBeenCalledWith("auth/2fa/verify", { token: "123456" }))
    expect(routerPush).toHaveBeenCalledWith(`/verification-successful?status=%5B%221-completed%22%5D&metadata=${encodeURIComponent(JSON.stringify(["123456", "789012"]))}&prev=/profile-settings/security`)
  })

  // Tests that the user can skip the 2FA setup process and proceed to the next step.
  it("test_skipping_2fa_setup", async () => {
    // Render component
    const { getByText } = render(
      <MockSetup2fa />
    )
    // Click on "Skip this process" link
    fireEvent.click(getByText("Skip this process"))
    // Check that user is redirected to create-organization page with skipped=true query parameter
    expect(routerPush).toHaveBeenCalledWith(
      "/create-organization?path=/setup-2fa&skipped=true",
      undefined,
      { shallow: true }
    )
  })

  // Tests that an error message is displayed when the user enters an invalid authentication code.
  it("test_invalid_authentication_code", async () => {
    const mockData = {
      data: {
        data: {
          base32: "ABC123",
          backupCode: ["123456", "789012"],
        }
      }
    }
    const mockErrorData = { 
      response: {
          data: {
            validationErrors: [
              {
                description: "Invalid authentication code",
              },
            ],
          },
        },
      }
    // Mock generate2fa and validate2fa functions
    const mockGenerate2fa = api.get.mockResolvedValue(mockData)
    const mockValidate2fa = api.post.mockRejectedValue(mockErrorData)
    // Render component with mocked functions
    const { getByLabelText, getByText } = render(
      <MockSetup2fa />
    )
    // Wait for generate2fa query to resolve
    await waitFor(() => expect(mockGenerate2fa).toHaveBeenCalledWith("auth/2fa/generate"))
    // Enter invalid authentication code and submit form
    fireEvent.change(getByLabelText("Authentication Code"), { target: { value: "000000" } })
    fireEvent.submit(getByText("Submit Code & Enable 2FA"))

    await waitFor(() => expect(mockValidate2fa).toHaveBeenCalledWith("auth/2fa/verify", { token: "000000"  }))
    // Check that error message is displayed
    await waitFor(() => expect(getByText("Invalid authentication code")).toBeInTheDocument())
  })
})