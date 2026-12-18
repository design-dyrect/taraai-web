// Home page content. Copy follows TARA.md section 8 (draft v1).

export const nav = [
  { href: '/features', label: 'Features' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/security', label: 'Security & Compliance' },
]

export const pains = [
  {
    id: 'customers',
    icon: 'users',
    title: 'Customers do the hard work',
    body: 'They search online, look for a support contact, wait in a queue, then email receipts, serial numbers and photos over several days, often for a problem that could have been fixed in minutes.',
  },
  {
    id: 'manual',
    icon: 'search',
    title: 'Your team checks every claim by hand',
    body: 'Agents verify purchase dates, serial numbers and warranty terms across separate systems, then decide. Similar claims get different outcomes depending on who handles them.',
  },
  {
    id: 'costly',
    icon: 'wrench',
    title: 'Fixable problems become costly claims',
    body: 'Setup errors, error codes and simple faults turn into replacements, returns and technician visits because nobody walked the customer through a fix first.',
  },
  {
    id: 'late',
    icon: 'chart',
    title: 'Product teams learn too late',
    body: 'Fault details sit in emails and call notes, so defect patterns by model or batch surface weeks after they start.',
  },
] as const

export const compareRows = [
  {
    generic: ['Text chat only', 'Customers have to type out the problem, even when it is easier to show it.'],
    tara: ['Chat, phone call or live video', 'Customers pick how they want help, and Tara can see the product on a video call.'],
  },
  {
    generic: ['Answers from help articles', 'It repeats what the manual says and stops when the fix is not written down.'],
    tara: ['Fixes the product on the call', 'Trained on real warranty claims, so it knows which faults customers can fix themselves.'],
  },
  {
    generic: ['Asks for files, then waits', 'Customers are sent off to email a receipt, and an agent checks it later.'],
    tara: ['Collects and checks the evidence', 'Receipt, serial number, photos and video are gathered and checked in the same conversation.'],
  },
  {
    generic: ['Cannot decide a claim', 'Every warranty question ends with a handover to your team.'],
    tara: ['Decides within your guardrails', 'Checks coverage against your policy, approves routine claims and sends the rest to you.'],
  },
  {
    generic: ['Opens a ticket', 'The repair, replacement or return is still arranged by hand.'],
    tara: ['Arranges the resolution', 'Books the repair, replacement or return and keeps the customer updated.'],
  },
  {
    generic: ['Leaves you chat logs', 'Fault trends stay buried in transcripts.'],
    tara: ['Shows you fault patterns', 'See which products, parts and batches cause the most claims.'],
  },
] as const

export const features = [
  {
    id: 'conversations',
    tint: 'ember',
    eyebrow: 'Omnichannel warranty support',
    title: 'Let customers report product issues by chat, phone or live video',
    subs: [
      { title: 'Customers choose chat, a phone call or live video', text: 'Customers describe problems in different ways. Some want to type, some want to talk, and some just want to show you what\u2019s wrong. Tara gives them the choice: chat, a phone call, or a live video session where they point their camera at the product.' },
      { title: 'Customers show the fault with photos and video', text: 'Customers can also upload photos and videos of damage, error lights or installation problems.' },
      { title: 'Tara asks the follow-up questions instead of a long claim form', text: 'Tara uses what it sees and hears to identify the product, understand the fault and ask the right follow-up questions, so customers don\u2019t have to repeat themselves or decode a claim form.' },
    ],
    points: ['Chat on your website or app', 'Voice support over phone or in-app calls', 'Live video to show the fault in real time', 'Photo and video uploads as claim evidence'],
  },
  {
    id: 'troubleshooting',
    tint: 'sky',
    eyebrow: 'AI troubleshooting for products',
    title: 'Fix product issues before they turn into warranty claims',
    subs: [
      { title: 'Tara troubleshoots before a claim is opened', text: 'Many warranty contacts aren\u2019t defects. They\u2019re setup mistakes, settings, error codes or parts that need cleaning or resetting. Tara troubleshoots first, using your product manuals, warranty policies and how similar issues were resolved before.' },
      { title: 'Answers to technical and non-technical questions', text: 'Tara handles both technical questions (\u201cWhy is my unit showing E21?\u201d) and non-technical ones (\u201cIs my product still under warranty?\u201d, \u201cWhere is my replacement?\u201d).' },
      { title: 'A working fix resolves the issue on the call', text: 'When the fix works, the issue is resolved on the call and the conversation is saved to your helpdesk. Returns and technician visits are booked only when they are really needed.' },
    ],
    points: ['Step-by-step guided fixes grounded in your own documentation', 'Answers on coverage, policy terms, claim status and service locations', 'Fewer unnecessary replacements, returns and site visits'],
  },
  {
    id: 'decisions',
    tint: 'sage',
    eyebrow: 'Warranty claim automation',
    title: 'Decide routine warranty claims automatically, within the limits you set',
    subs: [
      { title: 'Proof of purchase and fault evidence, collected in the chat', text: 'When a claim is needed, Tara collects the evidence in the conversation: proof of purchase, serial number, purchase date, and photos or video of the fault.' },
      { title: 'Warranty coverage checked automatically', text: 'It checks coverage against your warranty terms and the claim history for that product and customer.' },
      { title: 'Routine claims decided within your guardrails', text: 'For routine and similar claims, Tara makes the decision automatically, based on how comparable claims were decided before and the guardrails your team sets. You choose which claim types, products and values Tara can decide on its own.' },
      { title: 'Start with Tara recommending, not deciding', text: 'Many teams start in recommend-only mode and switch on automated decisions one claim type at a time.' },
    ],
    points: ['Proof of purchase and serial number collected in the conversation', 'Coverage and eligibility checked automatically', 'Decisions based on historical claim outcomes and your rules', 'Guardrails by product, claim type and claim value', 'Recommend-only mode before switching on automation'],
  },
  {
    id: 'review',
    tint: 'sand',
    eyebrow: 'Human review for exceptions',
    title: 'Send complex and high-value claims to your team with a recommended decision',
    subs: [
      { title: 'Complex and high-value claims go to your team', text: 'Some claims need a person: high-value products, unusual damage, missing evidence, signs of misuse or fraud, or anything outside your policy. Tara\u2019s evaluation layer checks every conversation and routes these exceptions to your team.' },
      { title: 'Each exception arrives with a recommended decision', text: 'Your reviewer doesn\u2019t start from scratch. They receive a summary of the conversation, the evidence collected, the coverage check and a recommended decision based on how similar claims were handled and your warranty policy.' },
      { title: 'Your reviewer approves, changes or rejects it', text: 'They approve, change or reject it, and Tara follows up with the customer.' },
    ],
    points: ['Exceptions defined by your rules: value, risk, product or policy', 'Chat summary, evidence and recommended decision in one view', 'Approve or override in a click'],
  },
] as const

export const capabilities = [
  { icon: 'packageCheck', title: 'Guided repair, replacement and return', body: 'After a decision, Tara guides customers through repair, replacement or return steps, so nothing stalls between approval and resolution.' },
  { icon: 'chartColumn', title: 'Warranty claims analytics by product', body: 'See claim volumes, decisions, exception rates and the faults behind them by product and model.' },
  { icon: 'userCheck', title: 'Your team reviews exceptions, not every ticket', body: 'Your team reviews exceptions and trends instead of every ticket, and sees what Tara decided and why.' },
  { icon: 'fileCheck', title: 'An audit trail for every decision', body: 'Each claim records the evidence, the guardrail applied, the decision and who reviewed it.' },
  { icon: 'workflow', title: 'Works with your helpdesk, CRM and warranty system', body: 'Connects to the helpdesk, CRM and warranty system your team already uses.' },
  { icon: 'globe', title: 'The same decision wherever the product was bought', body: 'Similar claims get similar outcomes, wherever the product was bought and whoever the customer is.' },
]

export const steps = [
  { title: 'Connect your knowledge', body: 'Add product manuals, warranty terms, FAQs and past claim decisions.', mode: null },
  { title: 'Set your guardrails', body: 'Choose what Tara can decide on its own, by product, claim type and value, and what always goes to a person.', mode: null },
  { title: 'Start in recommend-only mode', body: 'Tara suggests decisions, your team confirms them, and you track accuracy.', mode: 'Recommend only' },
  { title: 'Switch on automated decisions', body: "Turn on automation claim type by claim type once you're happy with the results.", mode: 'Automated' },
]

export const controls = [
  {
    icon: 'database', title: 'Your data stays in your systems', short: 'Where it is stored', example: 'Your helpdesk and warranty system, nowhere else',
    body: 'Tara connects to the helpdesk, CRM and warranty system you already use, so customer and claim records stay where they are today.',
  },
  {
    icon: 'bot', title: 'Customers know they are talking to AI', short: 'What the customer was told', example: '\u201cYou\u2019re speaking with Tara, an AI agent\u201d',
    body: "Customers are told they're speaking with an AI agent at the start of every chat, call and video.",
  },
  {
    icon: 'sliders', title: 'Your guardrails come first', short: 'Guardrail applied', example: 'Battery claims under $500: Tara may approve',
    body: 'You choose what Tara can decide on its own, and local consumer rights sit above any automated decision.',
  },
  {
    icon: 'fileCheck', title: 'Every decision on record', short: 'Audit trail', example: 'Receipt, photos, decision and reviewer saved',
    body: 'Each claim keeps its evidence, the guardrail applied, the decision and who reviewed it, so any outcome can be traced and explained.',
  },
] as const

export const industries = [
  {
    kind: 'appliance',
    title: 'Home appliances',
    body: 'Tara reads the error code on a video call, fixes setup mistakes on the spot and books a technician only for real faults.',
    tags: ['Error codes', 'Leaks', 'Installation'],
  },
  {
    kind: 'electronics',
    title: 'Consumer electronics',
    body: 'Tara walks customers through resets and settings first, then checks for drops or liquid damage before approving a replacement.',
    tags: ['Power', 'Display', 'Connectivity'],
  },
  {
    kind: 'ebike',
    title: 'E-bikes and mobility',
    body: 'Tara checks the battery, motor and frame serial against the warranty and asks for a short riding video before deciding.',
    tags: ['Battery', 'Motor', 'Frame'],
  },
  {
    kind: 'fitness',
    title: 'Fitness equipment',
    body: 'Tara tells an assembly mistake from a real defect, so a loose belt gets fixed on the call instead of becoming a return.',
    tags: ['Assembly', 'Belt', 'Motor'],
  },
  {
    kind: 'tools',
    title: 'Power tools and outdoor',
    body: 'Tara separates normal wear and misuse from manufacturing faults, and checks battery age against the warranty term.',
    tags: ['Battery', 'Motor', 'Wear'],
  },
] as const

export const teams = [
  {
    role: 'Customer support leaders',
    title: 'Tara resolves routine claims, your team handles the rest',
    body: 'Customers get an answer straight away. Your agents only see the claims Tara can\u2019t decide.',
  },
  {
    role: 'Warranty and after-sales',
    title: 'Tara checks every claim against your warranty policy',
    body: 'It confirms the purchase date and warranty period before deciding, so the same claim always gets the same answer.',
  },
  {
    role: 'Finance',
    title: 'You decide how much Tara can approve',
    body: 'Set a limit, such as $500. Claims above it wait for a person to approve them.',
  },
  {
    role: 'Product and quality',
    title: 'Tara shows you which products fail most',
    body: 'See the most reported faults for each product, updated as customers report them.',
  },
] as const

export const faqs: { q: string; a: string; link?: { href: string; label: string } }[] = [
  {
    q: 'What is an AI agent for warranty claims processing?',
    a: 'An AI agent for warranty claims processing talks to customers about product issues, collects claim details and evidence, checks warranty coverage and makes or recommends a decision. Tara also troubleshoots first, so many issues are fixed without a claim, and routes complex claims to your team.',
  },
  {
    q: 'Can AI approve warranty claims automatically?',
    a: 'Yes, within limits you set. Tara can automatically decide routine claims that match your rules and how similar claims were decided before. High-value, unusual or unclear claims go to a person with a decision recommended from your claim history and policy. You decide which claim types are automated.',
  },
  {
    q: 'How does Tara decide which claims need a human?',
    a: "Tara's evaluation layer checks every conversation against your guardrails, such as claim value, product, missing evidence, policy exceptions or signs of misuse. Anything outside those limits is routed to your team with a summary, the evidence and a recommendation.",
  },
  {
    q: 'How do customers contact Tara?',
    a: 'Customers choose how they want to reach you: chat, a phone call or a live video session. They can also upload photos and videos of the fault.',
  },
  {
    q: 'What data is Tara trained on?',
    a: "Tara is trained on thousands of real warranty claims and support conversations. When you set it up, your own manuals, policies and past claim decisions are added, so it reflects your products and rules.",
  },
  {
    q: 'How is Tara different from a general AI chatbot or helpdesk AI?',
    a: 'General AI support agents answer questions on any topic but have to be taught warranty rules from scratch. Tara is built for warranty work: troubleshooting products, collecting proof of purchase, checking coverage, deciding routine claims and preparing exceptions for review.',
  },
  {
    q: 'Does Tara replace our warranty management system or helpdesk?',
    a: 'No. Tara handles customer conversations and claim decisions and works alongside your existing helpdesk, CRM and warranty system.',
  },
  {
    q: 'How does Tara help with warranty fraud and leakage?',
    a: "Tara checks every claim against coverage dates, serial numbers and claim history before a decision. Claims that don't match, or that look unusual, go to your team for review instead of being approved automatically.",
  },
  {
    q: 'Which industries is Tara built for?',
    a: 'Tara is built for OEMs and product brands with physical products, including home appliances, consumer electronics, e-bikes, fitness equipment and power tools.',
  },
  {
    q: 'How long does it take to get started?',
    a: 'You connect your manuals, policies and claim history, set guardrails, and start in recommend-only mode.',
  },
  {
    q: 'Does Tara follow AI and consumer protection rules?',
    a: "Tara tells customers they're speaking with an AI and keeps a full audit trail of every decision. Your guardrails can require human review for any decision type.",
    link: { href: '/security', label: 'For details, see Security and Compliance.' },
  },
]
