// Features page content (v8): from the owner's copy. Keyword plan: docs/features-content-plan.md

export type Sub = { title: string; text: string }
export type Scene = 'intake' | 'troubleshoot' | 'validate' | 'decide' | 'fraud' | 'escalate' | 'resolve' | 'analytics'

export type Section = {
  id: string
  menu: string
  icon: string
  pill: string
  title: string
  subs: readonly Sub[]
  scene: Scene
}

export const hero = {
  pill: 'Warranty claims automation features',
  title: 'Automate warranty claims with an AI agent trained on real claims data',
  lead: 'Tara is an AI agent that learned from thousands of real warranty claims and customer conversations. It checks receipts, serial numbers and warranty dates, flags possible fraud and evaluates each claim against your guardrails.',
  proof: 'Trained on thousands of warranty conversations and claims data across home appliances, electronics, e\u2011bikes, fitness equipment, power tools and more.',
}

export const sections: readonly Section[] = [
  {
    id: 'intake',
    menu: 'Claim intake',
    icon: 'chat',
    pill: 'Chat, phone and video claims',
    title: 'Let customers file a warranty claim by chat, phone or video',
    subs: [
      { title: 'Customers choose chat, a phone call or a video call', text: 'On a video call they can point the camera at the product. Whichever they choose, your team gets the same complete claim.' },
      { title: 'Customers can send photos and videos of the fault', text: 'A picture of a leak, a cracked part or an error light. Tara uses it to identify the product and the problem, and adds it to the claim.' },
      { title: 'Tara asks only the questions it still needs answered', text: 'Instead of a long form, Tara asks one question at a time, such as the model or the purchase date. Customers never repeat what they\u2019ve already said.' },
      { title: 'Customers are always told they\u2019re talking to an AI agent', text: 'Every chat, call and video starts by saying so, so customers know from the first message who they\u2019re talking to.' },
    ],
    scene: 'intake',
  },
  {
    id: 'troubleshoot',
    menu: 'Troubleshooting',
    icon: 'wrench',
    pill: 'Troubleshooting before a claim',
    title: 'Fix simple product problems before a claim is filed',
    subs: [
      { title: 'Tara walks customers through simple fixes using your manuals', text: 'Many problems are a wrong setting, an error code or a blocked filter. Tara explains the fix step by step, using your product manuals and fixes that worked in similar cases.' },
      { title: 'Customers get instant answers to common warranty questions', text: 'What an error code means, whether the product is still covered or where a replacement is. Tara answers straight away, without waiting for your team.' },
      { title: 'A claim is only opened if the fix doesn\u2019t work', text: 'If the problem is fixed, the case is closed and saved to your helpdesk. If not, the claim opens with the steps already tried, so nobody asks the customer to try them again.' },
    ],
    scene: 'troubleshoot',
  },
  {
    id: 'validate',
    menu: 'Receipt checks',
    icon: 'receipt',
    pill: 'Receipt and serial number checks',
    title: 'Check the receipt, serial number and warranty dates on every claim',
    subs: [
      { title: 'Tara reads the receipt the customer uploads', text: 'Customers send a photo or PDF of their receipt. Tara picks out the store, the purchase date and the product, so nobody has to type them in.' },
      { title: 'Tara checks the serial number belongs to the claimed product', text: 'The serial number must match the model being claimed and any product registration you hold. If it doesn\u2019t, the claim is flagged before it goes any further.' },
      { title: 'Tara checks the product is still under warranty', text: 'It compares the purchase date with your warranty period for that product and country, and checks the fault against what your policy excludes, such as accidental damage.' },
      { title: 'Every claim gets the same checks, wherever the product was bought', text: 'Your own store, a retailer, a dealer or a marketplace: every claim goes through the same receipt, serial number and warranty date checks.' },
    ],
    scene: 'validate',
  },
  {
    id: 'decide',
    menu: 'Guardrails',
    icon: 'sliders',
    pill: 'Decisions within your guardrails',
    title: 'Handle routine claims within the guardrails you set',
    subs: [
      { title: 'You choose which claims Tara can handle on its own', text: 'Set limits by claim value, product, type of claim, evidence and country. Tara evaluates each claim against them, and anything outside them goes to your team.' },
      { title: 'Tara suggests a repair, replacement or refund based on your past decisions', text: 'It compares each claim with how your team handled similar claims and with your warranty policy, so outcomes stay consistent.' },
      { title: 'You can make a person sign off every rejection', text: 'Choose which outcomes always need a person. Many teams send every rejection to someone on the team.' },
      { title: 'You can start with suggestions only and widen the limits later', text: 'At first, your team confirms each of Tara\u2019s suggestions. When you\u2019re ready, let Tara handle more, one claim type at a time.' },
    ],
    scene: 'decide',
  },
  {
    id: 'fraud',
    menu: 'Fraud detection',
    icon: 'flag',
    pill: 'AI warranty fraud detection',
    title: 'Spot suspicious warranty claims before they\u2019re approved',
    subs: [
      { title: 'Tara flags a serial number or receipt that has already been claimed', text: 'Every new claim is compared with your earlier claims. If the same serial number, receipt or customer appears again, your team is told.' },
      { title: 'Tara flags a mismatched serial number or an expired warranty', text: 'For example, a serial number that belongs to a different model, or a purchase date outside the warranty period. These claims are held, not paid.' },
      { title: 'Tara flags photos showing damage your warranty doesn\u2019t cover', text: 'Signs of a drop, water damage or misuse in the customer\u2019s photos are compared with your policy and pointed out to your team.' },
      { title: 'Tara spots unusual patterns across many claims', text: 'For example, lots of claims from one customer, address or seller, or a sudden jump in claims for one product.' },
      { title: 'Suspicious claims are held for your team, never rejected by Tara', text: 'Tara never rejects a claim on suspicion. It holds the claim and shows your team exactly what didn\u2019t match, so they can decide.' },
    ],
    scene: 'fraud',
  },
  {
    id: 'escalate',
    menu: 'Team review',
    icon: 'users',
    pill: 'Escalation to your team',
    title: 'Send difficult claims to your team with the work already done',
    subs: [
      { title: 'Tara evaluates each claim and sends anything outside your limits to your team', text: 'For example, high-value products, unusual damage, missing evidence or possible fraud. You decide where those limits sit.' },
      { title: 'Your team sees the whole claim on one screen', text: 'A short summary of the conversation, the photos and receipt, the checks Tara ran and a suggested decision. Nobody has to dig through emails or call the customer back.' },
      { title: 'Your team decides in one click', text: 'Your reviewer approves, changes or rejects Tara\u2019s suggestion. Tara then tells the customer and moves the claim to the next step.' },
    ],
    scene: 'escalate',
  },
  {
    id: 'resolve',
    menu: 'Repairs and returns',
    icon: 'truck',
    pill: 'Repairs, replacements and returns',
    title: 'Turn a decided claim into a repair, replacement or return',
    subs: [
      { title: 'Tara starts the repair, replacement or return once a claim is decided', text: 'It books the repair, places the replacement order or sends return instructions straight away, so there\u2019s no gap between the decision and the fix.' },
      { title: 'Customers are kept updated until the claim is closed', text: 'Tara tells the customer what happens next and when. They can ask for an update at any time and get an answer straight away.' },
      { title: 'Every claim is saved to your helpdesk and warranty system', text: 'Claims, decisions and service steps are recorded where your team already works, with nothing to copy across.' },
    ],
    scene: 'resolve',
  },
  {
    id: 'analytics',
    menu: 'Analytics',
    icon: 'chart',
    pill: 'Warranty claims analytics',
    title: 'See which products and faults cause the most claims',
    subs: [
      { title: 'See claim numbers by product, model and country', text: 'Track how many claims come in, how many are approved and how long each one takes to resolve.' },
      { title: 'Spot rising faults early, by part and production batch', text: 'See which faults are behind your claims, so a problem with one part or batch shows up before it gets expensive.' },
      { title: 'See how often your team agrees with Tara\u2019s suggestions', text: 'See which claims Tara handles, how often your team agrees with its suggestions and where your limits could change.' },
    ],
    scene: 'analytics',
  },
]

