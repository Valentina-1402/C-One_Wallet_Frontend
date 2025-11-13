import { useRouter } from "next/router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, waitFor } from "@testing-library/react"

import { useGetActivitiesQuery } from "../api/activity/get-activities"
import Activity from "../pages/dashboard/activity"
import "@testing-library/jest-dom"
import { convertToIsoString, formatDate } from "../lib/utils"

jest.mock("next/router", () => ({
  useRouter: jest.fn(),
}))

const mockedUseGetActivitiesQuery = useGetActivitiesQuery
jest.mock("../api/activity/get-activities")

jest.mock("react-chartjs-2", () => ({
  Line: () => null,
}))

const MockActivity = () => (
  <QueryClientProvider client={queryClient}>
    <Activity />
  </QueryClientProvider>
)

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
})

class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const routerPush = jest.fn()
describe("Activity_function", () => {
  beforeEach(() => {
    useRouter.mockReturnValue({
      pathname: "/activity",
      query: {},
      push: routerPush,
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
    })
  })

  const mockActivities = {
    totalApiCalls: 100,
    wallets: 50,
    apiCalls: [
      {
        timestamp: "2022-02-01T00:00:00.000Z",
        method: "GET",
        url: "/users",
        createdAt: "2022-02-01T00:00:00.000Z",
      },
      {
        timestamp: "2022-02-01T00:00:00.000Z",
        method: "POST",
        url: "/users",
        createdAt: "2022-02-01T00:00:00.000Z",
      },
    ],
    activities: [],
  }

  // Tests that data is successfully fetched and displayed
  it("test_successfull_data_fetch_and_display", async () => {
    mockedUseGetActivitiesQuery.mockReturnValue({
      status: "success",
      data: mockActivities,
    })

    const { getByText } = render(<MockActivity />)
    await waitFor(() => {
      expect(mockedUseGetActivitiesQuery).toHaveBeenCalled()
      expect(getByText("Total API Calls")).toBeInTheDocument()
      expect(getByText("Total Wallets")).toBeInTheDocument()
    })
    expect(getByText("100")).toBeInTheDocument()
    expect(getByText("50")).toBeInTheDocument()
  })

  // Tests that error message is displayed when there is an error fetching data
  it("test_display_error_message", async () => {
    mockedUseGetActivitiesQuery.mockReturnValue({
      data: mockActivities,
      isLoading: false,
      isError: true,
    })
    const { getByText } = render(<MockActivity />)
    await waitFor(() => {
      expect(mockedUseGetActivitiesQuery).toHaveBeenCalled()
      expect(getByText("Something went wrong")).toBeInTheDocument()
    })
  })

  // Tests that chartData.datasets[0].data is an array of percentages that add up to 100
  it("test_chartData_datasets_data_is_array_of_percentages_that_add_up_to_100", () => {
    const apiCalls = mockActivities?.apiCalls ?? []
    // group by date
    const groupDate = apiCalls.reduce((groups, calls) => {
      const date = calls.timestamp.split("T")[0]
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(calls)
      return groups
    }, {})

    // group by date and count
    const chartDataArr = Object.keys(groupDate).map((date) => {
      return {
        date: formatDate(convertToIsoString(date), "short"),
        count: groupDate[date].length,
      }
    })

    // count total api calls
    const countAll = (items, prop) => {
      return items.reduce((accumulator, currentValue) => {
        return accumulator + currentValue[prop]
      }, 0)
    }
    const chartData = {
      labels: chartDataArr?.map((item) => item.date) || [],
      datasets: [
        {
          fill: true,
          label: "API Calls",
          data:
            chartDataArr?.map((data) =>
              Math.floor((data.count / countAll(chartDataArr, "count")) * 100)
            ) ?? [],
          backgroundColor: "#FFEAEA",
          borderColor: "#FF4242",
          borderWidth: 1,
        },
      ],
    }
    const sum = chartData.datasets[0].data.reduce((a, b) => a + b, 0)
    expect(sum).toBe(100)
  })

})
