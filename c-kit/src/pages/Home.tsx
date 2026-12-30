
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Page, ToolGrid, money } from '../components/ui'
import { categories, tools } from '../data'

const faq = [
  ['Is C-Kit free?', 'Yes. All five creator tools are free to use and do not require an account.'],
  ['Who should use C-Kit?', 'C-Kit is designed for content creators, influencers, YouTubers and anyone exploring brand partnerships or affiliate marketing.'],
  ['Are the calculator results guaranteed?', 'No. Results are estimates based on the information and assumptions you enter. Actual earnings and sponsorship offers vary.'],
  ['How is affiliate commission calculated?', 'Commission per sale is calculated by multiplying the product price by the commission percentage. Monthly commission is then multiplied by monthly sales.'],
  ['Can I create a media kit?', 'Yes. The Media Kit Generator lets you enter your creator information, preview your media kit and print or save it as a PDF.'],
  ['Where is my information stored?', 'Calculator inputs are processed in your browser. Media kit text is saved in your browser using local storage. Read our Privacy Policy for information about website analytics and other data practices.']
]

export default function Home() {
  const [views, setViews] = useState(100000)

  return (
    <Page
      title="Free Creator Tools"
      desc="Free tools for content creators: YouTube revenue, sponsorship, engagement and affiliate calculators, plus a media kit generator."
    >
      <section className="grid gap-8 md:grid-cols-2 items-center py-8">
        <div>
          <h1>Free Tools to Help You Grow as a Content Creator</h1>
          <p className="my-5 text-slate-300">
            Estimate your potential earnings, calculate sponsorship rates,
            measure audience engagement and create a professional media kit.
            C-Kit brings practical creator tools together in one place.
          </p>
          <Link to="/tools" className="btn">Explore all tools</Link>
        </div>

        <div className="card">
          <label className="font-semibold">
            Monthly YouTube views: {views.toLocaleString('en-US')}
            <input
              type="range"
              min={1000}
              max={2000000}
              step={1000}
              value={views}
              onChange={e => setViews(+e.target.value)}
              className="w-full my-4 accent-sky-400"
            />
          </label>
          <p className="text-4xl font-extrabold">
            {money(views / 1000 * 3)}
          </p>
          <p className="text-sm text-slate-300">
            Illustrative monthly estimate using a $3 RPM. Actual revenue
            depends on your audience, content and monetization.
          </p>
          <Link to="/youtube-revenue-calculator" className="inline-block mt-4 underline">
            Open YouTube Revenue Calculator
          </Link>
        </div>
      </section>

      <h2>Free Creator Tools</h2>
      <p className="text-slate-300 mb-5">
        Use these tools to understand your creator statistics, estimate
        potential income and prepare for business opportunities.
      </p>
      <ToolGrid items={tools} />

      <h2>Explore by Category</h2>
      <div className="flex flex-wrap gap-3">
        {categories.slice(1).map(c => (
          <Link key={c} to={`/tools?category=${c}`} className="btn">
            {c}
          </Link>
        ))}
      </div>

      <h2>What Can You Do With C-Kit?</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ['Estimate YouTube Revenue', 'Calculate estimated monthly and yearly YouTube earnings using views and RPM.'],
          ['Price Sponsorship Deals', 'Explore illustrative sponsorship estimates using audience size, engagement and niche.'],
          ['Measure Engagement', 'Calculate engagement rates using followers, likes, comments and shares.'],
          ['Calculate Affiliate Income', 'Estimate commissions from product prices, commission percentages and sales.'],
          ['Create a Media Kit', 'Present your creator profile, audience statistics and collaboration packages in a printable format.']
        ].map(([title, description]) => (
          <div key={title} className="card">
            <h3 className="font-extrabold">{title}</h3>
            <p className="text-slate-300">{description}</p>
          </div>
        ))}
      </div>

      <h2>Why Use C-Kit?</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ['No sign-up', 'Open a tool and start using it without creating an account.'],
          ['Transparent estimates', 'Understand the formulas and assumptions behind your results.'],
          ['Simple and accessible', 'Use practical creator tools directly in your browser.']
        ].map(([title, description]) => (
          <div key={title} className="card">
            <h3 className="font-extrabold">{title}</h3>
            <p className="text-slate-300">{description}</p>
          </div>
        ))}
      </div>

      <h2>Frequently Asked Questions</h2>
      <div className="space-y-3">
        {faq.map(([question, answer]) => (
          <details key={question} className="card">
            <summary className="font-semibold cursor-pointer">{question}</summary>
            <p className="mt-2 text-slate-300">{answer}</p>
          </details>
        ))}
      </div>

      <section className="card mt-8">
        <h2 className="mt-0">Start Using C-Kit</h2>
        <p className="text-slate-300 mb-4">
          Explore the tools, calculate your creator metrics and build your
          media kit. Everything you need to get started is in one place.
        </p>
        <Link to="/tools" className="btn">Explore C-Kit tools</Link>
      </section>
    </Page>
  )
}
