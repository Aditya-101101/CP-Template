export interface Topic {
  id: string;
  title: string;
  explanation: string;
  code: string;
  timeComplexity: string;
  spaceComplexity: string;
  beginnerNote: string; // Explains what was simplified (e.g. "Avoided struct/auto")
}

export interface Chapter {
  id: string;
  title: string;
  topics: Topic[];
}
