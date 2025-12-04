import React, { useState } from 'react'
import RiskChart from './RiskChart'

export default function DemoPanel(){
  const [input, setInput] = useState('{
  "ip": "1.2.3.4",
  "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
  "timestamp": "2025-12-03T12:00:00Z",
  "success": false
}')
  const [result, setResult] = useState(null)

  async function analyze(){
    let parsed;
    try{ parsed = JSON.parse(input) }catch(e){ setResult({error: 'Invalid JSON: '+e.message}); return }

    // try backend first
    try{
      const resp = await fetch('/api/analyze', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify(parsed) })
      if(resp.ok){ const json = await resp.json(); setResult(json); return }
    }catch(e){ /* ignore and fallback */ }

    // fallback heuristics (same as demo)
    const warnings = [];
    let score = 0;
    if(!parsed.ip){ score += 20; warnings.push('no ip') }
    if(parsed.success === false){ score += 25; warnings.push('failed login') }
    if(parsed.userAgent && /bot|curl|spider/i.test(parsed.userAgent)){ score += 35; warnings.push('suspicious user-agent') }
    if(score>100) score=100;
    const action = score>60 ? 'block' : (score>30 ? 'challenge' : 'allow');
    setResult({ input: parsed, score, warnings, action, timestamp: new Date().toISOString() })
  }

  return (
    <section id="demo" className="mt-8">
      <h2 className="text-2xl font-semibold mb-3">Quick Demo</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <textarea className="bg-[rgba(255,255,255,0.03)] p-3 rounded min-h-[200px]" value={input} onChange={e=>setInput(e.target.value)} />
        <div>
          <div className="flex gap-2 mb-3">
            <button onClick={analyze} className="px-4 py-2 rounded bg-green-300 text-slate-900">Analyze</button>
            <button onClick={()=>{setInput(''); setResult(null)}} className="px-4 py-2 rounded border">Clear</button>
          </div>

          <div className="bg-[#04131a] p-3 rounded min-h-[120px]">
            {result ? (
              <div>
                {result.error ? <div className="text-red-400">{result.error}</div> : (
                  <div>
                    <pre className="text-sm">{JSON.stringify(result, null, 2)}</pre>
                    <RiskChart score={(result.score)||0} />
                  </div>
                )}
              </div>
            ) : <div className="text-white/60">Result will show here</div>}
          </div>
        </div>
      </div>
    </section>
  )
}
