import Doc from '../components/Doc'
import { site } from '../site'
export default function Privacy() {
  return <Doc title="Privacy Policy" desc="What data C-Kit handles and where it goes." note={`Last updated ${site.policyDate}. Operator: ${site.owner}.`} sections={[
    ['Calculator entries', 'Numbers you type into the calculators are processed in your browser. The app does not send them to our servers, and they are not saved after you leave the tool.'],
    ['Media kit data', 'The text you enter in the Media Kit Generator, including any contact details and biography, is saved in your browser’s local storage so it is there next time. Your photo stays in memory only and is not saved. The app does not upload either one.'],
    ['Deleting your data', 'Use “Clear form” in the Media Kit Generator, or clear this site’s data in your browser settings. On a shared computer, clear it before you leave.'],
    ['Cookies, analytics and ads', 'The app currently sets no cookies and includes no analytics or advertising scripts.'],
    ['Third parties', 'Fonts are loaded from Google Fonts, so your browser connects to Google, which receives technical data such as your IP address. The company hosting this website may also keep server logs with your IP address, browser type and the pages requested.'],
    ['Changes', 'We will update this policy before adding analytics, advertising, affiliate tracking, accounts or payments.'],
    ['Your questions and rights', 'Depending on where you live, you may have rights to access, correct or delete personal data. Use the contact page for requests. Until a real email address is published there, we cannot receive them.'],
  ]} />
}
