import React, { useEffect, useRef } from 'react'
import { Chart, ArcElement, Tooltip } from 'chart.js'
Chart.register(ArcElement, Tooltip)

export default function RiskChart({score=0}){
  const ref = useRef(null)
  useEffect(()=>{
    const ctx = ref.current.getContext('2d')
    let chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Risk','Safe'],
        datasets: [{ data: [score, 100-score], backgroundColor: ['#ef4444','#10b981'], hoverOffset: 6 }]
      },
      options: { plugins: { tooltip: { enabled: true } }, cutout: '70%' }
    })
    return ()=>chart.destroy()
  },[score])
  return <canvas ref={ref} className="w-40 h-40 mt-3" />
}
