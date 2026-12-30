import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { tools } from '../data'

export function Page({ title, desc, children }: { title: string; desc: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${title} | C-Kit`
    const set = (q: string, v: string) => document.querySelector(q)?.setAttribute('content', v)
    set('meta[name="description"]', desc); set('meta[property="og:title"]', title); set('meta[property="og:description"]', desc)
    window.scrollTo(0, 0)
  }, [title, desc])
  return <>{children}</>
}

export function ToolGrid({ items }: { items: typeof tools }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(t =>
    <Link key={t.path} to={t.path} className="card"><t.icon className="text-sky-400" aria-hidden />
      <h3 className="mt-3 font-extrabold">{t.name}</h3><p className="text-sm text-slate-300">{t.text}</p></Link>)}</div>
}

export function useFields<K extends string>(init: Record<K, string>) {
  const [values, setValues] = useState(init)
  const set = (k: K, v: string) => setValues(p => ({ ...p, [k]: v }))
  const num = (k: K, max = Infinity) => {
    const n = Number(values[k])
    return values[k] !== '' && n >= 0 && n <= max ? n : null
  }
  const field = (k: K, max?: number) => ({ value: values[k], max, onChange: (v: string) => set(k, v),
    error: values[k] !== '' && num(k, max) === null ? (max ? `Enter a number from 0 to ${max}.` : 'Enter 0 or more.') : '' })
  return { values, set, num, field }
}

export function Field({ label, value, onChange, error, max, type = 'number' }:
  { label: string; value: string; onChange: (v: string) => void; error?: string; max?: number; type?: string }) {
  return <label className="block text-sm font-semibold">{label}
    <input className="input" type={type} min={0} max={max} step="any" value={value} aria-invalid={!!error} onChange={e => onChange(e.target.value)} />
    {error && <span role="alert" className="text-rose-300">{error}</span>}</label>
}

export function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return <label className="block text-sm font-semibold">{label}
    <select className="input" value={value} onChange={e => onChange(e.target.value)}>{options.map(o => <option key={o}>{o}</option>)}</select></label>
}

export const money = (n: number, currency = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(n)

export function Calculator({ title, desc, inputs, results, about }:
  { title: string; desc: string; inputs: ReactNode; results: [string, string][] | null; about: ReactNode }) {
  return <Page title={title} desc={desc}>
    <h1>{title}</h1><p className="mt-2 mb-8 text-slate-300">{desc}</p>
    <div className="grid gap-5 md:grid-cols-2 items-start">
      <div className="card space-y-4">{inputs}</div>
      <section className="card !bg-blue-600/25" aria-live="polite" aria-label="Results">
        {results ? <dl className="space-y-4">{results.map(([k, v]) => <div key={k}><dt className="text-sm text-sky-200">{k}</dt><dd className="text-2xl font-extrabold break-words">{v}</dd></div>)}</dl>
          : <p>Fill in the required fields with valid numbers to see your estimate.</p>}
      </section>
    </div>
    <article className="max-w-2xl text-slate-300"><h2 className="text-white">How this works</h2>{about}</article>
  </Page>
}
