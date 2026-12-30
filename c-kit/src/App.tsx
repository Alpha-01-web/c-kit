import { Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { Page } from './components/ui'
import Home from './pages/Home'
import Tools from './pages/Tools'
import YouTube from './tools/YouTube'
import Sponsorship from './tools/Sponsorship'
import Engagement from './tools/Engagement'
import Affiliate from './tools/Affiliate'
import MediaKit from './tools/MediaKit'
import About from './pages/About'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
export default function App() {
  return <Layout><Routes>
    <Route path="/" element={<Home />} /><Route path="/tools" element={<Tools />} />
    <Route path="/youtube-revenue-calculator" element={<YouTube />} />
    <Route path="/sponsorship-rate-calculator" element={<Sponsorship />} />
    <Route path="/engagement-rate-calculator" element={<Engagement />} />
    <Route path="/affiliate-commission-calculator" element={<Affiliate />} />
    <Route path="/media-kit-generator" element={<MediaKit />} />
    <Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} />
    <Route path="/privacy-policy" element={<Privacy />} /><Route path="/terms-of-service" element={<Terms />} />
    <Route path="*" element={<Page title="Page not found" desc="This page does not exist."><h1>Page not found</h1><Link to="/tools" className="btn mt-6">See all tools</Link></Page>} />
  </Routes></Layout>
}
