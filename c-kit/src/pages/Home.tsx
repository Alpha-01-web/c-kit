import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Page, ToolGrid, money } from '../components/ui'
import { categories, tools } from '../data'
const faq = [['Is C-Kit free?', 'Yes. The five tools are free and need no account.'], ['Are the results guaranteed?', 'No. They are estimates based on the numbers and assumptions you enter.'], ['Where does my data go?', 'Calculations run in your browser. The media kit text is saved in your browser only.']]
export default function Home() {
  const [views, setViews] = useState(100000)
  return <Page title="Creator tools" desc="Everything you need to grow as a creator: free calculators and a media kit generator.">
    <section className="grid gap-8 md:grid-cols-2 items-center py-8">
      <div><h1>Everything You Need to Grow as a Creator</h1><p className="my-5 text-slate-300">C-Kit helps you estimate income, price brand deals, measure engagement and present yourself to sponsors.</p><Link to="/tools" className="btn">Explore the tools</Link></div>
      <div className="card"><label className="font-semibold">Monthly views: {views.toLocaleString('en-US')}<input type="range" min={1000} max={2000000} step={1000} value={views} onChange={e => setViews(+e.target.value)} className="w-full my-4 accent-sky-400" /></label>
        <p className="text-4xl font-extrabold">{money(views / 1000 * 3)}</p><p className="text-sm text-slate-300">Example monthly estimate at a $3 RPM. Your RPM will differ.</p></div>
    </section>
    <h2>Featured tools</h2><ToolGrid items={tools} />
    <h2>Categories</h2><div className="flex flex-wrap gap-3">{categories.slice(1).map(c => <Link key={c} to={`/tools?category=${c}`} className="btn">{c}</Link>)}</div>
    <h2>Why C-Kit</h2><div className="grid gap-4 sm:grid-cols-3">{[['No sign-up', 'Open a tool and start typing.'], ['Visible formulas', 'See how every estimate is calculated.'], ['Runs in your browser', 'No paid service or external API needed.']].map(([a, b]) => <div key={a} className="card"><h3 className="font-extrabold">{a}</h3><p className="text-slate-300">{b}</p></div>)}</div>
    <h2>Questions</h2><div className="space-y-3">{faq.map(([q, a]) => <details key={q} className="card"><summary className="font-semibold cursor-pointer">{q}</summary><p className="mt-2 text-slate-300">{a}</p></details>)}</div>
  </Page>
}
