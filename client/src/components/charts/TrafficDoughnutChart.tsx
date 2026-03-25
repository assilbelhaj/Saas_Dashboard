import './chartSetup'
import { Doughnut } from 'react-chartjs-2'
import { useTheme } from '../../context/ThemeContext'

export function TrafficDoughnutChart({
  totals,
}: {
  totals: { direct: number; organic: number; referral: number; social: number }
}) {
  const { theme } = useTheme()

  const text = theme === 'dark' ? 'rgba(226,232,240,0.85)' : 'rgba(15,23,42,0.85)'

  const data = {
    labels: ['Direct', 'Organic', 'Referral', 'Social'],
    datasets: [
      {
        data: [totals.direct, totals.organic, totals.referral, totals.social],
        backgroundColor: ['rgba(59,130,246,0.85)', 'rgba(16,185,129,0.75)', 'rgba(148,163,184,0.7)', 'rgba(244,63,94,0.75)'],
        borderColor: theme === 'dark' ? 'rgba(2,6,23,0.85)' : 'rgba(248,250,252,0.9)',
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  }

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: { color: text, boxWidth: 10, usePointStyle: true, pointStyle: 'circle' },
      },
      tooltip: {
        backgroundColor: theme === 'dark' ? 'rgba(2,6,23,0.9)' : 'rgba(255,255,255,0.95)',
        titleColor: text,
        bodyColor: text,
        borderColor: theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)',
        borderWidth: 1,
        callbacks: {
          label: (item: any) => `${item.label}: ${Number(item.raw).toLocaleString()}`,
        },
      },
    },
    cutout: '62%',
  }

  return <Doughnut data={data} options={options} />
}

