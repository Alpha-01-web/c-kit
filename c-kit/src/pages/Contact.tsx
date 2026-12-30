
import { Page } from '../components/ui'
import { site } from '../site'

export default function Contact() {
  return (
    <Page title="Contact" desc="How to reach the C-Kit Team.">
      <h1>Contact</h1>
      <p className="mt-3 text-slate-300">
        Questions, corrections and feedback go to the {site.owner}.
      </p>

      <div className="card mt-6 max-w-xl">
        {site.emailIsPlaceholder ? (
          <>
            <p role="note" className="font-extrabold text-amber-300">
              Placeholder email: not working yet
            </p>
            <p className="my-3 text-2xl break-all">{site.email}</p>
            <p className="text-slate-300">
              Please do not send messages to this address, as they will not reach us.
            </p>
          </>
        ) : (
          <a
            className="btn break-all"
            href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(site.email)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Email {site.email}
          </a>
        )}
      </div>
    </Page>
  )
}
