import { Download, Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Navbar() {
  const [open, setOpen] = useState(false)
  return <header onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
    <div className="bar">
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Ayoub Gourstane home">
        <img src="/mark.svg" width="34" height="34" alt="" /> Ayoub<span>.</span>
      </a>
      <nav id="navigation" className={open ? 'open' : ''}>
        {['Projects', 'Experience', 'About', 'Contact'].map(label =>
          <a key={label} href={'#' + label.toLowerCase()} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="outline cv" href="/CV_Ayoub_Gourstane.pdf" download>Download CV <Download /></a>
      <button className="menu" aria-label="Toggle navigation" aria-expanded={open}
        aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}
