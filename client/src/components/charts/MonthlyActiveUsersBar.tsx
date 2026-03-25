import './chartSetup'
import { Bar } from 'react-chartjs-2'
import { useTheme } from '../../context/ThemeContext'

export function MonthlyActiveUsersBar({
  thisYear,
  lastYear,
}: {
  thisYear: Array<{ label: string; value: number }>
  lastYear: Array<{ label: string; value: number }>
}) {
  const { theme } = useTheme()
  const text = theme === 'dark' ? 'rgba(226,232,240,0.85)' : 'rgba(15,23,42,0.85)'
  const grid = theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)'

  const labels = thisYear.map((x) => x.label)

  const data = {
    labels,
    datasets: [
      {
        label: 'This year',
        data: thisYear.map((x) => x.value),
        backgroundColor: 'rgba(59,130,246,0.55)',
        borderColor: 'rgba(59,130,246,0.95)',
        borderWidth: 1,
        borderRadius: 10,
      },
      {
        label: 'Last year',
        data: lastYear.map((x) => x.value),
        backgroundColor: 'rgba(148,163,184,0.35)',
        borderColor: 'rgba(148,163,184,0.75)',
        borderWidth: 1,
        borderRadius: 10,
      },
    ],
  }

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: { color: text, usePointStyle: true, pointStyle: 'rectRounded' },
      },
      tooltip: {
        backgroundColor: theme === 'dark' ? 'rgba(2,6,23,0.9)' : 'rgba(255,255,255,0.95)',
        titleColor: text,
        bodyColor: text,
        borderColor: theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)',
        borderWidth: 1,
      },
    },
    scales: {
      x: { ticks: { color: text }, grid: { color: grid } },
      y: { ticks: { color: text }, grid: { color: grid } },
    },
  }

  return <Bar data={data} options={options} />
}

