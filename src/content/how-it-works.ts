// How it works page content. Plan: docs/how-it-works-content-plan.md

import type { Scene, Sub } from '@/content/features'

export type Step = {
  id: string
  menu: string
  icon: string
  pill: string
  title: string
  subs: readonly Sub[]
  scene: Scene
}

export const hero = {
  pill: 'How warranty claims automation works',
  title: 'How Tara handles a warranty claim, from first message to final fix',
  lead: 'A customer gets in touch and Tara tries to fix the problem first. If a claim is needed, Tara checks the evidence and evaluates it against your guardrails. Routine claims are handled, exceptions go to your team, and the repair, replacement or return is arranged.',
  proof: 'You stay in recommend-only mode until you choose to let Tara handle claims on its own.',
}

export const steps: readonly Step[] = [
  {
    id: 'get-in-touch',
    menu: 'Get in touch',
    icon: 'chat',
    pill: 'Step 1: The customer gets in touch',
    title: 'The customer starts a claim by chat, phone or video',
    subs: [
      { title: 'Customers get help straight away, with no queue', text: 'Tara picks up every chat, call and video as soon as it starts, so customers don’t wait for someone on your team to be free.' },
      { title: 'The customer explains the problem in their own words', text: 'They can type, talk or point a camera at the product. Any photos and videos are added to the claim.' },
      { title: 'Tara asks only for what’s still missing', text: 'Instead of a long form, Tara asks one question at a time, such as the model or the purchase date.' },
    ],
    scene: 'intake',
  },
  {
    id: 'fix-first',
    menu: 'Fix first',
    icon: 'wrench',
    pill: 'Step 2: Tara tries a fix first',
    title: 'Tara tries to fix the problem before a claim is opened',
    subs: [
      { title: 'Tara walks the customer through simple fixes', text: 'Many problems are a wrong setting, an error code or a part that needs cleaning. Tara explains the fix step by step, using your product manuals.' },
      { title: 'If the fix works, the case is closed', text: 'No claim is needed, and the conversation is saved to your helpdesk.' },
      { title: 'If it doesn’t, the claim starts with the steps already tried', text: 'Nobody asks the customer to try the same steps again, and your team can see what was done.' },
    ],
    scene: 'troubleshoot',
  },
  {
    id: 'check',
    menu: 'Check evidence',
    icon: 'receipt',
    pill: 'Step 3: Tara checks the evidence',
    title: 'Tara checks the receipt, serial number and warranty dates',
    subs: [
      { title: 'Tara reads the receipt the customer uploads', text: 'It picks out the store, the purchase date and the product, so nobody has to type them in.' },
      { title: 'Tara matches the serial number to the product', text: 'The serial number must belong to the model being claimed and to any registration you hold.' },
      { title: 'Tara looks for signs of fraud', text: 'A serial number or receipt that has been claimed before, or damage your warranty doesn’t cover, is flagged for your team.' },
    ],
    scene: 'validate',
  },
  {
    id: 'evaluate',
    menu: 'Evaluate',
    icon: 'sliders',
    pill: 'Step 4: Tara evaluates the claim',
    title: 'Tara evaluates the claim against the guardrails you set',
    subs: [
      { title: 'Routine claims within your guardrails are handled by Tara', text: 'For example, a known fault on a low-value product that’s still under warranty. You decide what counts as routine.' },
      { title: 'Everything else is routed to your team', text: 'High-value products, unusual damage, missing evidence and possible fraud always go to a person.' },
      { title: 'You can start with suggestions only', text: 'In recommend-only mode, Tara suggests a decision for every claim and your team confirms it.' },
    ],
    scene: 'decide',
  },
  {
    id: 'review',
    menu: 'Team review',
    icon: 'users',
    pill: 'Step 5: Your team reviews exceptions',
    title: 'Your team reviews exceptions with the work already done',
    subs: [
      { title: 'Your reviewer sees the whole claim on one screen', text: 'A short summary of the conversation, the photos and receipt, the checks Tara ran and a suggested decision.' },
      { title: 'Your reviewer approves, changes or rejects it in one click', text: 'Tara then tells the customer and moves the claim to the next step.' },
      { title: 'A person can sign off every rejection', text: 'You choose which outcomes always need a person. Many teams send every rejection to someone on the team.' },
    ],
    scene: 'escalate',
  },
  {
    id: 'resolve',
    menu: 'Resolve',
    icon: 'truck',
    pill: 'Step 6: The fix is arranged',
    title: 'Tara arranges the repair, replacement or return',
    subs: [
      { title: 'The next step starts as soon as the claim is decided', text: 'Tara books the repair, places the replacement order or sends return instructions.' },
      { title: 'The customer is kept updated until the claim is closed', text: 'They’re told what happens next and can ask for an update at any time.' },
      { title: 'Everything is saved to your systems', text: 'The claim, the decision and the service steps are recorded in your helpdesk and warranty system, and show up in your claims analytics.' },
    ],
    scene: 'resolve',
  },
]

export const setup = [
  { icon: 'book', title: 'Connect your knowledge', text: 'Add your product manuals, warranty terms, FAQs and past claim decisions. Tara uses them alongside its training on real warranty claims.' },
  { icon: 'plug', title: 'Connect your systems', text: 'Tara works inside your helpdesk, CRM and warranty system, so every claim is saved where your team already works.' },
  { icon: 'sliders', title: 'Set your guardrails', text: 'Choose which claims Tara may handle on its own, by claim value, product, claim type, evidence and country.' },
  { icon: 'users', title: 'Start in recommend-only mode', text: 'Tara suggests a decision for every claim and your team confirms it, so you see how Tara performs before it handles anything on its own.' },
] as const

export const howFaqs: { q: string; a: string }[] = [
  { q: 'How does Tara process a warranty claim?', a: 'The customer gets in touch by chat, phone or video. Tara tries to fix the problem first. If a claim is needed, it checks the receipt, serial number and warranty dates, evaluates the claim against your guardrails, handles routine claims and routes the rest to your team. Then it arranges the repair, replacement or return and keeps the customer updated.' },
  { q: 'What does Tara need from us to get started?', a: 'Your product manuals, warranty terms, FAQs and past claim decisions, access to your helpdesk, CRM and warranty system, and the guardrails you want Tara to follow.' },
  { q: 'What happens if Tara can’t fix the problem?', a: 'The claim is opened with the troubleshooting steps already tried, and Tara moves on to checking the evidence. The customer isn’t asked to repeat anything.' },
  { q: 'Which claims does Tara handle on its own?', a: 'Only the claims that fall within the guardrails you set, such as a known fault on a low-value product that’s still under warranty. Most teams start in recommend-only mode, where a person confirms every decision.' },
  { q: 'What happens to claims outside our guardrails?', a: 'They are routed to your team with a summary of the conversation, the evidence, the checks Tara ran and a suggested decision. Your reviewer approves, changes or rejects it.' },
  { q: 'How do customers file a claim?', a: 'By chat, phone call or video call. On a video call they can show the product, and they can send photos and videos at any point.' },
  { q: 'Does Tara work with our existing helpdesk and warranty system?', a: 'Yes. Tara works inside the helpdesk, CRM and warranty system you already use and saves every claim there.' },
]
