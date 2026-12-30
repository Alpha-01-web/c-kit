import { useLocation } from 'react-router-dom'
const guides: Record<string, [string, string][]> = {
  '/youtube-revenue-calculator': [
    ['A worked example', 'A channel with 80,000 monthly views and an RPM of 2.50 earns about 80 × 2.50 = 200 per month, or 2,400 per year, in the currency of that RPM.'],
    ['RPM is not CPM', 'CPM describes what advertisers pay per 1,000 ad impressions. RPM is what you receive per 1,000 views after YouTube’s revenue share, so use RPM here. You can find it in the revenue analytics of a monetized channel.'],
    ['Make the estimate more realistic', 'Try a low, typical and high RPM instead of one figure. Calculate Shorts and long videos separately, and expect seasonal swings. Sponsorships and affiliate income may not appear in your RPM, so plan for them separately.'],
  ],
  '/sponsorship-rate-calculator': [
    ['A worked example', 'With the YouTube defaults, 10,000 average views, a General niche, 3% engagement and 50,000 audience give a midpoint of 200 USD and a range of 150 to 250 USD. Treat this as an opening position to test, not a market price.'],
    ['What can raise the price', 'Charge separately for paid-ad usage of your content, category exclusivity, extra deliverables, rush deadlines and additional revision rounds.'],
    ['Before you agree', 'Put the deliverables, dates, usage period, payment amount and payment deadline in writing. Label paid partnerships as platform rules and local law require.'],
  ],
  '/engagement-rate-calculator': [
    ['A worked example', 'A post with 400 likes, 35 comments and 15 shares on an account with 10,000 followers has 450 interactions, an engagement rate of 4.5%.'],
    ['Why figures differ between tools', 'Some calculate engagement by reach or views instead of followers, or include saves. State your method when you send a figure to a sponsor.'],
    ['Reading your result', 'Compare your own recent posts with each other first. Average around ten ordinary posts so one viral hit does not distort the picture, then look at which topics earn comments and shares.'],
  ],
  '/affiliate-commission-calculator': [
    ['A worked example', 'A 60 USD product at 20% commission pays 12 USD per sale. Thirty sales a month make 360 USD, or 4,320 USD a year. At a 2% conversion rate, those sales need about 1,500 clicks.'],
    ['Check the program terms', 'Look at how long a click is credited to you, when payouts happen, the minimum payout and how refunds affect commissions. These can matter as much as the percentage.'],
    ['Promote honestly', 'Recommend products you can speak about truthfully and tell your audience that links are affiliate links, as your local rules require.'],
  ],
  '/media-kit-generator': [
    ['What sponsors need to see', 'A short biography, your niche, platforms, audience and view figures, engagement rate, collaboration options and a way to reach you.'],
    ['Keep it credible', 'Use recent figures from your platform analytics, note when you collected them in your biography, and be ready to share screenshots. Update the kit before each pitch.'],
    ['Export as PDF', 'Choose “Print or save as PDF”, then select “Save as PDF” as the destination. Check the preview: long text may spill onto a second page.'],
  ],
}
export default function Guide() {
  const items = guides[useLocation().pathname.replace(/\/+$/, '')]
  return items ? <article className="max-w-2xl print:hidden">{items.map(([h, p]) => <section key={h}><h2>{h}</h2><p className="text-slate-300 leading-relaxed">{p}</p></section>)}</article> : null
}
