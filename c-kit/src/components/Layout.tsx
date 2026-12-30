
import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Sparkles, Layers3 } from 'lucide-react'
import { tools } from '../data'
import Guide from './Guide'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell mx-auto max-w-6xl px-5">
      <header className="site-header print:hidden">
        <Link to="/" className="brand">
          <span className="brand-icon"><Layers3 size={21} /></span>
          <span>C<span className="brand-accent">-</span>Kit</span>
          <span className="brand-tag">CREATOR TOOLS</span>
        </Link>

        <nav className="main-nav">
          {[
            ['/', 'Home'],
            ['/tools', 'Explore tools'],
            ['/about', 'About'],
            ['/contact', 'Contact'],
          ].map(([to, name]) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {name}
            </NavLink>
          ))}
        </nav>

        <Link to="/tools" className="header-cta">
          Explore <ArrowUpRight size={16} />
        </Link>
      </header>

      <main className="main-content">
        {children}
        <Guide />
      </main>

      <footer className="site-footer print:hidden">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <span className="brand-icon"><Layers3 size={20} /></span>
              <span>C<span className="brand-accent">-</span>Kit</span>
            </Link>
            <p>Tools that help creators turn ideas into growth.</p>
            <span className="footer-note"><Sparkles size={14} /> BUILT FOR CREATORS</span>
          </div>

          <div className="footer-column">
            <h3>TOOLS</h3>
            {tools.map(t => (
              <Link key={t.path} to={t.path}>{t.name}</Link>
            ))}
          </div>

          <div className="footer-column">
            <h3>COMPANY</h3>
            <Link to="/about">About us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy-policy">Privacy policy</Link>
            <Link to="/terms-of-service">Terms of service</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} C-Kit. All rights reserved.</span>
          <span>Estimates are for planning purposes only.</span>
        </div>
      </footer>
    </div>
  )
}
