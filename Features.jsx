import React from 'react'
import FeatureCard from '../components/FeatureCard'

export default function Features(){
  const items = [
    {t:'Real-time detection', d:'Stream login events and flag suspicious attempts.'},
    {t:'IP & Geo analysis', d:'Detect impossible travel and unusual geo patterns.'},
    {t:'Device fingerprinting', d:'Fingerprint consistency across sessions.'},
    {t:'Adaptive scoring', d:'Assign risk scores and tune thresholds.'},
    {t:'Alerting & webhooks', d:'Send alerts to Slack, PagerDuty or custom webhooks.'},
    {t:'Reports & dashboards', d:'Download CSV reports and visualize trends.'}
  ]
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-4">Features</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(i=> <FeatureCard key={i.t} title={i.t}>{i.d}</FeatureCard>)}
      </div>
    </div>
  )
}
