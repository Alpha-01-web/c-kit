import { Calculator, Field, money, useFields } from '../components/ui'

export default function Affiliate() {
  const f = useFields({
    price: '',
    rate: '',
    sales: '',
    conv: ''
  })

  const p = f.num('price')
  const r = f.num('rate', 100)
  const s = f.num('sales')
  const cv = f.num('conv', 100)

  const valid =
    p !== null && p >= 0 &&
    r !== null && r >= 0 &&
    s !== null && s >= 0

  const each = valid ? p * r / 100 : 0
  const monthly = each * (s ?? 0)

  let results: [string, string][] | null = null

  if (valid) {
    results = [
      ['Commission per sale', money(each)],
      ['Total monthly commission', money(monthly)],
      ['Estimated annual commission', money(monthly * 12)]
    ]

    if (cv !== null && cv > 0 && cv <= 100) {
      results.push([
        'Estimated clicks needed per month',
        Math.ceil(s / (cv / 100)).toLocaleString('en-US')
      ])
    }
  }

  return (
    <Calculator
      title="Affiliate Commission Calculator"
      desc="Estimate how much you could earn by promoting products through affiliate links."
      inputs={
        <>
          <Field label="Product price (USD)" {...f.field('price')} />
          <Field label="Commission (%)" {...f.field('rate', 100)} />
          <Field label="Monthly sales" {...f.field('sales')} />
          <Field label="Conversion rate (%)" {...f.field('conv', 100)} />
        </>
      }
      results={results}
      about={
        <>
          <p>
            An affiliate commission is the amount you earn when someone buys a
            product or service through your unique affiliate link. Your earnings
            depend on the product price, commission rate and number of successful
            sales.
          </p>

          <h2 className="mt-8 text-xl font-bold text-white">
            How affiliate commission is calculated
          </h2>
          <p>
            Commission per sale = Product price × Commission rate ÷ 100.
          </p>
          <p>
            Monthly commission = Commission per sale × Monthly sales.
          </p>
          <p>
            Estimated annual commission = Monthly commission × 12.
          </p>

          <h2 className="mt-8 text-xl font-bold text-white">
            A worked example
          </h2>
          <p>
            Suppose you promote a product priced at $50 with a 10% commission
            rate. You generate 20 sales per month.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Commission per sale: $50 × 10% = $5.</li>
            <li>Monthly commission: $5 × 20 = $100.</li>
            <li>Estimated annual commission: $100 × 12 = $1,200.</li>
          </ul>

          <h2 className="mt-8 text-xl font-bold text-white">
            Understanding conversion rate
          </h2>
          <p>
            Conversion rate is the percentage of visitors who complete a
            purchase. For example, a 2% conversion rate means approximately
            two purchases for every 100 clicks.
          </p>
          <p>
            Estimated clicks needed = Monthly sales ÷ (Conversion rate ÷ 100).
            This is an estimate, not a guarantee of traffic or sales.
          </p>

          <h2 className="mt-8 text-xl font-bold text-white">
            How to improve affiliate earnings
          </h2>
          <p>
            Choose products relevant to your audience, create useful and honest
            reviews, explain the benefits and limitations of products, and
            monitor which links generate actual sales. Focus on audience trust
            rather than simply increasing clicks.
          </p>

          <h2 className="mt-8 text-xl font-bold text-white">
            Frequently Asked Questions
          </h2>

          <h3 className="mt-5 font-bold text-white">
            1. What is an affiliate commission?
          </h3>
          <p>
            It is a payment earned when someone makes a qualifying purchase or
            completes another required action through your affiliate link.
          </p>

          <h3 className="mt-5 font-bold text-white">
            2. How much commission can I earn?
          </h3>
          <p>
            It depends on the product, affiliate program, commission rate and
            number of qualifying sales. Rates vary between programs.
          </p>

          <h3 className="mt-5 font-bold text-white">
            3. What is a good conversion rate?
          </h3>
          <p>
            There is no universal good rate. It varies by product, audience,
            traffic source and purchase process. Use your actual performance
            data when possible.
          </p>

          <h3 className="mt-5 font-bold text-white">
            4. Does this calculator include refunds and fees?
          </h3>
          <p>
            No. The estimates do not deduct refunds, cancellations, taxes,
            payment fees or affiliate program adjustments.
          </p>

          <h3 className="mt-5 font-bold text-white">
            5. Are affiliate earnings guaranteed?
          </h3>
          <p>
            No. These are mathematical estimates based on the values entered.
            Actual earnings depend on qualifying purchases, program rules and
            other factors.
          </p>
        </>
      }
    />
  )
}