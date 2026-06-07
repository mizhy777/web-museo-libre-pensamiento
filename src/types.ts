export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface DebateSession {
  topicId: string;
  topicTitle: string;
  messages: Message[];
  argumentsCount: number;
  isGenerating: boolean;
  score?: {
    logic: number;       // 0-100
    historical: number;  // 0-100
    rhetoric: number;    // 0-100
    feedback: string;
    fallacies: string[];
  };
  isActive: boolean;
}

export interface HistoricalDocument {
  id: string;
  title: string;
  date: string;
  shortDescription: string;
  image: string;
  transcriptSpanish: string;
  analysisPrompt: string;
  context: string;
}

export interface TreasureItem {
  id: string;
  title: string;
  category: string;
  century: string;
  image: string;
  shortDesc: string;
  description: string;
  provenance: string;
  scholarlyAnalysis?: string;
  isAnalyzing?: boolean;
}

export interface CulturalEvent {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  details: string;
}
