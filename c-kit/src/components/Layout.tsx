import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { tools } from '../data'
import Guide from './Guide'
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-5xl px-5">
    <header className="flex flex-wrap items-center justify-between gap-3 py-5 print:hidden"><Link to="/" className="text-2xl font-extrabold">C-Kit</Link>
      <nav className="flex flex-wrap gap-4">{[['/', 'Home'], ['/tools', 'All tools'], ['/about', 'About'], ['/contact', 'Contact']].map(([to, n]) => <NavLink key={to} to={to} end className={({ isActive }) => isActive ? 'text-sky-300 font-semibold' : ''}>{n}</NavLink>)}</nav></header>
    <main className="py-6">{children}<Guide /></main>
    <footer className="mt-12 border-t border-white/15 py-8 text-sm print:hidden"><div className="flex flex-wrap gap-4">{tools.map(t => <Link key={t.path} to={t.path}>{t.name}</Link>)}</div><div className="mt-4 flex flex-wrap gap-4">{[['/about', 'About'], ['/contact', 'Contact'], ['/privacy-policy', 'Privacy Policy'], ['/terms-of-service', 'Terms of Service']].map(([to, n]) => <Link key={to} to={to}>{n}</Link>)}</div><p className="mt-4 text-slate-400">C-Kit. Estimates are for planning only.</p></footer>
  </div>
}
