
import Doc from '../components/Doc'
import { site } from '../site'

export default function Privacy() {
  return (
    <Doc
      title="Privacy Policy"
      desc="What data C-Kit handles and where it goes."
      note={`Last updated ${site.policyDate}. Operator: ${site.owner}.`}
      sections={[
        [
          'Calculator entries',
          'Numbers you type into the calculators are processed in your browser. C-Kit does not intentionally send these entries to its own servers or store them.'
        ],
        [
          'Media kit data',
          'Information entered into the Media Kit Generator, including biographies and contact details, is stored in your browser’s local storage so you can access it again later. Uploaded photos are kept in memory during use and are not uploaded to our servers.'
        ],
        [
          'Deleting your data',
          'Use the Clear form option in the Media Kit Generator or clear this website’s data in your browser settings. On a shared computer, clear it before you leave.'
        ],
        [
          'Google Analytics',
          'C-Kit uses Google Analytics 4 to understand how visitors use the website and improve its tools and content. Google Analytics may collect information such as pages visited, interactions, browser and device information, approximate location and technical identifiers, including cookies where applicable. Google processes this information under its own privacy policies. Learn more at https://policies.google.com/privacy.'
        ],
        [
          'Cookies and advertising',
          'C-Kit currently uses Google Analytics. Analytics may use cookies or similar technologies. C-Kit does not currently display third-party advertisements. If services such as Google AdSense are introduced, this policy will be updated to explain relevant data collection and advertising technologies.'
        ],
        [
          'Third-party services',
          'C-Kit uses Google Fonts, which may cause your browser to connect to Google’s servers and share technical information such as your IP address. Our hosting provider may also process technical information, including IP addresses, browser information and requested pages, for hosting and security purposes.'
        ],
        [
          'Your data and privacy requests',
          'Depending on applicable law, you may have rights to request access to, correction of or deletion of personal information. For privacy-related questions or requests, contact us at ' + site.email + '.'
        ],
        [
          'Changes',
          'This policy may be updated when C-Kit introduces new features, analytics services, advertising, affiliate tracking, accounts or payment functionality. Changes will be published on this page.'
        ],
      ]}
    />
  )
}
