export type EmotionName =
  | 'Anger'
  | 'Disgust'
  | 'Fear'
  | 'Happiness'
  | 'Sadness'
  | 'Neutral'
  | 'Surprise';

export interface EmotionProbability {
  emotion: EmotionName;
  speechBranch: number; // percentage 0-100
  textBranch: number;   // percentage 0-100
  fused: number;        // percentage 0-100
}

export interface ExtractedFeatures {
  mfcc: string;
  textEmbedding: string;
  pitch: string;
  energy: string;
  spectralContrast: string;
  chroma: string;
}

export interface EmotionAnalysisResult {
  audioFileName: string;
  duration: string;
  sampleRate: string;
  transcript: string;
  highlightedPhrases: string[];
  primaryEmotion: EmotionName;
  confidence: number;
  runnerUpEmotion: EmotionName;
  runnerUpConfidence: number;
  probabilities: EmotionProbability[];
  features: ExtractedFeatures;
}

export interface PresetSample {
  id: string;
  name: string;
  label: string;
  audioFileName: string;
  duration: string;
  sampleRate: string;
  targetEmotion: EmotionName;
  transcript: string;
  highlightedPhrases: string[];
  speechPitches: number[];
  speechCadence: 'harsh' | 'melancholic' | 'cheerful' | 'trembling' | 'abrupt' | 'monotone';
}
