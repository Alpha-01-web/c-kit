import Doc from '../components/Doc'
import { site } from '../site'
export default function Terms() {
  return <Doc title="Terms of Service" desc="The rules for using C-Kit’s creator tools." note={`Last updated ${site.policyDate}. Operator: ${site.owner}.`} sections={[
    ['Using C-Kit', 'By using this website you agree to these terms. If you do not agree, please do not use it.'],
    ['Estimates only', 'Results depend on what you enter and on simplified formulas. They are not guaranteed income or market rates, and they are not financial, tax or legal advice.'],
    ['Your content', 'You keep the rights to what you put in your media kit. You are responsible for its accuracy and for having permission to use any photo, name or logo in it.'],
    ['Acceptable use', 'Do not use C-Kit to break the law, to mislead sponsors with false figures, to infringe others’ rights or to disrupt the website.'],
    ['Our content', 'The C-Kit name, design and written content belong to the operator, except third-party components used under their own licences. Media kits you create are yours to use.'],
    ['Availability and liability', 'The service is provided “as is”, and may change or stop without notice. To the extent the law allows, the operator is not liable for losses arising from your use of the website or reliance on its results. Rights that cannot legally be limited are not affected.'],
    ['Changes', 'These terms may be updated. The date above shows the latest version.'],
  ]} />
}
