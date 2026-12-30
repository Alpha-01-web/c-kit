import { Calculator, Field, money, useFields } from '../components/ui'
export default function Affiliate() {
  const f = useFields({ price: '', rate: '', sales: '', conv: '' })
  const p = f.num('price'), r = f.num('rate', 100), s = f.num('sales'), cv = f.num('conv', 100)
  let results: [string, string][] | null = null
  if (p !== null && r !== null && s !== null) {
    const each = p * r / 100
    results = [['Commission per sale', money(each)], ['Total monthly commission', money(each * s)], ['Estimated annual commission', money(each * s * 12)]]
    if (cv) results.push(['Clicks needed per month', Math.ceil(s * 100 / cv).toLocaleString('en-US')])
  }
  return <Calculator title="Affiliate Commission Calculator" desc="Estimate what affiliate sales could earn you."
    inputs={<><Field label="Product price (USD)" {...f.field('price')} /><Field label="Commission (%)" {...f.field('rate', 100)} /><Field label="Monthly sales" {...f.field('sales')} /><Field label="Conversion rate (%, optional)" {...f.field('conv', 100)} /></>}
    results={results}
    about={<p>Commission per sale = price × commission %. Multiply by monthly sales, then by 12 for a year. With a conversion rate, clicks needed = sales ÷ conversion rate. Refunds, taxes and program fees are not deducted.</p>} />
}
