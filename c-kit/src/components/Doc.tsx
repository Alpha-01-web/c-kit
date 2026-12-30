import { Link } from 'react-router-dom'
import { Page } from './ui'

export default function Doc({ title, desc, note, sections }: { title: string; desc: string; note?: string; sections: [string, string][] }) {
  return <Page title={title} desc={desc}>
    <article className="max-w-2xl"><h1>{title}</h1>{note && <p className="mt-3 text-sky-200">{note}</p>}
      {sections.map(([h, p]) => <section key={h}><h2>{h}</h2><p className="text-slate-300 leading-relaxed">{p}</p></section>)}
      <Link to="/contact" className="btn mt-8">Go to the contact page</Link></article>
  </Page>
}
