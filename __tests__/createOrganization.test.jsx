import CreateOrganization from "../pages/create-organization";
import MockComponentWrapper from "../components/layouts/MockComponentWrapper"
import '@testing-library/jest-dom'
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import { displayErrorMessage } from "../lib/utils";
import api from "../lib/http"




const MockCreateOrganization = () => (
  <MockComponentWrapper comp={<CreateOrganization />} />
)
jest.mock("../lib/http")
jest.mock("js-cookie");
jest.mock("next/router", () => ({
useRouter: jest.fn()
}))
const mockError = {
    response: {
        data: {
            validationErrors: [
                {
                    description: "Error creating organization"
                }
            ]
        },
    },
}
const mockData = {
    data: {
        data: {
            id: "1234",
            name: "The Co",
            website: "app.theco.com",
            size: "1-49"
        }
    }
}
const routerPush = jest.fn();
describe("CreateOrganization", () => {
    beforeEach(() => {
        useRouter.mockReturnValue({
            query: { path: "/setup-2fa", skipped: true,  status: JSON.stringify(["1-completed"]) },
            push: routerPush,
        });
    })
    afterEach(() => {
        jest.resetAllMocks();
    })
  // Tests that submitting valid form data successfully creates organization and redirects to appropriate page.
  it("test_submitting_valid_form_data_successfully_creates_organization_and_redirects_to_appropriate_page", async () => {
    api.post.mockResolvedValue(mockData)
    // Render component
    render(<MockCreateOrganization />)

    // Fill out form
    const companyNameInput = screen.getByLabelText("Your company name")
    const companyWebsiteInput = screen.getByLabelText("Company's website")
    const companySizeOption = screen.getByText("1-49")
    fireEvent.change(companyNameInput, { target: { value:  "Test Company"} })
    fireEvent.change(companyWebsiteInput, { target: { value: "https://www.testcompany.com" } })
    fireEvent.click(companySizeOption)

    // Submit form
    const createOrganizationButton = screen.getByRole("button", {
        name: "Create Organization",
    })
    fireEvent.submit(createOrganizationButton)

    // Assert API call is made with correct payload
    await waitFor(() => expect(api.post).toHaveBeenCalledWith("organization",{
        name: "Test Company",
        website: "https://www.testcompany.com",
        size: "1-49",
    }) )
    

    expect(Cookies.set).toHaveBeenCalledWith("c1-orgId", "1234");
    // Assert router push is called with correct path
    expect(routerPush).toHaveBeenCalledWith(
        `/organization-created?path=/setup-2fa&skipped=true&status=${JSON.stringify(["1-completed"])}`
    )
  })

  it("test_testing_error_handling_for_unsuccessful_API_call", async () => {
    api.post.mockRejectedValue(mockError)
    render(<MockCreateOrganization />)

    const companyNameInput = screen.getByLabelText("Your company name")
    const companyWebsiteInput = screen.getByLabelText("Company's website")
    const companySizeOption = screen.getByText("1-49")
    fireEvent.change(companyNameInput, { target: { value:  "Test Company"} })
    fireEvent.change(companyWebsiteInput, { target: { value: "https://www.testcompany.com" } })
    fireEvent.click(companySizeOption)

    // Submit form
    const createOrganizationButton = screen.getByRole("button", {
        name: "Create Organization",
    })
    fireEvent.submit(createOrganizationButton)

    await waitFor(() => expect(api.post).toHaveBeenCalledWith("organization", {
        name: "Test Company",
        website: "https://www.testcompany.com",
        size: "1-49",
    }))
    expect(displayErrorMessage(mockError)).toEqual("Error creating organization")
  })

  it("test_submitting_form_with_missing_required_fields_displays_error_message", async () => {
    api.post.mockResolvedValue(mockData)
    render(<MockCreateOrganization />)

    // Submit form
    const createOrganizationButton = screen.getByRole("button", {
        name: "Create Organization",
    })
    fireEvent.submit(createOrganizationButton)

    expect(await screen.findByText("Please enter company name")).toBeInTheDocument();
    expect(screen.getByText("Please enter company website")).toBeInTheDocument();
    expect(api.post).not.toHaveBeenCalled();
  })
})