export const platform = [
  { icon: 'fileCheck', title: 'Audit trail on every claim', text: 'Evidence, guardrail applied, decision and reviewer, recorded and explainable.' },
  { icon: 'workflow', title: 'Works with your helpdesk, CRM and warranty system', text: 'Tara works inside the tools your team already uses.' },
  { icon: 'database', title: 'Your data stays in your systems', text: 'Claim and customer records stay in the helpdesk and warranty system you use today.' },
  { icon: 'graduationCap', title: 'Trained on real warranty claims', text: 'Thousands of warranty conversations and claims across product categories, plus your own manuals, policies and past decisions.' },
  { icon: 'globe', title: 'Consistent across channels', text: 'The same rules and the same outcome wherever the product was bought.' },
  { icon: 'shieldCheck', title: 'Consumer rights come first', text: 'Local consumer law sits above any automated decision, and any claim type can require human review.' },
] as const

export const compare = {
  rules: 'Rules-based claims automation',
  tara: 'Tara, AI agent for warranty claims',
  rows: [
    ['How claims arrive', 'Forms and portals', 'Chat, phone or live video, with photos and video'],
    ['Troubleshooting', 'None', 'Fixes product issues before a claim is opened'],
    ['Missing information', 'Claim stalls until someone chases it', 'Tara asks for it in the conversation'],
    ['Reading evidence', 'Manual', 'Reads receipts, serials, photos and video'],
    ['Decisions', 'Pass or fail on fixed fields', 'Uses your rules plus how similar claims were decided'],
    ['Exceptions', 'Sent to a queue', 'Sent with a summary and a recommended decision'],
    ['Fraud checks', 'Fixed rules on a few fields', 'Checks evidence, history and patterns on every claim'],
    ['Product insight', 'Reports from coded fields', 'Fault patterns from every conversation'],
  ] as const,
}

