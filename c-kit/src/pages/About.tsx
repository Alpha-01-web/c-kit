import Doc from '../components/Doc'
export default function About() {
  return <Doc title="About C-Kit" desc="What C-Kit is, who runs it and how its creator tools work." sections={[
    ['What C-Kit is', 'C-Kit is an online toolkit for content creators, influencers, streamers and digital entrepreneurs. It helps you estimate YouTube earnings, price sponsorships, measure engagement, work out affiliate commissions and build a media kit.'],
    ['How we approach estimates', 'Creator income varies widely, so the calculators show their formulas and label their results as estimates. The sponsorship starting rates are editable assumptions, not market data.'],
    ['Your browser does the work', 'The calculations run on your device, and you can use the tools without creating an account.'],
    ['Cost', 'The tools are free to use at launch. C-Kit may later add advertising, affiliate links, digital products or premium features.'],
    ['Who runs it', 'C-Kit is run by the C-Kit Team.'],
  ]} />
}
