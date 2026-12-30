
import { Calculator, Field, useFields } from '../components/ui'

export default function Engagement() {
  const f = useFields({
    followers: '',
    likes: '',
    comments: '',
    shares: ''
  })

  const [fo, l, c, s] = [
    f.num('followers'),
    f.num('likes'),
    f.num('comments'),
    f.num('shares')
  ]

  const valid = fo !== null && fo > 0 &&
    l !== null && c !== null && s !== null

  const pct = (n: number) => `${(n / fo! * 100).toFixed(2)}%`

  return <Calculator
    title="Engagement Rate Calculator"
    desc="Measure interactions on a post relative to your follower count."
    inputs={<>
      <Field label="Followers" {...f.field('followers')} />
      <Field label="Likes" {...f.field('likes')} />
      <Field label="Comments" {...f.field('comments')} />
      <Field label="Shares" {...f.field('shares')} />
    </>}
    results={valid ? [
      ['Engagement rate', pct(l + c + s)],
      ['From likes', pct(l)],
      ['From comments', pct(c)],
      ['From shares', pct(s)]
    ] : null}
    about={<>
      <p>Engagement rate = (likes + comments + shares) ÷ followers × 100. Use the average of several recent posts for a fairer figure, and compare accounts only when they use the same formula.</p>

      <h2 className="mt-8 text-xl font-bold text-white">A worked example</h2>
      <p>Suppose an account has 10,000 followers, 500 likes, 50 comments and 50 shares. Total interactions are 600. The engagement rate is 600 ÷ 10,000 × 100 = 6%.</p>

      <h2 className="mt-8 text-xl font-bold text-white">Why engagement rate matters</h2>
      <p>Engagement rate helps creators and brands understand how actively an audience interacts with content. It can provide additional context beyond follower count when evaluating an account.</p>

      <h2 className="mt-8 text-xl font-bold text-white">How to improve engagement</h2>
      <p>Publish content relevant to your audience, encourage meaningful discussion, respond to comments and experiment with different formats. Review results over several posts rather than relying on one unusually successful post.</p>

      <h2 className="mt-8 text-xl font-bold text-white">Frequently Asked Questions</h2>

      <h3 className="mt-5 font-bold text-white">1. What is a good engagement rate?</h3>
      <p>There is no universal benchmark. Results vary by platform, niche, audience size and content format. Compare similar accounts and your own performance over time.</p>

      <h3 className="mt-5 font-bold text-white">2. Does follower count affect engagement rate?</h3>
      <p>Yes. This calculator divides interactions by followers. An account with a larger audience may have a different engagement pattern from a smaller account.</p>

      <h3 className="mt-5 font-bold text-white">3. Should I include shares and comments?</h3>
      <p>This calculator includes likes, comments and shares. These interactions can indicate different forms of audience response.</p>

      <h3 className="mt-5 font-bold text-white">4. Is engagement rate the same on every platform?</h3>
      <p>No. Platforms provide different interaction metrics and use different measurement conventions. Always check which interactions are included before comparing rates.</p>

      <h3 className="mt-5 font-bold text-white">5. Can I calculate engagement rate for multiple posts?</h3>
      <p>Yes. Calculate each post separately and compare the results, or calculate an average using consistent data and the same formula.</p>
    </>}
  />
}
