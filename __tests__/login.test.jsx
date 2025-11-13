import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Login from "../pages/login";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import '@testing-library/jest-dom'
import { displayErrorMessage } from "../lib/utils";
import Cookies from "js-cookie";
import { useRouter } from "next/router"
import api from "../lib/http"

jest.mock("../lib/http")
jest.mock("js-cookie");
jest.mock('next/router', () => ({
  useRouter: jest.fn()
}))
const email = "test@gmail.com";
const password = "1234"
const queryClient = new QueryClient();
const MockLogin = () => (
  <QueryClientProvider client={queryClient}>
    <Login />
  </QueryClientProvider>
)
const routerPush = jest.fn();
describe("Login", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      query: {},
      push: routerPush,
    });
  })
  it("should render login form", () => {
    render(
      <MockLogin />
    )
    const emailInput = screen.getByLabelText("Work Email Address");
    expect(emailInput).toBeInTheDocument();

    const passwordInput = screen.getByLabelText("Password");
    expect(passwordInput).toBeInTheDocument();

    const submitButton = screen.getByText("Sign in");
    expect(submitButton).toBeInTheDocument();
  })

  it("user can log in with valid credentials", async () => {
    const mockData = {
      data: {
          data: {
              accessToken: "mockToken",
              userId: "1234"
          }
      }
    }
    api.post.mockResolvedValue(mockData)
    render (<MockLogin />);
    const emailInput = screen.getByLabelText("Work Email Address");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByText("Sign in");

    fireEvent.change(emailInput, { target: { value: email } });
    fireEvent.change(passwordInput, { target: { value: password } });
    fireEvent.click(submitButton)
    
    await waitFor(() => expect(api.post).toHaveBeenCalledWith("auth/login", { email, password }))
  })

  // Tests that successful login opens the verify sign in modal if 2fa is enabled
  it("test_successful_login_opens_dialog_if_2fa_is_enabled", async () => {
    const mockData = {
      data: {
          data: {
              accessToken: "mockToken",
              userId: "1234",
              twoFaEnabled: true
          }
      }
    }
    api.post.mockResolvedValue(mockData)
    render (<MockLogin />);
    const emailInput = screen.getByLabelText("Work Email Address")
    const passwordInput = screen.getByLabelText("Password")
    const submitButton = screen.getByText("Sign in")

    fireEvent.change(emailInput, { target: { value: email } })
    fireEvent.change(passwordInput, { target: { value: password } })
    fireEvent.click(submitButton)

    await waitFor(() => {
        expect(screen.getByText("Verify Sign In")).toBeInTheDocument()
    }) 
  })

  // Tests that the correct token and user id is stored in local storage. 
  it("test_correct_token_storage_userid_storage", async () => {
    const mockData = {
        data: {
            data: {
                accessToken: "mockToken",
                userId: "1234"
            }
        }
    }
    api.post.mockResolvedValue(mockData)
    render(<MockLogin />)
    const emailInput = screen.getByLabelText("Work Email Address")
    const passwordInput = screen.getByLabelText("Password")
    const submitButton = screen.getByText("Sign in")
    fireEvent.change(emailInput, { target: { value: email } })
    fireEvent.change(passwordInput, { target: { value: password } })
    fireEvent.click(submitButton)
    await waitFor(() => {
      expect(Cookies.set).toHaveBeenCalledWith("token", "mockToken")
      expect(Cookies.set).toHaveBeenCalledWith("userId", "1234")
    });
  })

  // Tests that entering an invalid email or password displays an error toast. 
  it("test_invalid_email_password_displays_error_toast", async () => {
    const mockError = {
        response: {
            data: {
                validationErrors: [
                    {
                        description: "Invalid email or password"
                    }
                ]
            }
        }
    }
    api.post.mockRejectedValue(mockError)
    render(<MockLogin />)
    const emailInput = screen.getByLabelText("Work Email Address")
    const passwordInput = screen.getByLabelText("Password")
    const submitButton = screen.getByText("Sign in")
    fireEvent.change(emailInput, { target: { value: email } })
    fireEvent.change(passwordInput, { target: { value: password } })
    fireEvent.click(submitButton)
    await waitFor(() => expect(displayErrorMessage(mockError)).toEqual("Invalid email or password"));
  })

  it("test_input_field_validation", async () => {
    render(<MockLogin />);
    const emailInput = screen.getByLabelText("Work Email Address")
    const passwordInput = screen.getByLabelText("Password")
    const submitButton = screen.getByText("Sign in")

    fireEvent.blur(emailInput, { target: { value: "odey" } })
    fireEvent.blur(passwordInput, { target: { value: "" } })

    await waitFor(() => {
      expect(screen.getByText("Invalid email")).toBeInTheDocument();
      expect(screen.getByText("Password is required")).toBeInTheDocument();
    });

    fireEvent.change(emailInput, { target: { value: "odey" } })
    fireEvent.change(passwordInput, { target: { value: "" } })
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Invalid email")).toBeInTheDocument();
      expect(screen.getByText("Password is required")).toBeInTheDocument();
    });

    fireEvent.change(emailInput, { target: { value: "" } })
    fireEvent.change(passwordInput, { target: { value: "" } })
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Email is required")).toBeInTheDocument();
      expect(screen.getByText("Password is required")).toBeInTheDocument();
    });

  })
})