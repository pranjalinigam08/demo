import React from 'react'

export default function FeatureCard({title, children}){
  return (
    <div className="bg-[rgba(255,255,255,0.03)] p-4 rounded-lg shadow-md">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-white/80">{children}</p>
    </div>
  )
}
