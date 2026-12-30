import { Calculator, Field, Select, money, useFields } from '../components/ui'
const platforms: Record<string, string> = { YouTube: '20', Instagram: '10', TikTok: '8', Twitch: '10' }
const niches: Record<string, string> = { General: '1', Gaming: '0.9', Beauty: '1.15', Technology: '1.25', Finance: '1.5' }
export default function Sponsorship() {
  const f = useFields({ views: '', engagement: '', audience: '', platform: 'YouTube', niche: 'General', base: '20', mult: '1', typical: '3' })
  const views = f.num('views'), er = f.num('engagement', 100), size = f.num('audience'), base = f.num('base'), mult = f.num('mult'), typical = f.num('typical', 100)
  let results: [string, string][] | null = null
  if (views && er !== null && size !== null && base !== null && mult !== null && typical) {
    const eng = Math.min(1.5, Math.max(0.75, er / typical))
    const aud = size >= 1e6 ? 1.2 : size >= 1e5 ? 1.1 : size >= 1e4 ? 1 : 0.9
    const mid = views / 1000 * base * mult * eng * aud
    results = [['Suggested price range', `${money(mid * .75)} – ${money(mid * 1.25)}`], ['Midpoint price per 1,000 views', money(mid / views * 1000)],
      ['Your calculation', `${views} ÷ 1,000 × ${base} × ${mult} niche × ${eng.toFixed(2)} engagement × ${aud} audience`]]
  }
  return <Calculator title="Sponsorship Rate Calculator" desc="Get a starting price range for a sponsored video or post."
    inputs={<>
      <Field label="Average views per video" {...f.field('views')} /><Field label="Engagement rate (%)" {...f.field('engagement', 100)} /><Field label="Audience size" {...f.field('audience')} />
      <Select label="Platform" value={f.values.platform} options={Object.keys(platforms)} onChange={v => { f.set('platform', v); f.set('base', platforms[v]) }} />
      <Select label="Niche" value={f.values.niche} options={Object.keys(niches)} onChange={v => { f.set('niche', v); f.set('mult', niches[v]) }} />
      <details><summary className="cursor-pointer">Edit assumptions</summary><div className="space-y-3 mt-3">
        <Field label="Base USD per 1,000 views" {...f.field('base')} /><Field label="Niche multiplier" {...f.field('mult')} /><Field label="Typical engagement rate (%)" {...f.field('typical', 100)} /></div></details>
    </>}
    results={results}
    about={<><p>Price = views ÷ 1,000 × base rate × niche × engagement × audience factor. The range is 25% either side.</p><p>The engagement factor is your rate divided by the typical rate, limited to 0.75–1.5. The audience factor is 0.9 under 10,000, 1 from 10,000, 1.1 from 100,000 and 1.2 from 1 million.</p><p>All default values are illustrative assumptions, not market data. Change them to match offers you actually see. Usage rights and exclusivity are not included.</p></>} />
}
