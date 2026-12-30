
import { Calculator, Field, Select, money, useFields } from '../components/ui'

const platforms: Record<string, string> = {
  YouTube: '20', Instagram: '10', TikTok: '8', Twitch: '10'
}

const niches: Record<string, string> = {
  General: '1', Gaming: '0.9', Beauty: '1.15', Technology: '1.25', Finance: '1.5'
}

export default function Sponsorship() {
  const f = useFields({
    views: '', engagement: '', audience: '',
    platform: 'YouTube', niche: 'General',
    base: '20', mult: '1', typical: '3'
  })

  const views = f.num('views')
  const er = f.num('engagement', 100)
  const size = f.num('audience')
  const base = f.num('base')
  const mult = f.num('mult')
  const typical = f.num('typical', 100)

  let results: [string, string][] | null = null

  if (views && er !== null && size !== null && base !== null && mult !== null && typical) {
    const eng = Math.min(1.5, Math.max(0.75, er / typical))
    const aud = size >= 1e6 ? 1.2 : size >= 1e5 ? 1.1 : size >= 1e4 ? 1 : 0.9
    const mid = views / 1000 * base * mult * eng * aud

    results = [
      ['Suggested price range', `${money(mid * .75)} – ${money(mid * 1.25)}`],
      ['Midpoint price per 1,000 views', money(mid / views * 1000)],
      ['Your calculation', `${views} ÷ 1,000 × ${base} × ${mult} niche × ${eng.toFixed(2)} engagement × ${aud} audience`]
    ]
  }

  return <Calculator
    title="Sponsorship Rate Calculator"
    desc="Get a starting price range for a sponsored video or post."
    inputs={<>
      <Field label="Average views per video" {...f.field('views')} />
      <Field label="Engagement rate (%)" {...f.field('engagement', 100)} />
      <Field label="Audience size" {...f.field('audience')} />

      <Select label="Platform" value={f.values.platform} options={Object.keys(platforms)}
        onChange={v => { f.set('platform', v); f.set('base', platforms[v]) }} />

      <Select label="Niche" value={f.values.niche} options={Object.keys(niches)}
        onChange={v => { f.set('niche', v); f.set('mult', niches[v]) }} />

      <details>
        <summary className="cursor-pointer">Edit assumptions</summary>
        <div className="space-y-3 mt-3">
          <Field label="Base USD per 1,000 views" {...f.field('base')} />
          <Field label="Niche multiplier" {...f.field('mult')} />
          <Field label="Typical engagement rate (%)" {...f.field('typical', 100)} />
        </div>
      </details>
    </>}
    results={results}
    about={<>
      <p>Price = views ÷ 1,000 × base rate × niche × engagement × audience factor. The range is 25% either side of the midpoint.</p>

      <p>The engagement factor is your rate divided by the typical rate, limited to 0.75–1.5. The audience factor is 0.9 under 10,000, 1 from 10,000, 1.1 from 100,000 and 1.2 from 1 million.</p>

      <h2 className="mt-8 text-xl font-bold text-white">A worked example</h2>
      <p>Suppose a YouTube creator averages 50,000 views per video, has 20,000 followers and a 3% engagement rate. With the default YouTube base rate of $20 and General niche multiplier of 1, the estimated midpoint is $1,000, giving a suggested range of $750–$1,250.</p>

      <h2 className="mt-8 text-xl font-bold text-white">What affects sponsorship pricing?</h2>
      <p>Average views, audience demographics, engagement, content niche, production effort and campaign requirements can all affect a sponsorship quote. A smaller but highly relevant audience may be valuable to a brand.</p>

      <h2 className="mt-8 text-xl font-bold text-white">Understand the assumptions</h2>
      <p>All default rates and multipliers in this calculator are illustrative assumptions, not verified market averages. Adjust them using real offers and your own negotiation experience. Usage rights, exclusivity and additional deliverables may require separate fees.</p>

      <h2 className="mt-8 text-xl font-bold text-white">Frequently Asked Questions</h2>

      <h3 className="mt-5 font-bold text-white">1. How much should I charge for a sponsorship?</h3>
      <p>There is no universal rate. Consider average views, audience relevance, engagement, production work and the rights requested by the brand.</p>

      <h3 className="mt-5 font-bold text-white">2. Are followers or views more important?</h3>
      <p>Both matter, but average views often provide a more useful starting point for estimating the exposure a sponsored post may receive.</p>

      <h3 className="mt-5 font-bold text-white">3. Does engagement rate affect sponsorship prices?</h3>
      <p>Yes. Strong engagement may indicate an active audience and can support a higher quote, although brands also evaluate audience quality and campaign results.</p>

      <h3 className="mt-5 font-bold text-white">4. Should I charge extra for usage rights?</h3>
      <p>Often, yes. Allowing a brand to reuse your content in advertisements or other channels can require additional compensation. Agree on the duration, platforms and permitted uses in writing.</p>

      <h3 className="mt-5 font-bold text-white">5. Is this calculator showing guaranteed market rates?</h3>
      <p>No. It provides an illustrative starting estimate based on editable assumptions. Actual sponsorship prices depend on negotiations, campaign requirements and the creator's audience.</p>
    </>}
  />
}
