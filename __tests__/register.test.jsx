import Register from "../pages/register";
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { useRouter } from 'next/router';
import "@testing-library/jest-dom"
import { displayErrorMessage } from "../lib/utils";
import api from "../lib/http";



jest.mock("js-cookie");
jest.mock("next/router", () => ({
  useRouter: jest.fn()
}))
const queryClient = new QueryClient();

const MockRegister = () => (
  <QueryClientProvider client={queryClient}>
    <Register />
  </QueryClientProvider>
)

const routerPush = jest.fn();
describe("Register", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      query: { path: "/setup-2fa", status: JSON.stringify(["1-completed"]) },
      push: routerPush,
    });
  })
  // Tests that the user is registered successfully and redirected to verify-email page. 
  it("test_register_user_successfully", async () => {
    jest.spyOn(api, "post").mockResolvedValueOnce({ data: { data: { id: "123" } }})

    render(<MockRegister />)
    const emailInput = screen.getByLabelText("Work Email Address")
    const passwordInput = screen.getByLabelText("Password")
    const firstNameInput = screen.getByLabelText("First Name")
    const lastNameInput = screen.getByLabelText("Last Name")
    const signInButton = screen.getByRole("button", { name: "Register" });
    
    fireEvent.change(emailInput, { target: { value: "test@gmail.com" } })
    fireEvent.change(passwordInput, { target: { value: "Boot-Strap0107" } })
    fireEvent.change(firstNameInput, { target: { value: "Test" } })
    fireEvent.change(lastNameInput, { target: { value: "User" } })
    fireEvent.submit(signInButton);
    
    await waitFor(() => expect(api.post).toHaveBeenCalledWith("auth/signup", {
      emailAddress: "test@gmail.com",
      password: "Boot-Strap0107",
      firstName: "Test",
      lastName: "User"
    }))
    expect(Cookies.set).toHaveBeenCalledWith("userId", "123")
    expect(routerPush).toHaveBeenCalledWith("/verify-email")
  })

  // Tests that submitting form with invalid data displays relevant error messages. 
  it("test_register_user_invalid_data", async () => {
    // Render component
    render(<MockRegister />)

    const emailInput = screen.getByLabelText("Work Email Address")
    const passwordInput = screen.getByLabelText("Password")
    const firstNameInput = screen.getByLabelText("First Name")
    const lastNameInput = screen.getByLabelText("Last Name")
    const signInButton = screen.getByRole("button", { name: "Register" });

    fireEvent.change(firstNameInput, { target: { value: "John123" } })
    fireEvent.change(lastNameInput, { target: { value: "Doe123" } })
    fireEvent.change(emailInput, { target: { value: "johndoe" } })
    fireEvent.change(passwordInput, { target: { value: "password" } })
    fireEvent.submit(signInButton)

    // Assert
    await waitFor(() => expect(screen.getByText("Invalid email")).toBeInTheDocument())
    expect(screen.getByText("Password must be at least 14 characters long")).toBeInTheDocument()
  })

    // Tests that submitting form with empty fields displays relevant error messages. 
  it("test_register_user_empty_fields", async () => {
    // Render component
    const { getByText } = render(<MockRegister />)
    const registerButton = getByText("Register");

    // Assert
    expect(registerButton).toHaveAttribute("disabled")
  })

  // Tests that error response from API displays error toast message. 
  it("test_register_user_api_error", async () => {
    // Mock useMutation hook
    const error = {
        response: {
            data: {
              validationErrors: [
                {
                    description: "Error message"
                }
            ]
            },
        },
    }
    jest.spyOn(api, "post").mockRejectedValueOnce(error);        

    // Render component
    const { getByLabelText, getByText } = render(<MockRegister />)
    fireEvent.change(getByLabelText("First Name"), { target: { value: "John" } })
    fireEvent.change(getByLabelText("Last Name"), { target: { value: "Doe" } })
    fireEvent.change(getByLabelText("Work Email Address"), { target: { value: "john.doe@example.com" } })
    fireEvent.change(getByLabelText("Password"), { target: { value: "Password123!@#" } })
    fireEvent.click(getByText("Register"))

    // Assert
    await waitFor(() => expect(displayErrorMessage(error)).toEqual("Error message"))
  })
})