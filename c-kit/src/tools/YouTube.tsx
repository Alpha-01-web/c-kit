
import { Calculator, Field, Select, money, useFields } from '../components/ui'

export default function YouTube() {
  const f = useFields({ views: '', rpm: '', currency: 'USD' })
  const views = f.num('views'), rpm = f.num('rpm'), c = f.values.currency
  const month = views !== null && rpm !== null ? views / 1000 * rpm : null

  return <Calculator
    title="YouTube Revenue Calculator"
    desc="Estimate YouTube earnings from monthly views and RPM."
    inputs={<>
      <Field label="Monthly views" {...f.field('views')} />
      <Field label="Estimated RPM" {...f.field('rpm')} />
      <Select label="Currency (no conversion)" value={c} options={['USD', 'EUR', 'GBP', 'CAD', 'AUD']} onChange={v => f.set('currency', v)} />
    </>}
    results={month === null ? null : [
      ['Estimated monthly earnings', money(month, c)],
      ['Estimated yearly earnings', money(month * 12, c)],
      ['Earnings per 1,000 views', money(rpm!, c)]
    ]}
    about={<>
      <p>Monthly earnings = (monthly views ÷ 1,000) × RPM. Yearly is 12 times that.</p>
      <p>RPM is your revenue per 1,000 views, shown in YouTube Studio analytics. It changes with audience, season and topic, so this is an estimate, not guaranteed income.</p>

      <h2 className="mt-8 text-xl font-bold text-white">A worked example</h2>
      <p>A channel with 80,000 monthly views and an RPM of 2.50 earns about 80 × 2.50 = 200 per month, or 2,400 per year.</p>

      <h2 className="mt-8 text-xl font-bold text-white">RPM is not CPM</h2>
      <p>CPM describes what advertisers pay per 1,000 ad impressions. RPM is what you receive per 1,000 views after YouTube's revenue share.</p>

      <h2 className="mt-8 text-xl font-bold text-white">Make the estimate more realistic</h2>
      <p>Try a low, typical and high RPM instead of one figure. Calculate Shorts and long videos separately, and expect seasonal changes.</p>

      <h2 className="mt-8 text-xl font-bold text-white">Frequently Asked Questions</h2>

      <h3 className="mt-5 font-bold text-white">1. How much does YouTube pay for 1,000 views?</h3>
      <p>There is no fixed payment. Earnings depend on RPM, audience location, content category and advertiser demand.</p>

      <h3 className="mt-5 font-bold text-white">2. Does YouTube pay for Shorts views?</h3>
      <p>Eligible creators can earn revenue from Shorts through YouTube's Shorts monetization system. Shorts revenue is calculated differently from long-form video advertising.</p>

      <h3 className="mt-5 font-bold text-white">3. Why does my YouTube RPM change?</h3>
      <p>RPM changes with audience location, season, advertiser demand, video topic and monetized views.</p>

      <h3 className="mt-5 font-bold text-white">4. When does YouTube pay creators?</h3>
      <p>YouTube earnings are generally paid monthly through AdSense for YouTube, subject to payment thresholds and account requirements.</p>

      <h3 className="mt-5 font-bold text-white">5. Is YouTube income guaranteed?</h3>
      <p>No. This calculator provides an estimate, not a promise of income. Actual earnings vary, and monetization eligibility is required for advertising revenue.</p>
    </>}
  />
}
