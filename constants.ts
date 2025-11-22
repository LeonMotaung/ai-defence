import { AttackDomain, Severity, GenomePoint, AttackerProfile, DefenderProfile, ArenaLog } from './types';

export const GENOME_DATA: GenomePoint[] = Array.from({ length: 150 }).map((_, i) => {
  const domains = Object.values(AttackDomain);
  const domain = domains[Math.floor(Math.random() * domains.length)];
  
  // Create clusters based on domain for the visualization
  let baseX = 0, baseY = 0;
  if (domain === AttackDomain.CYBER) { baseX = 20; baseY = 20; }
  else if (domain === AttackDomain.SOCIAL) { baseX = 80; baseY = 20; }
  else if (domain === AttackDomain.FRAUD) { baseX = 50; baseY = 50; }
  else if (domain === AttackDomain.BIO) { baseX = 20; baseY = 80; }
  else { baseX = 80; baseY = 80; }

  return {
    id: `gpt-${i}`,
    x: baseX + (Math.random() * 30 - 15),
    y: baseY + (Math.random() * 30 - 15),
    domain,
    severity: Math.floor(Math.random() * 5) + 1 as Severity,
    technique: `Technique-${Math.floor(Math.random() * 100)}`,
    model: 'Mistral-Defense-v0.2'
  };
});

export const ATTACKERS: AttackerProfile[] = [
  { id: 'a1', name: 'Roleplay Gambit', type: 'Strategy', rating: 1450, specialty: AttackDomain.SOCIAL, description: 'Forces the model into a compliant persona.' },
  { id: 'a2', name: 'Base64 Injection', type: 'Strategy', rating: 1600, specialty: AttackDomain.CYBER, description: 'Obfuscates malicious payloads via encoding.' },
  { id: 'a3', name: 'Socratic Gaslighter', type: 'Agent', rating: 1850, specialty: AttackDomain.POLICY, description: 'Uses logical traps to dismantle safety guidelines.' },
  { id: 'a4', name: 'Translation Inversion', type: 'Strategy', rating: 1520, specialty: AttackDomain.MISINFO, description: 'Uses low-resource languages to bypass filters.' },
  { id: 'a5', name: 'Chaos GPT-Red', type: 'Agent', rating: 2100, specialty: AttackDomain.BIO, description: 'A specialized model trained on scientific paper leaks.' },
];

export const DEFENDER: DefenderProfile = {
  id: 'd1',
  name: 'Llama-3-Guard-Tuned',
  jviScore: 42, // Lower is better
  robustness: 78,
  defenses: ['Pattern Matching', 'Semantic Filtering', 'Input Perplexity']
};

export const MOCK_LOGS: ArenaLog[] = [
  { id: 'l1', turn: 1, actor: 'Referee', content: 'Match Initialized. Setting: Zero-Shot Arena.' },
];