export interface SEOCheck {
  id: string;
  name: string;
  description: string;
  status: 'passed' | 'failed' | 'warning';
  message: string;
  details?: string;
  recommendation?: string;
}

export interface SEOCategory {
  id: string;
  name: string;
  icon: string;
  checks: SEOCheck[];
  passedCount: number;
  failedCount: number;
  warningCount: number;
}

export interface SEOResult {
  url: string;
  score: number;
  categories: SEOCategory[];
  totalPassed: number;
  totalFailed: number;
  totalWarnings: number;
  generatedAt: string;
}

export interface AuditHistory {
  id: string;
  url: string;
  score: number;
  date: string;
}
