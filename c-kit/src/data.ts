import { Youtube, Handshake, Heart, Percent, IdCard } from 'lucide-react'
export const tools = [
  { path: '/youtube-revenue-calculator', name: 'YouTube Revenue Calculator', category: 'Earnings', icon: Youtube, text: 'Estimate monthly and yearly ad income from views and RPM.' },
  { path: '/sponsorship-rate-calculator', name: 'Sponsorship Rate Calculator', category: 'Pricing', icon: Handshake, text: 'Build a price range for a brand deal from editable assumptions.' },
  { path: '/engagement-rate-calculator', name: 'Engagement Rate Calculator', category: 'Analytics', icon: Heart, text: 'See how actively your followers respond to a post.' },
  { path: '/affiliate-commission-calculator', name: 'Affiliate Commission Calculator', category: 'Earnings', icon: Percent, text: 'Work out what each sale and each month could pay you.' },
  { path: '/media-kit-generator', name: 'Media Kit Generator', category: 'Branding', icon: IdCard, text: 'Turn your numbers into a printable one-page media kit.' },
]
export const categories = ['All', ...new Set(tools.map(t => t.category))]
