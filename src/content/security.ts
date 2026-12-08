// Security and compliance page content. Only states what the site already commits to elsewhere
// (home controls, features guardrails, FAQ). No certifications are claimed: none are held yet.

import type { Sub } from '@/content/features'

export type SecurityScene = 'data' | 'disclosure' | 'guardrails' | 'fairness' | 'audit'

export type SecuritySection = {
  id: string
  menu: string
  icon: string
  pill: string
  title: string
  subs: readonly Sub[]
  scene: SecurityScene
}

export const hero = {
  pill: 'Security and compliance',
  title: 'Secure warranty claims automation, with your team in control',
  lead: 'Tara works inside the helpdesk, CRM and warranty system you already use. Customers always know they’re talking to an AI agent, every decision is recorded, and anything outside your guardrails goes to your team.',
  proof: 'Built by the team behind Dyrect, the warranty management software used by 500+ brands.',
}

export const sections: readonly SecuritySection[] = [
  {
    id: 'data',
    menu: 'Your data',
    icon: 'lock',
    pill: 'Data stays in your systems',
    title: 'Your claim and customer data stays in the systems you already use',
    subs: [
      { title: 'Tara works inside your helpdesk, CRM and warranty system', text: 'Tara connects to the tools your team already uses, so you don’t have to move your claims to a new platform.' },
      { title: 'Every claim is saved where your team already works', text: 'Conversations, photos, receipts, decisions and service steps are recorded in your helpdesk and warranty system, next to the rest of your claims.' },
      { title: 'Tara works from your own manuals, policies and past decisions', text: 'Answers and suggestions are based on the knowledge you connect: product manuals, warranty terms, FAQs and how your team handled similar claims.' },
    ],
    scene: 'data',
  },
  {
    id: 'disclosure',
    menu: 'AI disclosure',
    icon: 'message',
    pill: 'AI transparency for customers',
    title: 'Customers always know they’re talking to an AI agent',
    subs: [
      { title: 'Every chat, call and video starts by saying Tara is an AI agent', text: 'Customers hear it in the first message, before they share any details about their product or their claim.' },
      { title: 'Customers are told what happens next at every step', text: 'Tara explains which checks it’s running, when a claim goes to your team and when to expect an answer.' },
      { title: 'Customers get the same answer on every channel', text: 'The same rules apply in chat, on the phone and on video, so the outcome doesn’t depend on how the customer gets in touch.' },
    ],
    scene: 'disclosure',
  },
  {
    id: 'guardrails',
    menu: 'Guardrails',
    icon: 'sliders',
    pill: 'Guardrails you set',
    title: 'You decide which claims Tara may handle, and which always go to a person',
    subs: [
      { title: 'Set limits by claim value, product, claim type, evidence and country', text: 'Tara evaluates each claim against your limits. Anything outside them goes to your team with a suggested decision.' },
      { title: 'Any outcome can require a person to sign it off', text: 'Choose which decisions always need human review. Many teams send every rejection to someone on the team.' },
      { title: 'Start in recommend-only mode', text: 'At first, Tara only suggests decisions and your team confirms each one. When you’re happy with the results, let Tara handle more, one claim type at a time.' },
    ],
    scene: 'guardrails',
  },
  {
    id: 'fairness',
    menu: 'Fair decisions',
    icon: 'scale',
    pill: 'Fair and consistent decisions',
    title: 'Customers are treated fairly, and no claim is rejected on suspicion alone',
    subs: [
      { title: 'Suspected fraud always goes to a person', text: 'Tara never rejects a claim on suspicion. It holds the claim and shows your team exactly what didn’t match, so they can decide.' },
      { title: 'Local consumer rights come before any automated decision', text: 'Where local consumer law gives a customer more than your warranty policy does, the law comes first.' },
      { title: 'Similar claims get similar outcomes', text: 'Tara applies the same rules wherever the product was bought and whoever the customer is.' },
    ],
    scene: 'fairness',
  },
  {
    id: 'audit',
    menu: 'Decision history',
    icon: 'file',
    pill: 'A record of every decision',
    title: 'Every decision is saved with the reasons behind it',
    subs: [
      { title: 'Each claim keeps its full history', text: 'The evidence, the checks Tara ran, the guardrail applied, the decision and who reviewed it are saved with the claim.' },
      { title: 'You can always see why a claim was approved or rejected', text: 'If a customer, an auditor or a manager asks, the claim record shows the evidence, the guardrail that applied and who signed it off.' },
      { title: 'See how often your team agrees with Tara', text: 'Track how often reviewers accept Tara’s suggestions for each claim type, so you know where to widen or tighten your guardrails.' },
    ],
    scene: 'audit',
  },
]

export const securityFaqs: { q: string; a: string }[] = [
  { q: 'Does Tara tell customers they’re talking to an AI?', a: 'Yes. Every chat, phone call and video call starts by telling the customer that Tara is an AI agent.' },
  { q: 'Where is our claim and customer data saved?', a: 'Tara works inside the helpdesk, CRM and warranty system you already use, and saves conversations, evidence and decisions there, next to the rest of your claims.' },
  { q: 'Can Tara reject a warranty claim on its own?', a: 'Only if your guardrails allow it. You choose which outcomes always need a person, and many teams send every rejection to someone on the team. Tara never rejects a claim on suspicion of fraud.' },
  { q: 'How do we control what Tara is allowed to do?', a: 'You set guardrails by claim value, product, claim type, evidence and country. Most teams start in recommend-only mode, where Tara suggests decisions and a person confirms each one.' },
  { q: 'Can we see why a claim was decided a certain way?', a: 'Yes. Every claim keeps the evidence, the checks Tara ran, the guardrail applied, the decision and who reviewed it.' },
  { q: 'How does Tara handle local consumer law?', a: 'Local consumer rights come before any automated decision. Where the law gives a customer more than your warranty policy, the law applies.' },
  { q: 'Can our security team review Tara before we sign?', a: 'Yes. Book a demo and we’ll walk your security and compliance team through how Tara works with your systems and answer their questions.' },
]
