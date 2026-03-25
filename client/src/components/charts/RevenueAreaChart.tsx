import './chartSetup'
import { Line } from 'react-chartjs-2'
import { useTheme } from '../../context/ThemeContext'

export function RevenueAreaChart({ labels, values }: { labels: string[]; values: number[] }) {
  const { theme } = useTheme()

  const text = theme === 'dark' ? 'rgba(226,232,240,0.85)' : 'rgba(15,23,42,0.85)'
  const grid = theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)'

  const data = {
    labels,
    datasets: [
      {
        label: 'Revenue',
        data: values,
        borderColor: 'rgba(59,130,246,1)',
        pointRadius: 0,
        borderWidth: 2,
        tension: 0.38,
        fill: true,
        backgroundColor: (ctx: any) => {
          const chart = ctx.chart
          const { ctx: c, chartArea } = chart
          if (!chartArea) return 'rgba(59,130,246,0.15)'
          const g = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom)
          g.addColorStop(0, 'rgba(59,130,246,0.35)')
          g.addColorStop(1, 'rgba(59,130,246,0)')
          return g
        },
      },
    ],
  }

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        backgroundColor: theme === 'dark' ? 'rgba(2,6,23,0.9)' : 'rgba(255,255,255,0.95)',
        titleColor: text,
        bodyColor: text,
        borderColor: theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)',
        borderWidth: 1,
        displayColors: false,
        callbacks: {
          label: (item: any) => `$${Number(item.raw).toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: text },
        grid: { color: grid },
      },
      y: {
        ticks: { color: text },
        grid: { color: grid },
      },
    },
  }

  return <Line data={data} options={options} />
}

