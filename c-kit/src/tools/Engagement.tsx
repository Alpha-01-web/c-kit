import { Calculator, Field, useFields } from '../components/ui'
export default function Engagement() {
  const f = useFields({ followers: '', likes: '', comments: '', shares: '' })
  const [fo, l, c, s] = [f.num('followers'), f.num('likes'), f.num('comments'), f.num('shares')]
  const pct = (n: number) => `${(n / fo! * 100).toFixed(2)}%`
  return <Calculator title="Engagement Rate Calculator" desc="Measure interactions on a post relative to your follower count."
    inputs={<><Field label="Followers" {...f.field('followers')} /><Field label="Likes" {...f.field('likes')} /><Field label="Comments" {...f.field('comments')} /><Field label="Shares" {...f.field('shares')} /></>}
    results={fo && l !== null && c !== null && s !== null ? [['Engagement rate', pct(l + c + s)], ['From likes', pct(l)], ['From comments', pct(c)], ['From shares', pct(s)]] : null}
    about={<p>Engagement rate = (likes + comments + shares) ÷ followers × 100. Use the average of several recent posts for a fairer figure, and compare accounts only when they use the same formula.</p>} />
}
