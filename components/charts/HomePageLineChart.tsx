import React from "react"
import {
  CategoryScale,
  ChartData,
  Chart as ChartJS,
  ChartOptions,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
} from "chart.js"
import { Line } from "react-chartjs-2"

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

export const options: ChartOptions<"line"> = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: false,
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
        color: "#101010",
        font: {
          size: 14.7,
          weight: "500",
        },
        padding: 12,
      },
    },
    y: {
      grid: {
        lineWidth: 1.8,
        color: "#E8E8E8",
      },
      beginAtZero: true,
      title: {
        text: "Value",
      },
      min: 0,
      ticks: {
        stepSize: 25,
        callback: function (value, index) {
          return index % 2 === 0
            ? "₦" +
                this.getLabelForValue(Number(value)) +
                `${+this.getLabelForValue(Number(value)) > 0 ? "M" : ""}`
            : ""
        },
        color: "#101010",
        font: {
          size: 14.7,
          weight: "500",
        },
      },
    },
  },
}

const labels = ["January", "February", "March", "April", "May", "June", "July"]

export const data: ChartData<"line"> = {
  labels,
  datasets: [
    {
      fill: true,
      label: "Dataset 1",
      data: [0, 50, 100, 200, 120, 100, 150],
      backgroundColor: "#FFEAEA",
      borderColor: "#FF4242",
      borderWidth: 1.5,
      pointBackgroundColor: "#FF4242",
      pointRadius: 4,
    },
  ],
}

export function HomePageLineChart() {
  return <Line style={{ height: "200px" }} options={options} data={data} />
}
