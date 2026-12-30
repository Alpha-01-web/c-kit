import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Field, Page, Select, ToolGrid } from '../components/ui'
import { categories, tools } from '../data'
export default function Tools() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const category = params.get('category') ?? 'All'
  const found = tools.filter(t => (category === 'All' || t.category === category) && `${t.name} ${t.text}`.toLowerCase().includes(query.trim().toLowerCase()))
  return <Page title="All tools" desc="Search and filter every C-Kit creator tool.">
    <h1>All tools</h1><div className="my-6 grid gap-4 sm:grid-cols-2"><Field label="Search tools" type="search" value={query} onChange={setQuery} /><Select label="Category" value={category} options={categories} onChange={c => setParams(c === 'All' ? {} : { category: c })} /></div>
    {found.length ? <ToolGrid items={found} /> : <p className="card">No tool matches. Try another word or choose the All category.</p>}
  </Page>
}
