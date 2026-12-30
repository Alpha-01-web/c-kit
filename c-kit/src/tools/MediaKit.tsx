import { useEffect, useState } from 'react'
import { Field, Page } from '../components/ui'
const labels = { name: 'Creator name', platforms: 'Social media platforms', followers: 'Followers', views: 'Average views', engagement: 'Engagement rate (%)', niche: 'Niche', contact: 'Contact information', bio: 'Biography', packages: 'Collaboration packages (one per line)' }
type Key = keyof typeof labels
const blank = Object.fromEntries(Object.keys(labels).map(k => [k, ''])) as Record<Key, string>
function load() { try { return { ...blank, ...JSON.parse(localStorage.getItem('ckit-kit') ?? '{}') } as Record<Key, string> } catch { return blank } }
export default function MediaKit() {
  const [d, setD] = useState(load)
  const [photo, setPhoto] = useState(''), [error, setError] = useState('')
  useEffect(() => { try { localStorage.setItem('ckit-kit', JSON.stringify(d)) } catch { /* storage unavailable */ } }, [d])
  const upload = (file?: File) => {
    if (!file) return
    if (!file.type.startsWith('image/') || file.size > 5e6) return setError('Choose an image under 5 MB.')
    const r = new FileReader(); r.onload = () => { setPhoto(String(r.result)); setError('') }; r.onerror = () => setError('That file could not be read.'); r.readAsDataURL(file)
  }
  const stats = (['followers', 'views', 'engagement'] as Key[]).filter(k => d[k])
  return <Page title="Media Kit Generator" desc="Create a creator media kit and save it as a PDF.">
    <h1 className="print:hidden mb-6">Media Kit Generator</h1>
    <div className="grid gap-5 lg:grid-cols-2 items-start">
      <div className="card space-y-3 print:hidden">
        <label className="block text-sm font-semibold">Profile picture<input className="input" type="file" accept="image/*" onChange={e => upload(e.target.files?.[0])} /></label>
        {error && <p role="alert" className="text-rose-300">{error}</p>}
        {(Object.keys(labels) as Key[]).map(k => k === 'bio' || k === 'packages'
          ? <label key={k} className="block text-sm font-semibold">{labels[k]}<textarea className="input" rows={3} maxLength={500} value={d[k]} onChange={e => setD({ ...d, [k]: e.target.value })} /></label>
          : <Field key={k} label={labels[k]} type={['followers', 'views', 'engagement'].includes(k) ? 'number' : 'text'} value={d[k]} onChange={v => !v.startsWith('-') && setD({ ...d, [k]: v })} />)}
        <button className="btn" disabled={!d.name.trim()} onClick={() => window.print()}>Print or save as PDF</button>
        <button className="ml-3 underline" onClick={() => { setD(blank); setPhoto('') }}>Clear form</button>
        <p className="text-xs text-slate-300">Enter a name to enable export. Text is saved in this browser; the photo is not.</p>
      </div>
      <section className="rounded-2xl bg-white p-8 text-slate-900 break-words" aria-label="Media kit preview">
        {!d.name.trim() ? <p>Your media kit appears here once you enter a name.</p> : <>
          {photo && <img src={photo} alt={d.name} className="h-24 w-24 rounded-full object-cover mb-4" />}
          <p className="text-3xl font-extrabold text-blue-800">{d.name}</p>
          <p>{[d.niche, d.platforms].filter(Boolean).join(' | ')}</p>
          <p className="mt-4 whitespace-pre-line">{d.bio}</p>
          <dl className="my-6 flex flex-wrap gap-6">{stats.map(k => <div key={k}><dt className="text-sm">{labels[k]}</dt><dd className="text-2xl font-extrabold">{Number(d[k]).toLocaleString('en-US')}</dd></div>)}</dl>
          {d.packages && <><p className="font-extrabold">Collaboration packages</p><p className="whitespace-pre-line">{d.packages}</p></>}
          {d.contact && <p className="mt-6 border-t pt-4 font-semibold">{d.contact}</p>}
        </>}
      </section>
    </div>
  </Page>
}
