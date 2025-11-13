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
  TimeScale,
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
  Filler,
  TimeScale
)

interface LineProps {
  data: ChartData<"line">
}

export default function LineChart({ data }: LineProps) {
  const options: ChartOptions<"line"> = {
    plugins: {
      title: {
        display: true,
        text: "",
      },
      legend: {
        display: false,
        position: "bottom",
      },
      tooltip: {
        enabled: true,
        callbacks: {
          title: () => "Total API Calls",
          label: (item) => item.parsed.y + "%",
        },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        display: true,
        title: {
          display: false,
        },
        grid: {
          display: false,
          drawTicks: true,
        },
      },
      y: {
        beginAtZero: true,
        title: {
          text: "Value",
        },
        min: 0,
        ticks: {
          stepSize: 12.5,
          callback: function (value, index) {
            return index % 2 === 0
              ? this.getLabelForValue(Number(value)) + "%"
              : ""
          },
        },
      },
    },
  }

  // Check if data is empty and display a message if so
  if (data?.datasets[0].data && data?.datasets[0].data.length === 0) {
    if (options.plugins && options.plugins.title) {
      options.plugins.title.text = "Nothing to see here yet!"
    }
  }
  return (
    <div>
      <Line style={{ height: "400px" }} data={data} options={options} />
    </div>
  )
}
