export const MODES = [
  {
    id: 'standard',
    label: 'Standard',
    description: 'Balanced, clean prose that clears AI phrasing without changing your intent.',
  },
  {
    id: 'conversational',
    label: 'Conversational',
    description: 'Warm, direct phrasing with natural contractions and varied rhythm.',
  },
  {
    id: 'academic',
    label: 'Academic',
    description: 'Clear, scholarly precision without robotic filler or bloated adjectives.',
  },
  {
    id: 'professional',
    label: 'Professional',
    description: 'Crisp, credible business prose built for memos, briefs, and outreach.',
  },
  {
    id: 'creative',
    label: 'Creative',
    description: 'Expressive cadence with sharper verbs and fresher transitions.',
  },
];

export const INTENSITIES = [
  { id: 'light', label: 'Light', description: 'Fixes overt AI clichés while keeping structure.' },
  { id: 'balanced', label: 'Balanced', description: 'Rewrites filler, rhythm, and stiff phrasing.' },
  { id: 'deep', label: 'Deep', description: 'Reshapes sentence cadence and voice thoroughly.' },
];

export const SAMPLES = [
  {
    id: 'essay',
    label: 'Essay',
    mode: 'academic',
    text: `In today's fast-paced world, it is important to note that artificial intelligence plays a crucial role in reshaping modern education. Furthermore, educators must navigate the complexities of this ever-evolving landscape to foster critical thinking among students. A comprehensive approach serves as a testament to how technology can seamlessly integrate into classrooms without diminishing human creativity.

Moreover, delving into personalized learning tools unlocks a plethora of opportunities for learners from myriad backgrounds. In conclusion, leveraging these robust innovations is paramount for empowering the next generation of scholars.`,
  },
  {
    id: 'marketing',
    label: 'Marketing',
    mode: 'conversational',
    text: `Are you ready to elevate your workflow to the next level? Our groundbreaking platform is a true game-changer designed to empower teams and streamline operations across a holistic ecosystem. By utilizing cutting-edge automation, organizations can effortlessly unlock unprecedented productivity and achieve seamless collaboration.

It is worth noting that modern businesses cannot afford to overlook the transformative power of unified data. Embark on a journey toward smarter execution today, and discover a comprehensive solution tailored to meet your dynamic needs.`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    mode: 'professional',
    text: `In today's rapidly changing business landscape, adaptability is not just an advantage—it is paramount. Over the past year, I have had the privilege to delve into cross-functional product strategy, and the experience has been a testament to the power of resilient leadership.

Furthermore, fostering open communication plays a pivotal role in navigating the complexities of remote collaboration. Ultimately, embracing a comprehensive mindset allows teams to leverage their collective strengths and drive meaningful, transformative results.`,
  },
  {
    id: 'email',
    label: 'Email',
    mode: 'standard',
    text: `I hope this email finds you well. I am writing to shed light on our upcoming Q3 product roadmap and underscore the importance of aligning our engineering priorities before Friday's review.

Additionally, it is important to note that utilizing our updated analytics pipeline will facilitate faster decision-making across every department. Please do not hesitate to reach out if you would like to delve further into these robust proposals prior to our scheduled meeting.`,
  },
];

