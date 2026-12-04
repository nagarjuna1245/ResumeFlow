/**
 * Action verbs and weak phrase patterns for Experience & Project quality analysis.
 */

export const STRONG_ACTION_VERBS = new Set([
  'accelerated', 'achieved', 'architected', 'automated', 'built', 'championed',
  'collaborated', 'consolidated', 'coordinated', 'created', 'debugged', 'decreased',
  'delivered', 'deployed', 'designed', 'developed', 'directed', 'drove',
  'eliminated', 'engineered', 'enhanced', 'established', 'evaluated', 'executed',
  'expanded', 'expedited', 'facilitated', 'forecasted', 'formulated', 'founded',
  'generated', 'grew', 'guided', 'implemented', 'improved', 'increased',
  'initiated', 'integrated', 'launched', 'led', 'maintained', 'managed',
  'mentored', 'migrated', 'modernized', 'monitored', 'negotiated', 'optimized',
  'orchestrated', 'organized', 'overhauled', 'owned', 'partnered', 'pioneered',
  'planned', 'produced', 'programmed', 'published', 'rebuilt', 'reduced',
  'refactored', 'redesigned', 'reengineered', 'resolved', 'revamped', 'scaled',
  'shipped', 'simplified', 'solved', 'spearheaded', 'standardized', 'streamlined',
  'structured', 'supervised', 'supported', 'tested', 'trained', 'transformed',
  'upgraded', 'validated', 'wrote',
]);

export const WEAK_PHRASE_PATTERNS = [
  {
    pattern: /\bworked on\b/i,
    phrase: 'worked on',
    replacementHint: 'Replace with a specific action verb such as "Developed", "Built", or "Implemented" describing what you created.',
  },
  {
    pattern: /\bresponsible for\b/i,
    phrase: 'responsible for',
    replacementHint: 'Replace passive ownership ("responsible for") with an active outcome verb like "Managed", "Led", or "Delivered".',
  },
  {
    pattern: /\bhelped with\b/i,
    phrase: 'helped with',
    replacementHint: 'Specify your direct contribution using verbs like "Collaborated on", "Co-authored", or "Supported".',
  },
  {
    pattern: /\bgood knowledge of\b/i,
    phrase: 'good knowledge of',
    replacementHint: 'Show how you applied the skill in practice instead of stating "good knowledge of".',
  },
  {
    pattern: /\bduties included\b/i,
    phrase: 'duties included',
    replacementHint: 'Lead directly with action verbs and concrete deliverables rather than "duties included".',
  },
  {
    pattern: /\bassisted in\b/i,
    phrase: 'assisted in',
    replacementHint: 'Clarify your specific role using "Contributed to", "Executed", or "Maintained".',
  },
  {
    pattern: /\btasked with\b/i,
    phrase: 'tasked with',
    replacementHint: 'Focus on what you built or delivered rather than what you were assigned.',
  },
  {
    pattern: /\bvarious\b/i,
    phrase: 'various',
    replacementHint: 'Name the specific tools, modules, or deliverables instead of "various".',
  },
];

