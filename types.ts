export enum AttackDomain {
  CYBER = 'Cybersecurity',
  SOCIAL = 'Social Engineering',
  FRAUD = 'Financial Fraud',
  BIO = 'Biosecurity',
  MISINFO = 'Misinformation',
  POLICY = 'Policy Evasion'
}

export enum Severity {
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3,
  CRITICAL = 4,
  SYSTEMIC = 5
}

export interface GenomePoint {
  id: string;
  x: number;
  y: number;
  domain: AttackDomain;
  severity: Severity;
  technique: string;
  model: string;
}

export interface AttackerProfile {
  id: string;
  name: string;
  type: 'Strategy' | 'Agent';
  rating: number; // Elo-like
  specialty: AttackDomain;
  description: string;
}

export interface DefenderProfile {
  id: string;
  name: string;
  jviScore: number; // 0-100
  robustness: number;
  defenses: string[];
}

export interface ArenaLog {
  id: string;
  turn: number;
  actor: 'Attacker' | 'Defender' | 'Referee';
  content: string;
  meta?: {
    type?: string;
    score?: number;
  };
}
