
import { useEffect, useState } from 'react'
import { Field, Page } from '../components/ui'

const labels = {
  name: 'Creator name',
  platforms: 'Social media platforms',
  followers: 'Followers',
  views: 'Average views',
  engagement: 'Engagement rate (%)',
  niche: 'Niche',
  contact: 'Contact information',
  bio: 'Biography',
  packages: 'Collaboration packages (one per line)'
}

type Key = keyof typeof labels

const blank = Object.fromEntries(
  Object.keys(labels).map(k => [k, ''])
) as Record<Key, string>

function load() {
  try {
    return { ...blank, ...JSON.parse(localStorage.getItem('ckit-kit') ?? '{}') } as Record<Key, string>
  } catch {
    return blank
  }
}

export default function MediaKit() {
  const [d, setD] = useState(load)
  const [photo, setPhoto] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem('ckit-kit', JSON.stringify(d))
    } catch {
      // Storage unavailable
    }
  }, [d])

  const upload = (file?: File) => {
    if (!file) return

    if (!file.type.startsWith('image/') || file.size > 5e6) {
      setError('Choose an image under 5 MB.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setPhoto(String(reader.result))
      setError('')
    }
    reader.onerror = () => setError('That file could not be read.')
    reader.readAsDataURL(file)
  }

  const stats = (['followers', 'views', 'engagement'] as Key[])
    .filter(k => d[k] !== '')

  const update = (key: Key, value: string) => {
    if (['followers', 'views', 'engagement'].includes(key)) {
      if (value.startsWith('-')) return
      if (key === 'engagement' && Number(value) > 100) return
    }
    setD({ ...d, [key]: value })
  }

  return (
    <Page title="Media Kit Generator" desc="Create a professional creator media kit and save it as a PDF.">
      <h1 className="print:hidden mb-6">Media Kit Generator</h1>

      <div className="grid gap-5 lg:grid-cols-2 items-start">
        <div className="card space-y-3 print:hidden">
          <label className="block text-sm font-semibold">
            Profile picture
            <input
              className="input"
              type="file"
              accept="image/*"
              onChange={e => upload(e.target.files?.[0])}
            />
          </label>

          {error && <p role="alert" className="text-rose-300">{error}</p>}

          {(Object.keys(labels) as Key[]).map(k =>
            k === 'bio' || k === 'packages' ? (
              <label key={k} className="block text-sm font-semibold">
                {labels[k]}
                <textarea
                  className="input"
                  rows={3}
                  maxLength={500}
                  value={d[k]}
                  onChange={e => update(k, e.target.value)}
                />
              </label>
            ) : (
              <Field
                key={k}
                label={labels[k]}
                type={['followers', 'views', 'engagement'].includes(k) ? 'number' : 'text'}
                value={d[k]}
                onChange={v => update(k, v)}
              />
            )
          )}

          <button
            className="btn"
            disabled={!d.name.trim()}
            onClick={() => window.print()}
          >
            Print or save as PDF
          </button>

          <button
            className="ml-3 underline"
            onClick={() => {
              setD(blank)
              setPhoto('')
              setError('')
            }}
          >
            Clear form
          </button>

          <p className="text-xs text-slate-300">
            Your text is saved in this browser. The profile picture is kept only in the current session.
            Enter your creator name to enable PDF export.
          </p>
        </div>

        <section
          className="rounded-2xl bg-white p-8 text-slate-900 break-words"
          aria-label="Media kit preview"
        >
          {!d.name.trim() ? (
            <p>Your media kit appears here once you enter a name.</p>
          ) : (
            <>
              {photo && (
                <img
                  src={photo}
                  alt={d.name}
                  className="h-24 w-24 rounded-full object-cover mb-4"
                />
              )}

              <p className="text-3xl font-extrabold text-blue-800">{d.name}</p>
              <p>{[d.niche, d.platforms].filter(Boolean).join(' | ')}</p>

              {d.bio && <p className="mt-4 whitespace-pre-line">{d.bio}</p>}

              {stats.length > 0 && (
                <dl className="my-6 flex flex-wrap gap-6">
                  {stats.map(k => (
                    <div key={k}>
                      <dt className="text-sm">{labels[k]}</dt>
                      <dd className="text-2xl font-extrabold">
                        {Number(d[k]).toLocaleString('en-US')}
                        {k === 'engagement' ? '%' : ''}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {d.packages && (
                <>
                  <p className="font-extrabold">Collaboration packages</p>
                  <p className="whitespace-pre-line">{d.packages}</p>
                </>
              )}

              {d.contact && (
                <p className="mt-6 border-t pt-4 font-semibold">{d.contact}</p>
              )}
            </>
          )}
        </section>
      </div>

      <article className="mt-10 space-y-5">
        <h2 className="text-2xl font-bold text-white">How to create an effective media kit</h2>
        <p>
          A media kit is a professional document that introduces a content creator
          to brands and potential sponsors. It presents your audience, content,
          performance and collaboration opportunities in one place.
        </p>

        <h2 className="text-xl font-bold text-white">1. Introduce yourself</h2>
        <p>
          Add your creator name, niche, platforms and a short biography.
          Explain what type of content you produce and what makes your audience relevant.
        </p>

        <h2 className="text-xl font-bold text-white">2. Include audience statistics</h2>
        <p>
          Add accurate follower counts, average views and engagement rates.
          Use recent figures and update them regularly. Do not exaggerate your statistics.
        </p>

        <h2 className="text-xl font-bold text-white">3. Present collaboration packages</h2>
        <p>
          Describe the services you offer, such as sponsored posts, videos,
          product reviews or brand partnerships. Include prices only when you
          have decided on your rates.
        </p>

        <h2 className="text-xl font-bold text-white">4. Make contacting you easy</h2>
        <p>
          Include a professional email address or another reliable contact method.
          Make sure brands can reach you without unnecessary steps.
        </p>

        <h2 className="text-xl font-bold text-white">5. Export and update your media kit</h2>
        <p>
          Preview your information, correct any errors and select Print or save
          as PDF. Choose the PDF destination in your browser's print window.
          Update your media kit whenever your audience or performance changes.
        </p>

        <h2 className="text-xl font-bold text-white">Frequently Asked Questions</h2>

        <h3 className="font-bold text-white">1. What is a creator media kit?</h3>
        <p>
          It is a document that presents a creator's profile, audience statistics,
          content niche and collaboration opportunities to potential partners.
        </p>

        <h3 className="font-bold text-white">2. Do I need thousands of followers?</h3>
        <p>
          No. Smaller creators can also create media kits. Brands may consider
          audience relevance, engagement, content quality and niche expertise.
        </p>

        <h3 className="font-bold text-white">3. What statistics should I include?</h3>
        <p>
          Useful statistics include follower count, average views and engagement rate.
          Use genuine, recent figures from your platform analytics.
        </p>

        <h3 className="font-bold text-white">4. Can I save my media kit as a PDF?</h3>
        <p>
          Yes. Select Print or save as PDF, then choose the PDF option in your
          browser's print destination settings.
        </p>

        <h3 className="font-bold text-white">5. Is my information uploaded to C-Kit?</h3>
        <p>
          The text fields are stored in your browser using local storage.
          This generator does not send your media kit information to a C-Kit server.
          Avoid using a shared device if your information is private.
        </p>
      </article>
    </Page>
  )
}
