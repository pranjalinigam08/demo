import React from 'react'
import DemoPanel from '../components/DemoPanel'

export default function Home(){
  return (
    <div>
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-4xl font-bold mb-3">GhostLogin Detector</h1>
          <p className="text-white/80 mb-4">Detect suspicious login behavior with pattern analysis and real-time alerts.</p>
          <a href="/features" className="inline-block px-4 py-2 rounded bg-white/5">See Features</a>
        </div>
        <div>
          <img src="/src/assets/hero.jpg" alt="hero" className="rounded shadow-lg" />
        </div>
      </section>

      <DemoPanel />
    </div>
  )
}
