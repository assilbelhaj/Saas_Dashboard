import './chartSetup'
import { Line } from 'react-chartjs-2'
import { useTheme } from '../../context/ThemeContext'

export function Sparkline({ values }: { values: number[] }) {
  const { theme } = useTheme()
  const color = theme === 'dark' ? 'rgba(226,232,240,0.85)' : 'rgba(15,23,42,0.85)'

  const data = {
    labels: values.map((_, i) => String(i)),
    datasets: [
      {
        data: values,
        borderColor: color,
        pointRadius: 0,
        borderWidth: 2,
        tension: 0.4,
      },
    ],
  }

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
  }

  return <Line data={data} options={options} />
}

