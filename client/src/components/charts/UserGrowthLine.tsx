import './chartSetup'
import { Line } from 'react-chartjs-2'
import { useTheme } from '../../context/ThemeContext'

export function UserGrowthLine({
  labels,
  series,
}: {
  labels: string[]
  series: { newUsers: number[]; returningUsers: number[]; churnedUsers: number[] }
}) {
  const { theme } = useTheme()
  const text = theme === 'dark' ? 'rgba(226,232,240,0.85)' : 'rgba(15,23,42,0.85)'
  const grid = theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)'

  const data = {
    labels,
    datasets: [
      {
        label: 'New',
        data: series.newUsers,
        borderColor: 'rgba(59,130,246,1)',
        pointRadius: 0,
        borderWidth: 2,
        tension: 0.4,
      },
      {
        label: 'Returning',
        data: series.returningUsers,
        borderColor: 'rgba(16,185,129,1)',
        pointRadius: 0,
        borderWidth: 2,
        tension: 0.4,
      },
      {
        label: 'Churned',
        data: series.churnedUsers,
        borderColor: 'rgba(244,63,94,1)',
        pointRadius: 0,
        borderWidth: 2,
        tension: 0.4,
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
        labels: { color: text, usePointStyle: true, pointStyle: 'circle' },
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

  return <Line data={data} options={options} />
}