export const featureFaqs: { q: string; a: string }[] = [
  { q: 'How do you automate warranty claims processing?', a: 'Automating warranty claims processing means letting software collect claim details, validate eligibility, check coverage and decide routine claims, while people handle the exceptions. Tara does this through a conversation with the customer: it gathers evidence, runs the checks, handles routine claims within your guardrails and routes the rest to your team with a recommendation.' },
  { q: 'Which warranty claims can be handled automatically?', a: 'Usually routine, low-value claims with complete evidence and a clear match to your policy, such as a known fault on a product within its warranty term. You set guardrails for exactly which products, claim types and values Tara may handle on its own. Everything else goes to your team.' },
  { q: 'What is warranty claim adjudication?', a: 'Warranty claim adjudication is the decision on whether a claim is approved, rejected or partly covered, and what remedy applies. Within the guardrails you set, Tara handles routine claims and prepares a recommended decision for the ones your team reviews.' },
  { q: 'How does AI detect warranty fraud?', a: 'AI warranty fraud detection compares each claim with coverage rules, past claims and the evidence provided. Tara looks for duplicate serials or receipts, purchase dates outside coverage, mismatched products, damage your policy excludes and unusual claim patterns, and sends flagged claims to a person instead of approving them.' },
  { q: 'Will an AI agent reject genuine claims?', a: 'You control that with guardrails. Many teams send every rejection to a person, and Tara never rejects a claim on suspicion of fraud.' },
  { q: 'How does Tara validate proof of purchase?', a: 'Tara reads the receipt or invoice the customer uploads, extracts the retailer, date and product, and checks them against the serial number, your warranty term and any registration record you hold.' },
  { q: 'Can Tara handle claims for products bought from retailers and marketplaces?', a: 'Yes. Tara applies the same validation and decision rules whether the product was bought from your own store, a retailer, a dealer or a marketplace.' },
  { q: 'What’s the difference between recommend-only mode and automated decisions?', a: 'In recommend-only mode, Tara suggests a decision and a person confirms it. With automated decisions, Tara handles routine claims itself within your guardrails. Most teams start with recommendations and switch on automation claim type by claim type.' },
  { q: 'What warranty claims analytics does Tara provide?', a: 'Claim volumes, decisions, exception and approval rates, resolution times, and the faults behind claims by product, part, model and batch, plus how often reviewers agree with Tara’s recommendations.' },
  { q: 'Does Tara work with our existing warranty management system?', a: 'Yes. Tara works alongside your helpdesk, CRM and warranty system and saves claim records there.' },
]
