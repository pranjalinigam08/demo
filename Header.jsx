import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header(){
  const { pathname } = useLocation();
  return (
    <header className="bg-transparent py-4 border-b border-white/5">
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/src/assets/logo.png" alt="logo" className="h-10 w-10 rounded-md object-cover"/>
          <span className="font-semibold text-lg">GhostLogin</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link to="/features" className={`px-3 py-2 rounded ${pathname==='/features' ? 'bg-white/5' : 'hover:bg-white/3'}`}>Features</Link>
          <Link to="/about" className={`px-3 py-2 rounded ${pathname==='/about' ? 'bg-white/5' : 'hover:bg-white/3'}`}>About</Link>
          <a href="#demo" className="ml-2 px-3 py-2 rounded bg-green-300 text-slate-900">Try Demo</a>
        </nav>
      </div>
    </header>
  )
}
