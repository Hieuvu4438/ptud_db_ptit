import type { TopicId } from './quiz';

export interface TheoryReference {
  title: string;
  source: string;
  url: string;
}

export interface TheoryCallout {
  type: 'tip' | 'warning' | 'trap' | 'formula';
  title: string;
  content: string;
}

export interface TheoryTable {
  caption?: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}

export interface TheoryCodeBlock {
  title: string;
  language: string;
  code: string;
  note?: string;
}

export interface TheorySection {
  id: string;
  title: string;
  keywords: readonly string[];
  summary: string;
  keyPoints: readonly string[];
  table?: TheoryTable;
  codeBlock?: TheoryCodeBlock;
  callout?: TheoryCallout;
}

export interface TopicTheory {
  topicId: TopicId;
  readingMinutes: number;
  learningObjectives: readonly string[];
  diagramTitle: string;
  diagramCaption: string;
  sections: readonly TheorySection[];
  examChecklist: readonly string[];
  references: readonly TheoryReference[];
}
