import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { fireEvent, render, screen, waitFor, renderHook } from "@testing-library/react"
import ResetPassword from "../pages/reset-password";
import "@testing-library/jest-dom"
import { useRouter } from 'next/router';
import useNotification from "../components/useNotification"
import api from "../lib/http"


jest.mock('next/router', () => ({
  useRouter: jest.fn()
}))

// jest.mock('../components/useNotification', () => {
//   const mockUseNotification = jest.fn(() => ({
//     toast: jest.fn(),
//     successToast: jest.fn(),
//     errorToast: jest.fn(),
//   }))
//   return mockUseNotification
// })

const email = "test@gmail.com";
const queryClient = new QueryClient();
const MockResetPassword = () => (
  <QueryClientProvider client={queryClient}>
      <ResetPassword />
  </QueryClientProvider>
)
const routerPush = jest.fn();
describe("ResetPassword", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      query: {
        email: "test@gmail.com"
      },
      push: routerPush,
    });
  })
  it("test_reset_password_succcess", async () => {
    const mockData = {
      data: {
          data: {
              id: "12sadsasd345",
              otp: "12345"
          }
      }
    }
    jest.spyOn(api, "post").mockResolvedValueOnce(mockData);
    render(<MockResetPassword />)
    const emailInput = screen.getByLabelText("Work Email Address");
    const resetPasswordButton = screen.getByRole("button", { name: "Reset Password" });

    fireEvent.change(emailInput, { target: { value: email } })
    fireEvent.click(resetPasswordButton);

    await waitFor(() => expect(api.post).toHaveBeenCalledTimes(1));
    expect(routerPush).toHaveBeenCalledWith(`/email-sent-feedback?email=${encodeURIComponent("test@gmail.com")}&id=12sadsasd345`);
  })

  // Tests navigation to sign in page when "Return to sign in" link is clicked.
  it("test_reset_password_return_to_sign_in", async () => {
    render(<MockResetPassword />)
    const link = screen.getByText("Return to sign in");

    fireEvent.click(link);
    
    await waitFor(() => expect(routerPush).toHaveBeenCalledWith("/login"))
  })

  // Tests error message when user enters invalid email. 
  it.skip("test_reset_password_invalid_email", async () => {
    const mockError = {
      response: {
        data: {
          validationErrors: [{ description: "Email Address does not exists!" }],
        },
      },
    }
    jest.spyOn(api, "post").mockRejectedValueOnce(mockError)
    // const mockToast = jest.fn();

    // // Mock the useNotification hook to return the mock toast function
    // const mockUseNotification = jest.spyOn(
    //   useNotification,
    //   "errorToast"
    // );
    // mockUseNotification.mockReturnValue({ errorToast: mockToast });
    const { result } = renderHook(() => useNotification());

    render(<MockResetPassword/>)
    fireEvent.change(screen.getByLabelText("Work Email Address"), { target: { value: "invalidemail" } })
    fireEvent.click(screen.getByRole("button", { name: "Reset Password" }))
    await waitFor(() => expect(result.current.errorToast).toHaveBeenCalledWith("Email Address does not exists!"))
  })

  it("test_form_validation", async () => {
    render(<MockResetPassword/>);
    const emailInput = screen.getByLabelText("Work Email Address")
    const submitButton = screen.getByRole("button", {name: "Reset Password"})

    fireEvent.change(emailInput, { target: { value: "" } })
    fireEvent.click(submitButton)

    await waitFor(() => expect(screen.getByText("Email address is required")).toBeInTheDocument())

    fireEvent.change(emailInput, { target: { value: "invalidEmail" } })

    await waitFor(() => expect(screen.getByText("Invalid email address")).toBeInTheDocument())

    fireEvent.click(submitButton)

    await waitFor(() => expect(screen.getByText("Invalid email address")).toBeInTheDocument())

  })
})