// Cue patterns used both for detection/inspection and analysis scoring
const AI_CUE_PATTERNS = [
  { regex: /\bin today['’]s fast-paced world\b/gi, label: 'Overused AI opener', category: 'opener' },
  { regex: /\bin today['’]s rapidly changing (?:world|landscape|environment)\b/gi, label: 'Formulaic opener', category: 'opener' },
  { regex: /\bi hope this (?:email|message|note) finds you well\b/gi, label: 'Template email cliché', category: 'opener' },
  { regex: /\bit is important to note that\b/gi, label: 'Throat-clearing filler', category: 'filler' },
  { regex: /\bit is worth noting that\b/gi, label: 'Throat-clearing filler', category: 'filler' },
  { regex: /\bit goes without saying that\b/gi, label: 'Throat-clearing filler', category: 'filler' },
  { regex: /\bdelv(?:e|es|ed|ing) (?:deeper |further )?into\b/gi, label: 'Classic AI verb cliché', category: 'cliche' },
  { regex: /\bdelv(?:e|es|ed|ing)\b/gi, label: 'Overused AI verb', category: 'cliche' },
  { regex: /\btapestry\b/gi, label: 'Overused AI metaphor', category: 'cliche' },
  { regex: /\bserves as a testament to\b/gi, label: 'Inflated AI phrase', category: 'cliche' },
  { regex: /\bis a testament to\b/gi, label: 'Inflated AI phrase', category: 'cliche' },
  { regex: /\btestament to\b/gi, label: 'Overused AI noun', category: 'cliche' },
  { regex: /\bnavigat(?:e|es|ed|ing) the complexities(?: of)?\b/gi, label: 'Stock AI metaphor', category: 'cliche' },
  { regex: /\bembark on a journey\b/gi, label: 'Stock AI metaphor', category: 'cliche' },
  { regex: /\bplays a (?:crucial|pivotal|vital|key) role in\b/gi, label: 'Padded verb phrase', category: 'filler' },
  { regex: /\bshed(?:s|ding)? light on\b/gi, label: 'Stock AI idiom', category: 'cliche' },
  { regex: /\bserves as a\b/gi, label: 'Wordy copula', category: 'filler' },
  { regex: /\bever-evolving\b/gi, label: 'AI compound cliché', category: 'buzzword' },
  { regex: /\brealm of\b/gi, label: 'Overused AI framing', category: 'cliche' },
  { regex: /\bin the landscape of\b/gi, label: 'Overused AI framing', category: 'cliche' },
  { regex: /\b(?:business|digital|modern) landscape\b/gi, label: 'Generic AI noun', category: 'cliche' },
  { regex: /\bgame-changer\b/gi, label: 'Hype buzzword', category: 'buzzword' },
  { regex: /\bgroundbreaking\b/gi, label: 'Hype adjective', category: 'buzzword' },
  { regex: /\btransformative\b/gi, label: 'Inflated adjective', category: 'buzzword' },
  { regex: /\bunprecedented\b/gi, label: 'Inflated adjective', category: 'buzzword' },
  { regex: /\bcomprehensive\b/gi, label: 'AI filler adjective', category: 'buzzword' },
  { regex: /\bholistic\b/gi, label: 'Corporate AI buzzword', category: 'buzzword' },
  { regex: /\brobust\b/gi, label: 'Overused AI adjective', category: 'buzzword' },
  { regex: /\bseamless(?:ly)?\b/gi, label: 'Overused AI modifier', category: 'buzzword' },
  { regex: /\beffortlessly\b/gi, label: 'Promotional adverb', category: 'buzzword' },
  { regex: /\bparamount\b/gi, label: 'Stiff intensifier', category: 'buzzword' },
  { regex: /\bpivotal\b/gi, label: 'Overused AI adjective', category: 'buzzword' },
  { regex: /\bmyriad(?: of)?\b/gi, label: 'AI quantifier cliché', category: 'buzzword' },
  { regex: /\ba plethora of\b/gi, label: 'AI quantifier cliché', category: 'buzzword' },
  { regex: /\bplethora\b/gi, label: 'AI quantifier cliché', category: 'buzzword' },
  { regex: /\butiliz(?:e|es|ed|ing)\b/gi, label: 'Stiff substitute for use', category: 'buzzword' },
  { regex: /\bleverag(?:e|es|ed|ing)\b/gi, label: 'Corporate buzzword', category: 'buzzword' },
  { regex: /\bfoster(?:s|ed|ing)?\b/gi, label: 'Overused AI verb', category: 'buzzword' },
  { regex: /\bunderscor(?:e|es|ed|ing)\b/gi, label: 'Overused AI verb', category: 'buzzword' },
  { regex: /\bempower(?:s|ed|ing)?\b/gi, label: 'Marketing buzzword', category: 'buzzword' },
  { regex: /\bstreamlin(?:e|es|ed|ing)\b/gi, label: 'Corporate buzzword', category: 'buzzword' },
  { regex: /\belevat(?:e|es|ed|ing)\b/gi, label: 'Marketing buzzword', category: 'buzzword' },
  { regex: /\bfacilitat(?:e|es|ed|ing)\b/gi, label: 'Stiff verb', category: 'buzzword' },
  { regex: /\bunlock(?:s|ed|ing)?\b/gi, label: 'Hype AI verb', category: 'buzzword' },
  { regex: /\bcutting-edge\b/gi, label: 'Stock hype phrase', category: 'buzzword' },
  { regex: /\becosystem\b/gi, label: 'Corporate buzzword', category: 'buzzword' },
  { regex: /\bsynergy\b/gi, label: 'Corporate cliché', category: 'buzzword' },
  { regex: /\bto the next level\b/gi, label: 'Marketing cliché', category: 'cliche' },
  { regex: /\bplease do not hesitate to reach out\b/gi, label: 'Robotic email sign-off', category: 'filler' },
  { regex: /\bin conclusion,\b/gi, label: 'Mechanical transition', category: 'transition' },
  { regex: /\bfurthermore,\b/gi, label: 'Mechanical transition', category: 'transition' },
  { regex: /\bmoreover,\b/gi, label: 'Mechanical transition', category: 'transition' },
  { regex: /\badditionally,\b/gi, label: 'Mechanical transition', category: 'transition' },
  { regex: /\bultimately,\b/gi, label: 'Stock wrap-up adverb', category: 'transition' },
  { regex: /\bhad the privilege to\b/gi, label: 'Formulaic LinkedIn phrasing', category: 'filler' },
  { regex: /\bmeaningful,\s*transformative\b/gi, label: 'Stacked AI adjectives', category: 'buzzword' },
];

// Multi-word phrase rewrite table
const PHRASE_RULES = [
  {
    pattern: /\bin today['’]s fast-paced world,?\s*/gi,
    variants: {
      standard: ['Today, ', 'Right now, ', 'These days, '],
      conversational: ['Right now, ', 'These days, ', ''],
      academic: ['In contemporary practice, ', 'Today, ', 'In recent years, '],
      professional: ['Today, ', 'In the current market, ', 'Right now, '],
      creative: ['Right now, ', 'These days, ', 'Look around today: '],
    },
    label: 'Fast-paced world opener',
  },
  {
    pattern: /\bin today['’]s rapidly changing (?:business |digital |modern )?(?:world|landscape|environment),?\s*/gi,
    variants: {
      standard: ['Today, ', 'As conditions shift, ', 'Right now, '],
      conversational: ['With everything moving so quickly, ', 'These days, ', 'Right now, '],
      academic: ['In shifting conditions, ', 'At present, ', 'As the field changes, '],
      professional: ['With markets shifting fast, ', 'Right now, ', 'In this climate, '],
      creative: ['With the ground shifting under us, ', 'Right now, ', 'These days, '],
    },
    label: 'Rapidly changing opener',
  },
  {
    pattern: /\bi hope this (?:email|message|note) finds you well\.?\s*/gi,
    variants: {
      standard: ['Hope your week is going well. ', 'Hope you are doing well. ', ''],
      conversational: ['Hope your week is off to a good start. ', 'Hope all is well on your end. ', ''],
      academic: ['I hope you are well. ', 'Best regards, and ', ''],
      professional: ['Hope your week is going smoothly. ', 'Thanks for taking a look at this. ', ''],
      creative: ['Hope this note catches you at a calm moment. ', 'Hope your week is treating you well. ', ''],
    },
    label: 'Template email greeting',
  },
  {
    pattern: /(^|[.!?]\s+|\n+)it is important to note that\s+/gi,
    variants: {
      standard: ['$1', '$1Notably, ', '$1Keep in mind that '],
      conversational: ['$1', '$1Worth keeping in mind: ', '$1Notice that '],
      academic: ['$1', '$1Notably, ', '$1Evidence shows that '],
      professional: ['$1', '$1Key point: ', '$1Notably, '],
      creative: ['$1', '$1Here is the catch: ', '$1Notice how '],
    },
    keepGroup1: true,
    label: 'Important-to-note filler',
  },
  {
    pattern: /\bit is important to note that\s+/gi,
    variants: {
      standard: ['', '', ''],
      conversational: ['', '', ''],
      academic: ['', '', ''],
      professional: ['', '', ''],
      creative: ['', '', ''],
    },
    label: 'Important-to-note mid-sentence filler',
  },
  {
    pattern: /(^|[.!?]\s+|\n+)it is worth noting that\s+/gi,
    variants: {
      standard: ['$1', '$1Note that ', '$1Worth noting: '],
      conversational: ['$1', '$1One thing to keep in mind is that ', '$1Also, '],
      academic: ['$1', '$1Notably, ', '$1It bears noting that '],
      professional: ['$1', '$1One detail to flag: ', '$1Note that '],
      creative: ['$1', '$1Interestingly, ', '$1Take a closer look: '],
    },
    keepGroup1: true,
    label: 'Worth-noting filler',
  },
  {
    pattern: /\bit is worth noting that\s+/gi,
    variants: {
      standard: ['', '', ''],
      conversational: ['', '', ''],
      academic: ['', '', ''],
      professional: ['', '', ''],
      creative: ['', '', ''],
    },
    label: 'Worth-noting mid-sentence filler',
  },
  {
    pattern: /\bit goes without saying that\s+/gi,
    variants: {
      standard: ['Naturally, ', 'Clearly, ', ''],
      conversational: ['Of course, ', 'Obviously, ', ''],
      academic: ['Clearly, ', 'Evidently, ', ''],
      professional: ['Clearly, ', 'As expected, ', ''],
      creative: ['Of course, ', '', 'No surprise: '],
    },
    label: 'Goes-without-saying filler',
  },
  {
    pattern: /\bplease do not hesitate to reach out\b/gi,
    variants: {
      standard: ['feel free to reach out', 'let me know', 'get in touch'],
      conversational: ['just reply here', 'drop me a note', 'let me know'],
      academic: ['please contact me', 'feel free to write', 'reach out directly'],
      professional: ['reach out anytime', 'let me know', 'send a note anytime'],
      creative: ['drop me a line', 'reply anytime', 'let me know'],
    },
    label: 'Robotic email closing',
  },
  {
    pattern: /\bplays a (?:crucial|pivotal|vital|key) role in\b/gi,
    variants: {
      standard: ['helps shape', 'is central to', 'directly affects'],
      conversational: ['really drives', 'matters a lot for', 'is central to'],
      academic: ['is central to', 'is instrumental in', 'contributes directly to'],
      professional: ['is central to', 'helps guide', 'directly supports'],
      creative: ['anchors', 'helps guide', 'carries real weight in'],
    },
    label: 'Crucial-role padding',
  },
  {
    pattern: /\bserves as a testament to\b/gi,
    variants: {
      standard: ['shows', 'proves', 'reflects'],
      conversational: ['shows just', 'proves', 'highlights'],
      academic: ['demonstrates', 'illustrates', 'reflects'],
      professional: ['demonstrates', 'proves', 'underscores'],
      creative: ['speaks directly to', 'proves', 'shows'],
    },
    label: 'Testament-to cliché',
  },
  {
    pattern: /\bis a testament to\b/gi,
    variants: {
      standard: ['shows', 'reflects', 'proves'],
      conversational: ['shows', 'is clear proof of', 'highlights'],
      academic: ['demonstrates', 'reflects', 'evidences'],
      professional: ['proves', 'reflects', 'highlights'],
      creative: ['speaks to', 'proves', 'captures'],
    },
    label: 'Testament-to cliché',
  },
  {
    pattern: /\bhas been a testament to\b/gi,
    variants: {
      standard: ['has shown', 'has proven', 'reflects'],
      conversational: ['showed me', 'proved', 'highlighted'],
      academic: ['has demonstrated', 'reflects', 'illustrated'],
      professional: ['has shown', 'proved', 'reinforced'],
      creative: ['showed me firsthand', 'proved', 'revealed'],
    },
    label: 'Testament-to cliché',
  },
  {
    pattern: /\bnavigating the complexities of\b/gi,
    variants: {
      standard: ['handling the messy realities of', 'working through', 'managing'],
      conversational: ['figuring out', 'working through', 'dealing with'],
      academic: ['addressing the challenges of', 'examining', 'working through'],
      professional: ['managing', 'working through', 'handling'],
      creative: ['untangling', 'making sense of', 'finding a way through'],
    },
    label: 'Navigating complexities',
  },
  {
    pattern: /\bnavigat(?:e|es|ed) the complexities of\b/gi,
    variants: {
      standard: ['handle the messy realities of', 'work through', 'manage'],
      conversational: ['figure out', 'work through', 'deal with'],
      academic: ['address the challenges of', 'examine', 'work through'],
      professional: ['manage', 'work through', 'handle'],
      creative: ['untangle', 'make sense of', 'find a way through'],
    },
    label: 'Navigating complexities',
  },
  {
    pattern: /\bembark on a journey toward\b/gi,
    variants: {
      standard: ['start working toward', 'move toward', 'begin building'],
      conversational: ['get started on', 'head toward', 'begin'],
      academic: ['initiate progress toward', 'begin moving toward', 'pursue'],
      professional: ['begin moving toward', 'start building', 'transition to'],
      creative: ['step into', 'set out toward', 'begin'],
    },
    label: 'Embark-on-journey cliché',
  },
  {
    pattern: /\bembark on a journey\b/gi,
    variants: {
      standard: ['get started', 'begin', 'set out'],
      conversational: ['get started', 'jump in', 'begin'],
      academic: ['begin', 'initiate a process', 'set out'],
      professional: ['get started', 'launch', 'begin'],
      creative: ['set out', 'begin', 'step forward'],
    },
    label: 'Embark-on-journey cliché',
  },
  {
    pattern: /\bshed light on\b/gi,
    variants: {
      standard: ['clarify', 'explain', 'walk through'],
      conversational: ['walk through', 'share details on', 'explain'],
      academic: ['clarify', 'illuminate', 'examine'],
      professional: ['outline', 'clarify', 'share an update on'],
      creative: ['bring out', 'open up', 'trace'],
    },
    label: 'Shed-light-on idiom',
  },
  {
    pattern: /\bdelving (?:deeper |further )?into\b/gi,
    variants: {
      standard: ['looking closely at', 'digging into', 'exploring'],
      conversational: ['digging into', 'trying out', 'exploring'],
      academic: ['examining', 'investigating', 'analyzing'],
      professional: ['working closely on', 'digging into', 'exploring'],
      creative: ['diving into', 'unpacking', 'exploring'],
    },
    label: 'Delving-into cliché',
  },
  {
    pattern: /\bdelve (?:deeper |further )?into\b/gi,
    variants: {
      standard: ['look closely at', 'dig into', 'explore'],
      conversational: ['dig into', 'get into', 'explore'],
      academic: ['examine', 'investigate', 'analyze'],
      professional: ['dig into', 'review', 'explore'],
      creative: ['dive into', 'unpack', 'trace'],
    },
    label: 'Delve-into cliché',
  },
  {
    pattern: /\ba plethora of\b/gi,
    variants: {
      standard: ['plenty of', 'a wide range of', 'many'],
      conversational: ['loads of', 'tons of', 'plenty of'],
      academic: ['numerous', 'a wide variety of', 'many'],
      professional: ['dozens of', 'a wide set of', 'many'],
      creative: ['a flood of', 'plenty of', 'scores of'],
    },
    label: 'Plethora quantifier',
  },
  {
    pattern: /\ba myriad of\b/gi,
    variants: {
      standard: ['many', 'dozens of', 'various'],
      conversational: ['all kinds of', 'plenty of', 'different'],
      academic: ['numerous', 'diverse', 'varied'],
      professional: ['many', 'diverse', 'numerous'],
      creative: ['countless', 'all kinds of', 'dozens of'],
    },
    label: 'Myriad quantifier',
  },
  {
    pattern: /\bmyriad\b/gi,
    variants: {
      standard: ['many', 'varied', 'diverse'],
      conversational: ['all kinds of', 'many', 'different'],
      academic: ['numerous', 'diverse', 'varied'],
      professional: ['diverse', 'many', 'numerous'],
      creative: ['countless', 'varied', 'all sorts of'],
    },
    label: 'Myriad quantifier',
  },
  {
    pattern: /\bto the next level\b/gi,
    variants: {
      standard: ['much further', 'even further', 'forward'],
      conversational: ['even further', 'past the busywork', 'forward'],
      academic: ['further', 'to higher standards', 'forward'],
      professional: ['further', 'to higher output', 'forward'],
      creative: ['into sharper focus', 'further', 'beyond the usual'],
    },
    label: 'Next-level cliché',
  },
  {
    pattern: /\bhave had the privilege to\b/gi,
    variants: {
      standard: ['got to', 'was fortunate to', 'worked to'],
      conversational: ['got to', 'had the chance to', 'spent time trying to'],
      academic: ['had the opportunity to', 'worked to', 'was able to'],
      professional: ['got the chance to', 'worked directly to', 'had the opportunity to'],
      creative: ['got to', 'spent months trying to', 'stepped in to'],
    },
    label: 'LinkedIn privilege phrasing',
  },
  {
    pattern: /\bhad the privilege to\b/gi,
    variants: {
      standard: ['got to', 'was fortunate to', 'worked to'],
      conversational: ['got to', 'had the chance to', 'spent time trying to'],
      academic: ['had the opportunity to', 'worked to', 'was able to'],
      professional: ['got the chance to', 'worked directly to', 'had the opportunity to'],
      creative: ['got to', 'spent months trying to', 'stepped in to'],
    },
    label: 'LinkedIn privilege phrasing',
  },
  {
    pattern: /\bunlocks (?:a plethora of |new |unprecedented )?/gi,
    variants: {
      standard: ['opens up ', 'creates ', 'brings '],
      conversational: ['opens up ', 'gives you ', 'brings '],
      academic: ['opens up ', 'enables ', 'creates '],
      professional: ['opens up ', 'delivers ', 'creates '],
      creative: ['opens up ', 'sparks ', 'brings '],
    },
    label: 'Unlocks hype verb',
  },
  {
    pattern: /\bunlock (?:a plethora of |new |unprecedented )?/gi,
    variants: {
      standard: ['open up ', 'create ', 'deliver '],
      conversational: ['open up ', 'get ', 'free up '],
      academic: ['open up ', 'enable ', 'produce '],
      professional: ['open up ', 'deliver ', 'achieve '],
      creative: ['open up ', 'spark ', 'uncover '],
    },
    label: 'Unlock hype verb',
  },
  {
    pattern: /\bserves as a\b/gi,
    variants: {
      standard: ['acts as a', 'is a', 'works as a'],
      conversational: ['is a', 'works like a', 'acts like a'],
      academic: ['functions as a', 'represents a', 'is a'],
      professional: ['acts as a', 'works as a', 'is a'],
      creative: ['stands as a', 'reads like a', 'works as a'],
    },
    label: 'Serves-as-a phrasing',
  },
  {
    pattern: /\bin order to\b/gi,
    variants: {
      standard: ['to', 'to help', 'so we can'],
      conversational: ['to', 'so you can', 'to'],
      academic: ['to', 'in order to', 'to'],
      professional: ['to', 'so we can', 'to'],
      creative: ['to', 'so', 'to'],
    },
    label: 'Wordy infinitive',
  },
  {
    pattern: /\bdue to the fact that\b/gi,
    variants: {
      standard: ['because', 'since', 'given that'],
      conversational: ['because', 'since', 'seeing as'],
      academic: ['because', 'since', 'given that'],
      professional: ['because', 'since', 'as'],
      creative: ['because', 'since', 'given how'],
    },
    label: 'Wordy causal phrase',
  },
  {
    pattern: /\bprior to\b/gi,
    variants: {
      standard: ['before', 'ahead of', 'before'],
      conversational: ['before', 'ahead of', 'before'],
      academic: ['before', 'prior to', 'preceding'],
      professional: ['before', 'ahead of', 'before'],
      creative: ['before', 'ahead of', 'leading into'],
    },
    label: 'Formal preposition',
  },
  {
    pattern: /\bin the realm of\b/gi,
    variants: {
      standard: ['in', 'within', 'across'],
      conversational: ['in', 'when it comes to', 'around'],
      academic: ['within', 'in the field of', 'across'],
      professional: ['in', 'across', 'within'],
      creative: ['across', 'inside', 'when it comes to'],
    },
    label: 'Realm-of cliché',
  },
  {
    pattern: /\b(?:business|digital|modern) landscape\b/gi,
    variants: {
      standard: ['market', 'field', 'environment'],
      conversational: ['world', 'space', 'market'],
      academic: ['field', 'context', 'environment'],
      professional: ['market', 'industry', 'sector'],
      creative: ['scene', 'world', 'terrain'],
    },
    label: 'Landscape cliché',
  },
  {
    pattern: /\bever-evolving\b/gi,
    variants: {
      standard: ['fast-changing', 'shifting', 'changing'],
      conversational: ['constantly changing', 'fast-moving', 'shifting'],
      academic: ['changing', 'dynamic', 'shifting'],
      professional: ['fast-moving', 'changing', 'evolving'],
      creative: ['restless', 'shifting', 'fast-moving'],
    },
    label: 'Ever-evolving cliché',
  },
  {
    pattern: /\bmeaningful,\s*transformative\b/gi,
    variants: {
      standard: ['lasting, practical', 'real, lasting', 'tangible'],
      conversational: ['real, lasting', 'genuine', 'tangible'],
      academic: ['substantive, lasting', 'measurable', 'durable'],
      professional: ['measurable, lasting', 'concrete', 'tangible'],
      creative: ['lasting, tangible', 'real', 'genuine'],
    },
    label: 'Stacked AI adjectives',
  },
  {
    pattern: /\bcutting-edge\b/gi,
    variants: {
      standard: ['modern', 'up-to-date', 'current'],
      conversational: ['smart', 'modern', 'fresh'],
      academic: ['contemporary', 'current', 'recent'],
      professional: ['modern', 'current', 'practical'],
      creative: ['fresh', 'sharp', 'modern'],
    },
    label: 'Cutting-edge hype',
  },
  {
    pattern: /\ba true game-changer\b/gi,
    variants: {
      standard: ['a clear turning point', 'a major shift', 'a meaningful upgrade'],
      conversational: ['a huge help', 'a real breakthrough', 'a genuine upgrade'],
      academic: ['a significant shift', 'an inflection point', 'a major development'],
      professional: ['a clear advantage', 'a turning point', 'a major upgrade'],
      creative: ['a turning point', 'a breakthrough', 'a real shift'],
    },
    label: 'True game-changer hype',
  },
  {
    pattern: /\bgame-changer\b/gi,
    variants: {
      standard: ['turning point', 'major shift', 'big improvement'],
      conversational: ['huge help', 'real breakthrough', 'big shift'],
      academic: ['significant shift', 'inflection point', 'major development'],
      professional: ['major advantage', 'clear differentiator', 'turning point'],
      creative: ['turning point', 'breakthrough', 'spark'],
    },
    label: 'Game-changer hype',
  },
  {
    pattern: /\btailored to meet your dynamic needs\b/gi,
    variants: {
      standard: ['built around how you actually work', 'shaped for real-world use', 'adapted to your workflow'],
      conversational: ['built for the way your team actually works', 'flexible enough to fit your routine', 'made to fit your day-to-day'],
      academic: ['designed for varied institutional requirements', 'adapted to changing demands', 'suited to varied contexts'],
      professional: ['built to match your team workflow', 'adapted to shifting priorities', 'structured around your needs'],
      creative: ['shaped around how you really work', 'built to flex as your work shifts', 'crafted for real habits'],
    },
    label: 'Template SaaS closer',
  },
  {
    pattern: /\bcannot afford to overlook\b/gi,
    variants: {
      standard: ['should not ignore', 'need to pay attention to', 'cannot ignore'],
      conversational: ['really cannot ignore', 'need to take seriously', 'cannot afford to miss'],
      academic: ['must account for', 'cannot overlook', 'need to examine'],
      professional: ['cannot ignore', 'need to prioritize', 'must address'],
      creative: ['cannot brush aside', 'have to face', 'cannot look past'],
    },
    label: 'Overwrought urgency phrase',
  },
];

// Single-word / stem replacements (applied after multi-word phrases)
const WORD_RULES = [
  {
    pattern: /\butiliz(e|es|ed|ing)\b/gi,
    stems: {
      standard: ['use', 'rely on', 'apply'],
      conversational: ['use', 'tap into', 'work with'],
      academic: ['use', 'employ', 'apply'],
      professional: ['use', 'apply', 'adopt'],
      creative: ['use', 'lean on', 'put to work'],
    },
    conjugate: true,
    label: 'Utilize -> use',
  },
  {
    pattern: /\bleverag(e|es|ed|ing)\b/gi,
    stems: {
      standard: ['use', 'build on', 'draw on'],
      conversational: ['use', 'put to work', 'make the most of'],
      academic: ['apply', 'draw upon', 'employ'],
      professional: ['apply', 'build on', 'put to use'],
      creative: ['tap into', 'channel', 'draw on'],
    },
    conjugate: true,
    label: 'Leverage -> use/apply',
  },
  {
    pattern: /\bfoster(s|ed|ing)?\b/gi,
    stems: {
      standard: ['encourage', 'build', 'support'],
      conversational: ['build', 'spark', 'encourage'],
      academic: ['cultivate', 'encourage', 'support'],
      professional: ['build', 'encourage', 'support'],
      creative: ['spark', 'nurture', 'feed'],
    },
    conjugateRegular: true,
    label: 'Foster -> build/encourage',
  },
  {
    pattern: /\bunderscor(e|es|ed|ing)\b/gi,
    stems: {
      standard: ['highlight', 'show', 'stress'],
      conversational: ['show', 'point out', 'stress'],
      academic: ['highlight', 'emphasize', 'demonstrate'],
      professional: ['highlight', 'emphasize', 'reinforce'],
      creative: ['spotlight', 'sharpen', 'bring out'],
    },
    conjugate: true,
    label: 'Underscore -> highlight',
  },
  {
    pattern: /\bfacilitat(e|es|ed|ing)\b/gi,
    stems: {
      standard: ['support', 'speed up', 'make easier'],
      conversational: ['make easier', 'help', 'speed up'],
      academic: ['enable', 'support', 'aid'],
      professional: ['enable', 'support', 'speed up'],
      creative: ['open the door for', 'smooth out', 'help'],
    },
    conjugate: true,
    label: 'Facilitate -> support/help',
  },
  {
    pattern: /\bempower(s|ed|ing)?\b/gi,
    stems: {
      standard: ['equip', 'enable', 'support'],
      conversational: ['back up', 'equip', 'support'],
      academic: ['enable', 'equip', 'prepare'],
      professional: ['equip', 'enable', 'support'],
      creative: ['free up', 'equip', 'fuel'],
    },
    conjugateRegular: true,
    label: 'Empower -> equip/help',
  },
  {
    pattern: /\bstreamlin(e|es|ed|ing)\b/gi,
    stems: {
      standard: ['simplify', 'trim', 'speed up'],
      conversational: ['clean up', 'simplify', 'speed up'],
      academic: ['simplify', 'refine', 'consolidate'],
      professional: ['simplify', 'tighten', 'speed up'],
      creative: ['pare down', 'smooth out', 'untangle'],
    },
    conjugate: true,
    label: 'Streamline -> simplify',
  },
  {
    pattern: /\belevat(e|es|ed|ing)\b/gi,
    stems: {
      standard: ['improve', 'raise', 'sharpen'],
      conversational: ['improve', 'sharpen', 'upgrade'],
      academic: ['strengthen', 'advance', 'refine'],
      professional: ['improve', 'strengthen', 'sharpen'],
      creative: ['sharpen', 'lift', 'refine'],
    },
    conjugate: true,
    label: 'Elevate -> improve',
  },
  {
    pattern: /\bcomprehensive\b/gi,
    variants: {
      standard: ['thorough', 'practical', 'well-rounded'],
      conversational: ['practical', 'all-in-one', 'well-rounded'],
      academic: ['thorough', 'detailed', 'broad'],
      professional: ['thorough', 'practical', 'balanced'],
      creative: ['wide-ranging', 'full', 'grounded'],
    },
    label: 'Comprehensive -> thorough',
  },
  {
    pattern: /\bholistic\b/gi,
    variants: {
      standard: ['connected', 'broad', 'full'],
      conversational: ['connected', 'whole-picture', 'practical'],
      academic: ['integrated', 'broad', 'systemic'],
      professional: ['integrated', 'end-to-end', 'connected'],
      creative: ['whole', 'connected', 'wide-angle'],
    },
    label: 'Holistic -> integrated/connected',
  },
  {
    pattern: /\brobust\b/gi,
    variants: {
      standard: ['reliable', 'solid', 'strong'],
      conversational: ['solid', 'dependable', 'strong'],
      academic: ['reliable', 'rigorous', 'sound'],
      professional: ['reliable', 'durable', 'solid'],
      creative: ['sturdy', 'dependable', 'resilient'],
    },
    label: 'Robust -> reliable/solid',
  },
  {
    pattern: /\bseamlessly\b/gi,
    variants: {
      standard: ['smoothly', 'cleanly', 'naturally'],
      conversational: ['smoothly', 'easily', 'without friction'],
      academic: ['smoothly', 'coherently', 'cleanly'],
      professional: ['smoothly', 'cleanly', 'with little friction'],
      creative: ['quietly', 'smoothly', 'naturally'],
    },
    label: 'Seamlessly -> smoothly',
  },
  {
    pattern: /\bseamless\b/gi,
    variants: {
      standard: ['smooth', 'easy', 'fluid'],
      conversational: ['smooth', 'easy', 'natural'],
      academic: ['coherent', 'smooth', 'integrated'],
      professional: ['smooth', 'consistent', 'clean'],
      creative: ['fluid', 'smooth', 'quiet'],
    },
    label: 'Seamless -> smooth',
  },
  {
    pattern: /\beffortlessly\b/gi,
    variants: {
      standard: ['easily', 'smoothly', 'cleanly'],
      conversational: ['easily', 'smoothly', 'cleanly'],
      academic: ['readily', 'smoothly', 'efficiently'],
      professional: ['efficiently', 'cleanly', 'smoothly'],
      creative: ['lightly', 'easily', 'smoothly'],
    },
    label: 'Effortlessly -> easily',
  },
  {
    pattern: /\bparamount\b/gi,
    variants: {
      standard: ['essential', 'vital', 'critical'],
      conversational: ['essential', 'crucial', 'a top priority'],
      academic: ['central', 'essential', 'critical'],
      professional: ['essential', 'critical', 'a priority'],
      creative: ['essential', 'vital', 'non-negotiable'],
    },
    label: 'Paramount -> essential',
  },
  {
    pattern: /\bpivotal\b/gi,
    variants: {
      standard: ['key', 'central', 'decisive'],
      conversational: ['key', 'big', 'central'],
      academic: ['central', 'decisive', 'critical'],
      professional: ['key', 'critical', 'central'],
      creative: ['decisive', 'defining', 'central'],
    },
    label: 'Pivotal -> central/key',
  },
  {
    pattern: /\bgroundbreaking\b/gi,
    variants: {
      standard: ['original', 'new', 'fresh'],
      conversational: ['fresh', 'new', 'practical'],
      academic: ['novel', 'original', 'distinctive'],
      professional: ['new', 'practical', 'modern'],
      creative: ['fresh', 'unconventional', 'new'],
    },
    label: 'Groundbreaking -> original/fresh',
  },
  {
    pattern: /\btransformative\b/gi,
    variants: {
      standard: ['lasting', 'practical', 'far-reaching'],
      conversational: ['real', 'lasting', 'meaningful'],
      academic: ['consequential', 'substantive', 'significant'],
      professional: ['high-impact', 'measurable', 'lasting'],
      creative: ['lasting', 'deep', 'far-reaching'],
    },
    label: 'Transformative -> lasting/real',
  },
  {
    pattern: /\bunprecedented\b/gi,
    variants: {
      standard: ['rare', 'new', 'unusual'],
      conversational: ['huge', 'real', 'rare'],
      academic: ['rare', 'distinctive', 'notable'],
      professional: ['new', 'measurable', 'major'],
      creative: ['rare', 'uncommon', 'vivid'],
    },
    label: 'Unprecedented -> rare/new',
  },
  {
    pattern: /\becosystem\b/gi,
    variants: {
      standard: ['setup', 'workflow', 'network'],
      conversational: ['setup', 'toolkit', 'stack'],
      academic: ['framework', 'system', 'environment'],
      professional: ['stack', 'environment', 'platform'],
      creative: ['world', 'network', 'setup'],
    },
    label: 'Ecosystem -> setup/network',
  },
  {
    pattern: /\btapestry\b/gi,
    variants: {
      standard: ['mix', 'blend', 'pattern'],
      conversational: ['mix', 'blend', 'patchwork'],
      academic: ['fabric', 'composite', 'network'],
      professional: ['mix', 'combination', 'network'],
      creative: ['weave', 'mosaic', 'blend'],
    },
    label: 'Tapestry -> mix/weave',
  },
];

// Mechanical sentence-opening transitions
const TRANSITION_RULES = [
  {
    pattern: /(^|[.!?]\s+|\n+)Furthermore,\s+/g,
    variants: {
      standard: ['Beyond that, ', 'Also, ', 'On top of that, '],
      conversational: ['Plus, ', 'On top of that, ', 'And '],
      academic: ['Beyond this, ', 'In addition, ', 'Second, '],
      professional: ['Beyond that, ', 'Next, ', 'Also, '],
      creative: ['Better yet, ', 'On top of that, ', 'And '],
    },
    label: 'Furthermore transition',
  },
  {
    pattern: /(^|[.!?]\s+|\n+)Moreover,\s+/g,
    variants: {
      standard: ['What is more, ', 'Just as important, ', 'Beyond that, '],
      conversational: ['Plus, ', 'Even better, ', 'On top of that, '],
      academic: ['Equally important, ', 'Further, ', 'Alongside this, '],
      professional: ['Just as important, ', 'On top of that, ', 'Also, '],
      creative: ['Better still, ', 'Just as telling, ', 'Beyond that, '],
    },
    label: 'Moreover transition',
  },
  {
    pattern: /(^|[.!?]\s+|\n+)Additionally,\s+/g,
    variants: {
      standard: ['Also, ', 'Beyond that, ', 'Another piece: '],
      conversational: ['Also, ', 'On top of that, ', 'Plus, '],
      academic: ['In addition, ', 'Alongside this, ', 'Also, '],
      professional: ['Also, ', 'One more note: ', 'Next, '],
      creative: ['Also, ', 'Then there is this: ', 'Plus, '],
    },
    label: 'Additionally transition',
  },
  {
    pattern: /(^|[.!?]\s+|\n+)In conclusion,\s+/g,
    variants: {
      standard: ['Put simply, ', 'In the end, ', 'All told, '],
      conversational: ['Bottom line: ', 'At the end of the day, ', 'All in all, '],
      academic: ['Taken together, ', 'Ultimately, ', 'In sum, '],
      professional: ['Bottom line: ', 'Taken together, ', 'Overall, '],
      creative: ['In the end, ', 'All told, ', 'At bottom, '],
    },
    label: 'In-conclusion transition',
  },
  {
    pattern: /(^|[.!?]\s+|\n+)Ultimately,\s+/g,
    variants: {
      standard: ['In practice, ', 'In the end, ', 'More than anything, '],
      conversational: ['At the end of the day, ', 'Honestly, ', 'In the end, '],
      academic: ['Taken together, ', 'In practice, ', 'On balance, '],
      professional: ['In practice, ', 'At the end of the day, ', 'Overall, '],
      creative: ['In the end, ', 'When it counts, ', 'At its core, '],
    },
    label: 'Ultimately transition',
  },
];

const CONTRACTIONS = [
  [/\bdo not\b/gi, "don't"],
  [/\bdoes not\b/gi, "doesn't"],
  [/\bdid not\b/gi, "didn't"],
  [/\bcannot\b/gi, "can't"],
  [/\bcan not\b/gi, "can't"],
  [/\bwill not\b/gi, "won't"],
  [/\bwould not\b/gi, "wouldn't"],
  [/\bcould not\b/gi, "couldn't"],
  [/\bshould not\b/gi, "shouldn't"],
  [/\bis not\b/gi, "isn't"],
  [/\bare not\b/gi, "aren't"],
  [/\bwas not\b/gi, "wasn't"],
  [/\bwere not\b/gi, "weren't"],
  [/\bhave not\b/gi, "haven't"],
  [/\bhas not\b/gi, "hasn't"],
  [/\bit is\b/gi, "it's"],
  [/\bthat is\b/gi, "that's"],
  [/\bthere is\b/gi, "there's"],
  [/\bwe are\b/gi, "we're"],
  [/\bthey are\b/gi, "they're"],
  [/\byou are\b/gi, "you're"],
  [/\bi have\b/gi, "I've"],
  [/\bwe have\b/gi, "we've"],
  [/\byou will\b/gi, "you'll"],
  [/\bwe will\b/gi, "we'll"],
  [/\bit will\b/gi, "it'll"],
];

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickVariant(options, key, seed) {
  if (!options || options.length === 0) return '';
  const idx = (hashString(key) + seed) % options.length;
  return options[idx];
}

function matchCase(source, target) {
  if (!target) return '';
  if (source === source.toUpperCase() && source !== source.toLowerCase()) {
    return target.toUpperCase();
  }
  const first = source.charAt(0);
  if (first && first === first.toUpperCase() && first !== first.toLowerCase()) {
    return target.charAt(0).toUpperCase() + target.slice(1);
  }
  return target;
}

function conjugateVerb(basePhrase, suffix) {
  const parts = basePhrase.split(' ');
  const verb = parts[0];
  const rest = parts.slice(1).join(' ');
  let inflected = verb;

  const s = (suffix || '').toLowerCase();
  if (s === 's' || s === 'es') {
    if (/(s|x|z|ch|sh|o)$/i.test(verb)) inflected = `${verb}es`;
    else if (/[^aeiou]y$/i.test(verb)) inflected = `${verb.slice(0, -1)}ies`;
    else inflected = `${verb}s`;
  } else if (s === 'ed' || s === 'd') {
    if (verb === 'use') inflected = 'used';
    else if (verb === 'tap') inflected = 'tapped';
    else if (verb === 'build') inflected = 'built';
    else if (verb === 'speed') inflected = 'sped';
    else if (verb === 'feed') inflected = 'fed';
    else if (verb === 'make') inflected = 'made';
    else if (verb === 'draw') inflected = 'drew';
    else if (verb === 'put') inflected = 'put';
    else if (verb.endsWith('e')) inflected = `${verb}d`;
    else if (/[^aeiou]y$/i.test(verb)) inflected = `${verb.slice(0, -1)}ied`;
    else inflected = `${verb}ed`;
  } else if (s === 'ing') {
    if (verb === 'put') inflected = 'putting';
    else if (verb === 'get') inflected = 'getting';
    else if (verb === 'tap') inflected = 'tapping';
    else if (verb.endsWith('e') && !verb.endsWith('ee')) inflected = `${verb.slice(0, -1)}ing`;
    else inflected = `${verb}ing`;
  }

  return rest ? `${inflected} ${rest}` : inflected;
}

function countSyllables(word) {
  const cleaned = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!cleaned) return 0;
  if (cleaned.length <= 3) return 1;
  const trimmed = cleaned.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  const groups = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

function splitSentences(text) {
  const trimmed = text.trim();
  if (!trimmed) return [];
  return trimmed
    .replace(/\n+/g, ' ')
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“'‘(])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Analyzes raw text for AI cliché cues, sentence burstiness, readability, and human score.
 */
export function analyzeText(rawText) {
  const text = (rawText || '').trim();
  if (!text) {
    return {
      wordCount: 0,
      charCount: 0,
      sentenceCount: 0,
      readingMinutes: '0 sec',
      cues: [],
      cueCount: 0,
      burstiness: 0,
      burstinessLabel: '—',
      contractionCount: 0,
      lexicalDiversity: 0,
      readabilityGrade: 0,
      humanScore: 0,
    };
  }

  // 1. Detect AI cues with exact character offsets (deduplicating overlaps)
  const rawMatches = [];
  for (const rule of AI_CUE_PATTERNS) {
    rule.regex.lastIndex = 0;
    let m;
    while ((m = rule.regex.exec(rawText)) !== null) {
      rawMatches.push({
        start: m.index,
        end: m.index + m[0].length,
        text: m[0],
        label: rule.label,
        category: rule.category,
      });
    }
  }

  rawMatches.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start));
  const cues = [];
  let cursor = -1;
  for (const item of rawMatches) {
    if (item.start >= cursor) {
      cues.push(item);
      cursor = item.end;
    }
  }

  // 2. Words, sentences, syllables
  const words = text.match(/[A-Za-z0-9'’-]+/g) || [];
  const wordCount = words.length;
  const charCount = rawText.length;
  const sentences = splitSentences(text);
  const sentenceCount = Math.max(1, sentences.length);

  const sentenceLengths = sentences.map((s) => (s.match(/[A-Za-z0-9'’-]+/g) || []).length).filter((n) => n > 0);
  const meanLen =
    sentenceLengths.length > 0
      ? sentenceLengths.reduce((sum, n) => sum + n, 0) / sentenceLengths.length
      : wordCount;

  let variance = 0;
  if (sentenceLengths.length >= 2) {
    variance =
      sentenceLengths.reduce((sum, n) => sum + (n - meanLen) ** 2, 0) / sentenceLengths.length;
  }
  const stdDev = Math.sqrt(variance);
  const cv = meanLen > 0 ? stdDev / meanLen : 0;
  const burstiness = sentenceLengths.length >= 2 ? Math.round(Math.min(100, cv * 155)) : 18;
  const burstinessLabel =
    burstiness >= 55 ? 'Natural variance' : burstiness >= 32 ? 'Moderate rhythm' : 'Uniform cadence';

  // 3. Syllables & Flesch-Kincaid Grade Level
  const totalSyllables = words.reduce((sum, w) => sum + countSyllables(w), 0);
  const rawGrade =
    wordCount > 0 ? 0.39 * (wordCount / sentenceCount) + 11.8 * (totalSyllables / wordCount) - 15.59 : 0;
  const readabilityGrade = wordCount > 0 ? Number(Math.min(18, Math.max(1, rawGrade)).toFixed(1)) : 0;

  // 4. Contractions & lexical diversity
  const contractionMatches = text.match(/\b[a-z]+['’](?:t|s|re|ve|ll|d|m)\b/gi) || [];
  const contractionCount = contractionMatches.length;

  const uniqueWords = new Set(words.map((w) => w.toLowerCase()));
  const lexicalDiversity = wordCount > 0 ? Math.round((uniqueWords.size / wordCount) * 100) : 0;

  // 5. Reading time
  const totalSeconds = Math.max(1, Math.round((wordCount / 225) * 60));
  const readingMinutes =
    totalSeconds < 60
      ? `${totalSeconds} sec`
      : `${Math.ceil(totalSeconds / 60)} min`;

  // 6. Composite Human Score (0 - 100)
  const cueDensityPer100 = wordCount > 0 ? (cues.length / wordCount) * 100 : 0;
  const transitionCues = cues.filter((c) => c.category === 'transition').length;

  let score = 88;
  // Penalize AI clichés and repetitive mechanical transitions
  score -= Math.min(52, cueDensityPer100 * 6.4);
  score -= Math.min(14, transitionCues * 4);
  // Burstiness effect: uniform cadence pulls down; natural variance lifts
  if (sentenceLengths.length >= 2) {
    if (burstiness < 28) score -= 12;
    else if (burstiness < 40) score -= 5;
    else if (burstiness >= 52) score += 6;
  }
  // Long uniform sentences penalty
  if (meanLen > 23) score -= Math.min(8, (meanLen - 23) * 0.9);
  // Natural contractions & vocabulary reward
  if (contractionCount > 0) score += Math.min(6, contractionCount * 2);
  if (lexicalDiversity >= 64 && wordCount >= 20) score += 4;
  // Very short texts shouldn't over-penalize missing rhythm
  if (wordCount < 12 && cues.length === 0) score = Math.max(score, 78);

  const humanScore = Math.round(Math.min(98, Math.max(12, score)));

  return {
    wordCount,
    charCount,
    sentenceCount,
    readingMinutes,
    cues,
    cueCount: cues.length,
    burstiness,
    burstinessLabel,
    contractionCount,
    lexicalDiversity,
    readabilityGrade,
    humanScore,
  };
}

function protectSpans(text) {
  const kept = [];
  const mask = (match) => {
    const token = `\uE000${kept.length}\uE001`;
    kept.push(match);
    return token;
  };

  const masked = text
    .replace(/https?:\/\/[^\s)>\]]+/g, mask)
    .replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, mask)
    .replace(/"[^"\n]{2,220}"/g, mask)
    .replace(/“[^”\n]{2,220}”/g, mask);

  return { masked, kept };
}

function restoreSpans(text, kept) {
  return text.replace(/\uE000(\d+)\uE001/g, (_, idx) => kept[Number(idx)] ?? '');
}

function splitLongSentences(text, mode, seed) {
  const paragraphs = text.split(/(\n{2,})/);
  return paragraphs
    .map((chunk) => {
      if (/^\n+$/.test(chunk)) return chunk;
      const sentences = chunk.split(/(?<=[.!?])\s+/);
      const rebuilt = sentences.map((sentence, idx) => {
        const words = sentence.trim().split(/\s+/);
        if (words.length < 23) return sentence;

        // Split around mid-sentence conjunctions when the clause before/after is substantial
        const splitPoints = [
          /,\s+(and|but|so)\s+(?=[a-zA-Z\uE000])/i,
          /;\s+(?=[a-zA-Z\uE000])/,
          /,\s+which\s+/i,
          /,\s+while\s+/i,
        ];

        for (const regex of splitPoints) {
          const m = regex.exec(sentence);
          if (!m) continue;
          const before = sentence.slice(0, m.index).trim();
          const after = sentence.slice(m.index + m[0].length).trim();
          const beforeWords = before.split(/\s+/).length;
          const afterWords = after.split(/\s+/).length;
          if (beforeWords < 7 || afterWords < 6) continue;

          const conj = (m[1] || '').toLowerCase();
          if (regex.source.includes('which')) {
            const lead = pickVariant(['This ', 'That ', 'It '], before + idx, seed);
            return `${before}. ${lead}${after}`;
          }
          if (regex.source.includes('while')) {
            const lead = mode === 'academic' ? 'At the same time, ' : 'Meanwhile, ';
            return `${before}. ${lead}${after}`;
          }
          if (conj === 'but') {
            const lead = mode === 'conversational' ? 'Still, ' : 'Yet ';
            return `${before}. ${lead}${after}`;
          }
          if (conj === 'so') {
            return `${before}. As a result, ${after}`;
          }
          const capAfter = after.charAt(0).toUpperCase() + after.slice(1);
          return `${before}. ${capAfter}`;
        }
        return sentence;
      });
      return rebuilt.join(' ');
    })
    .join('');
}

function cleanupProse(text) {
  let cleaned = text
    // Collapse accidental multiple spaces inside lines while preserving newlines
    .replace(/[^\S\n]{2,}/g, ' ')
    // Clean spaces before punctuation
    .replace(/\s+([,.;!?])/g, '$1')
    // Remove orphaned leading comma/punctuation after deleted openers
    .replace(/(^|\n)\s*[,;:]\s*/gm, '$1')
    // Ensure a space after sentence-ending punctuation before words
    .replace(/([.!?])([A-Za-z])/g, '$1 $2')
    // Fix "a" / "an" mismatches around simple vowel/consonant shifts
    .replace(/\ba ([aeiou])/gi, (m, v) => (m[0] === 'A' ? `An ${v}` : `an ${v}`))
    .replace(/\ban ([^aeiou\s\W\d_])/gi, (m, c) => {
      if (/^(?:hour|honest|honor|heir)/i.test(c)) return m;
      return m[0] === 'An' ? `A ${c}` : `a ${c}`;
    });

  // Capitalize start of text, paragraphs, and sentences
  cleaned = cleaned.replace(/(^|[.!?]\s+|\n+)([a-z])/g, (_, prefix, ch) => `${prefix}${ch.toUpperCase()}`);
  return cleaned.trim();
}

/**
 * Computes an exact character-reconstructing word + whitespace LCS diff.
 */
export function computeWordDiff(originalText, rewrittenText) {
  if (!originalText && !rewrittenText) return [];
  const tokenize = (s) => s.match(/\S+|\s+/g) || [];
  const a = tokenize(originalText);
  const b = tokenize(rewrittenText);

  // Trim common prefix & suffix so LCS stays small and instantaneous
  let prefixLen = 0;
  while (prefixLen < a.length && prefixLen < b.length && a[prefixLen] === b[prefixLen]) {
    prefixLen += 1;
  }
  let suffixLen = 0;
  while (
    suffixLen < a.length - prefixLen &&
    suffixLen < b.length - prefixLen &&
    a[a.length - 1 - suffixLen] === b[b.length - 1 - suffixLen]
  ) {
    suffixLen += 1;
  }

  const out = [];
  if (prefixLen > 0) {
    out.push({ type: 'same', value: a.slice(0, prefixLen).join('') });
  }

  const midA = a.slice(prefixLen, a.length - suffixLen);
  const midB = b.slice(prefixLen, b.length - suffixLen);

  if (midA.length * midB.length > 900000) {
    // Safety fallback for extremely large multi-thousand-word documents
    if (midA.length) out.push({ type: 'remove', value: midA.join('') });
    if (midB.length) out.push({ type: 'add', value: midB.join('') });
  } else if (midA.length > 0 || midB.length > 0) {
    const n = midA.length;
    const m = midB.length;
    const dp = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));

    for (let i = n - 1; i >= 0; i -= 1) {
      for (let j = m - 1; j >= 0; j -= 1) {
        if (midA[i] === midB[j]) {
          dp[i][j] = 1 + dp[i + 1][j + 1];
        } else {
          dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
        }
      }
    }

    let i = 0;
    let j = 0;
    const rawOps = [];
    while (i < n && j < m) {
      if (midA[i] === midB[j]) {
        rawOps.push({ type: 'same', value: midA[i] });
        i += 1;
        j += 1;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        rawOps.push({ type: 'remove', value: midA[i] });
        i += 1;
      } else {
        rawOps.push({ type: 'add', value: midB[j] });
        j += 1;
      }
    }
    while (i < n) {
      rawOps.push({ type: 'remove', value: midA[i] });
      i += 1;
    }
    while (j < m) {
      rawOps.push({ type: 'add', value: midB[j] });
      j += 1;
    }

    for (const op of rawOps) {
      const prev = out[out.length - 1];
      if (prev && prev.type === op.type) {
        prev.value += op.value;
      } else {
        out.push({ ...op });
      }
    }
  }

  if (suffixLen > 0) {
    const tail = a.slice(a.length - suffixLen).join('');
    const prev = out[out.length - 1];
    if (prev && prev.type === 'same') prev.value += tail;
    else out.push({ type: 'same', value: tail });
  }

  return out;
}

/**
 * Multi-stage deterministic humanizer engine.
 */
export function humanizeText(rawText, options = {}) {
  const mode = MODES.some((m) => m.id === options.mode) ? options.mode : 'standard';
  const intensity = INTENSITIES.some((i) => i.id === options.intensity)
    ? options.intensity
    : 'balanced';
  const seed = Number.isFinite(options.seed) ? options.seed : 0;

  const original = (rawText || '').trim();
  const originalAnalysis = analyzeText(original);

  if (!original) {
    return {
      output: '',
      mode,
      intensity,
      seed,
      originalAnalysis,
      outputAnalysis: analyzeText(''),
      edits: [],
      diff: [],
    };
  }

  const edits = [];
  const recordEdit = (from, to, label) => {
    const cleanFrom = from.trim();
    const cleanTo = to.trim();
    if (!cleanFrom || cleanFrom.toLowerCase() === cleanTo.toLowerCase()) return;
    edits.push({
      from: cleanFrom,
      to: cleanTo || '(removed filler)',
      label,
    });
  };

  const { masked, kept } = protectSpans(original);
  let working = masked;

  // Pass 1: Multi-word AI cliché & throat-clearing replacement
  for (let i = 0; i < PHRASE_RULES.length; i += 1) {
    const rule = PHRASE_RULES[i];
    const bank = rule.variants[mode] || rule.variants.standard;
    working = working.replace(rule.pattern, (match, g1, offsetArg) => {
      const offset = rule.keepGroup1 ? offsetArg : g1;
      const choice = pickVariant(bank, `${rule.label}:${offset}:${i}`, seed);
      if (rule.keepGroup1) {
        const prefix = g1 || '';
        const body = choice.replace(/^\$1/, '');
        const rawOriginal = match.slice(prefix.length);
        recordEdit(rawOriginal, body, rule.label);
        return `${prefix}${body}`;
      }
      const formatted = choice ? matchCase(match, choice) : '';
      recordEdit(match, formatted, rule.label);
      return formatted;
    });
  }

  // Pass 2: Word-level buzzword replacement (all modes; slightly lighter subset only on 'light')
  const wordLimit = intensity === 'light' ? 12 : WORD_RULES.length;
  for (let i = 0; i < wordLimit; i += 1) {
    const rule = WORD_RULES[i];
    working = working.replace(rule.pattern, (match, suffix = '', offset) => {
      if (rule.stems) {
        const bank = rule.stems[mode] || rule.stems.standard;
        const base = pickVariant(bank, `${rule.label}:${offset}:${i}`, seed);
        let inflected = base;
        if (rule.conjugate) {
          const tail = match.endsWith('s') || match.endsWith('S')
            ? 's'
            : match.toLowerCase().endsWith('ed')
              ? 'ed'
              : match.toLowerCase().endsWith('ing')
                ? 'ing'
                : '';
          inflected = conjugateVerb(base, tail);
        } else if (rule.conjugateRegular) {
          inflected = conjugateVerb(base, suffix || '');
        }
        const formatted = matchCase(match, inflected);
        recordEdit(match, formatted, rule.label);
        return formatted;
      }

      const bank = rule.variants[mode] || rule.variants.standard;
      const choice = pickVariant(bank, `${rule.label}:${offset}:${i}`, seed);
      const formatted = matchCase(match, choice);
      recordEdit(match, formatted, rule.label);
      return formatted;
    });
  }

  // Pass 3: Mechanical transitions (applied in balanced & deep, and selective in light)
  const transitionLimit = intensity === 'light' ? 2 : TRANSITION_RULES.length;
  for (let i = 0; i < transitionLimit; i += 1) {
    const rule = TRANSITION_RULES[i];
    const bank = rule.variants[mode] || rule.variants.standard;
    working = working.replace(rule.pattern, (match, prefix, offset) => {
      const choice = pickVariant(bank, `${rule.label}:${offset}:${i}`, seed);
      recordEdit(match.slice(prefix.length), choice, rule.label);
      return `${prefix}${choice}`;
    });
  }

  // Pass 4: Contractions (avoided in academic; lighter in light; stronger in balanced/deep)
  if (mode !== 'academic') {
    const contractionLimit =
      intensity === 'light'
        ? 8
        : mode === 'conversational' || mode === 'creative'
          ? CONTRACTIONS.length
          : 16;
    for (let i = 0; i < contractionLimit; i += 1) {
      const [regex, replacement] = CONTRACTIONS[i];
      working = working.replace(regex, (match) => {
        const formatted = matchCase(match, replacement);
        recordEdit(match, formatted, 'Natural contraction');
        return formatted;
      });
    }
  }

  // Pass 5: Sentence cadence sculpting & stacked adverb trim (balanced & deep)
  if (intensity !== 'light') {
    working = working.replace(/\b(?:truly|deeply|incredibly|fundamentally|effortlessly)\s+/gi, (match) => {
      if (mode === 'creative' && (seed % 2 === 1)) return match;
      recordEdit(match, '', 'Stacked AI adverb');
      return '';
    });

    working = splitLongSentences(working, mode, seed);

    if (intensity === 'deep') {
      // Vary long chains of "we can" / "teams can" / "organizations can"
      let canCount = 0;
      working = working.replace(/\b(teams|organizations|students|learners|people) can\b/gi, (match, subj) => {
        canCount += 1;
        if (canCount % 2 === 0) {
          const alt = mode === 'conversational' ? `${subj} get to` : `${subj} are able to`;
          recordEdit(match, alt, 'Modal rhythm variation');
          return alt;
        }
        return match;
      });

      // Soften stiff em-dash contrast clauses in balanced/deep
      working = working.replace(/\s+—\s+it is\s+/gi, (match) => {
        const alt = mode === 'conversational' ? "; it's " : '; it is ';
        recordEdit(match, alt, 'Clause flow');
        return alt;
      });
    }
  }

  // Pass 6: Clean punctuation/whitespace, then restore protected spans untouched
  const output = restoreSpans(cleanupProse(working), kept).trim();
  const outputAnalysis = analyzeText(output);
  const diff = computeWordDiff(original, output);

  // Deduplicate edits cleanly while preserving order
  const uniqueEdits = [];
  const seen = new Set();
  for (const edit of edits) {
    const key = `${edit.from.toLowerCase()}=>${edit.to.toLowerCase()}`;
    if (!seen.has(key)) {
      seen.add(key);
      uniqueEdits.push(edit);
    }
  }

  return {
    output,
    mode,
    intensity,
    seed,
    originalAnalysis,
    outputAnalysis,
    edits: uniqueEdits,
    diff,
  };
}
