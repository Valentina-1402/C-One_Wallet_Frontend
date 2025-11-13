import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import ChangePassword from "../pages/change-password";
import { displayErrorMessage } from "../lib/utils";
import { useRouter } from "next/router"
import "@testing-library/jest-dom"
import api from "../lib/http"


jest.mock('next/router', () => ({
  useRouter: jest.fn()
}))
class ResizeObserver {
  observe() {}
  unobserve() {}
}
const queryClient = new QueryClient();
const MockChangePassword = () => (
  <QueryClientProvider client={queryClient}>
      <ChangePassword />
  </QueryClientProvider>
)
const routerPush = jest.fn();
describe("ChangePassword", () => {
  window.ResizeObserver = ResizeObserver;
  beforeEach(() => {
    useRouter.mockReturnValue({
      query: {email: "odey@gmail.com", otp: "1234"},
      push: routerPush,
    });
  })
  // Tests that the user can successfully reset their password.
  it("test_successful_password_reset", async () => {
    const mockData = {
      data: {
        data: {
          message: "Success"
        }
      }
    }
    jest.spyOn(api, "post").mockResolvedValue(mockData)
    render(<MockChangePassword />);
    const otpInput = screen.getByLabelText("OTP")
    const newPasswordInput = screen.getByLabelText("New Password")
    const confirmPasswordInput = screen.getByLabelText("Confirm New Password")
    const resetPasswordButton = screen.getByRole("button", { name: "Reset Password" })

    fireEvent.change(otpInput, {target: {value: "123456"}})
    fireEvent.change(newPasswordInput, {target: {value: "newpassword123"}})
    fireEvent.change(confirmPasswordInput, {target: {value: "newpassword123"}})

    fireEvent.click(resetPasswordButton);

    await waitFor(() => expect(routerPush).toHaveBeenCalledWith("/password-reset-feedback"));
  })

  // Tests that the error is caught and displayed
  it("test_api_call_failure", async () => {
    const mockError = {
      response: {
        data: {
          validationErrors: [{ description: "Failed to reset" }],
        },
      },
    }
    jest.spyOn(api, "post").mockRejectedValue(mockError)
    render(<MockChangePassword />);
    const newPasswordInput = screen.getByLabelText("New Password")
    const confirmPasswordInput = screen.getByLabelText("Confirm New Password")
    const resetPasswordButton = screen.getByRole("button", { name: "Reset Password" })

    fireEvent.change(newPasswordInput, {target: {value: "newpassword123"}})
    fireEvent.change(confirmPasswordInput, {target: {value: "newpassword123"}})

    fireEvent.click(resetPasswordButton);

    await waitFor(() => expect(displayErrorMessage(mockError)).toEqual("Failed to reset"));
  })

  it("test_form_validation", async () => {
    render(<MockChangePassword />);
    const otpInput = screen.getByLabelText("OTP")
    const newPasswordInput = screen.getByLabelText("New Password")
    const confirmPasswordInput = screen.getByLabelText("Confirm New Password")
    const resetPasswordButton = screen.getByRole("button", { name: "Reset Password" })

    fireEvent.click(resetPasswordButton);
    await waitFor(() => {
      expect(screen.getByText("OTP is required")).toBeInTheDocument();
      expect(screen.getByText("New password is required")).toBeInTheDocument();
      expect(screen.getByText("Confirm password is required")).toBeInTheDocument();
    })

    fireEvent.change(otpInput, {target: {value: "123456"}})
    fireEvent.change(newPasswordInput, {target: {value: "newpassword123"}})
    fireEvent.change(confirmPasswordInput, {target: {value: "newpassword12"}})

    await waitFor(() => {
      expect(screen.getByText("Passwords must match")).toBeInTheDocument();
    })

    fireEvent.change(otpInput, {target: {value: "123456"}})
    fireEvent.change(newPasswordInput, {target: {value: "newpassword123"}})
    fireEvent.change(confirmPasswordInput, {target: {value: ""}})

    await waitFor(() => {
      expect(screen.getByText("Confirm password is required")).toBeInTheDocument();
    })

    fireEvent.change(otpInput, {target: {value: "123456"}})
    fireEvent.change(newPasswordInput, {target: {value: ""}})
    fireEvent.change(confirmPasswordInput, {target: {value: "newpassword123"}})

    await waitFor(() => {
      expect(screen.getByText("New password is required")).toBeInTheDocument();
    })

    fireEvent.change(otpInput, {target: {value: ""}})
    fireEvent.change(newPasswordInput, {target: {value: ""}})
    fireEvent.change(confirmPasswordInput, {target: {value: "newpassword123"}})

    await waitFor(() => {
      expect(screen.getByText("OTP is required")).toBeInTheDocument();
    })
  })
})