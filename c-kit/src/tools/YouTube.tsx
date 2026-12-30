import { Calculator, Field, Select, money, useFields } from '../components/ui'
export default function YouTube() {
  const f = useFields({ views: '', rpm: '', currency: 'USD' })
  const views = f.num('views'), rpm = f.num('rpm'), c = f.values.currency
  const month = views !== null && rpm !== null ? views / 1000 * rpm : null
  return <Calculator title="YouTube Revenue Calculator" desc="Estimate YouTube earnings from monthly views and RPM."
    inputs={<><Field label="Monthly views" {...f.field('views')} /><Field label="Estimated RPM" {...f.field('rpm')} />
      <Select label="Currency (no conversion)" value={c} options={['USD', 'EUR', 'GBP', 'CAD', 'AUD']} onChange={v => f.set('currency', v)} /></>}
    results={month === null ? null : [['Estimated monthly earnings', money(month, c)], ['Estimated yearly earnings', money(month * 12, c)], ['Earnings per 1,000 views', money(rpm!, c)]]}
    about={<><p>Monthly earnings = (monthly views ÷ 1,000) × RPM. Yearly is 12 times that.</p><p>RPM is your revenue per 1,000 views, shown in YouTube Studio analytics. It changes with audience, season and topic, so this is an estimate, not guaranteed income.</p></>} />
}
