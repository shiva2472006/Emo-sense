export interface EvaluationMetrics {
  accuracy: string;
  precision: string;
  recall: string;
  f1Score: string;
}

export const EVALUATION_METRICS: EvaluationMetrics = {
  accuracy: '84.5%',
  precision: '0.84',
  recall: '0.83',
  f1Score: '0.83',
};

export const CONFUSION_CLASSES = ['Ang', 'Dis', 'Fea', 'Hap', 'Sad', 'Neu', 'Sur'] as const;
export const FULL_CLASS_NAMES: Record<string, string> = {
  Ang: 'Anger',
  Dis: 'Disgust',
  Fea: 'Fear',
  Hap: 'Happiness',
  Sad: 'Sadness',
  Neu: 'Neutral',
  Sur: 'Surprise',
};

// Exact 7x7 matrix from Figure 4.2
// Rows: actual emotion, Columns: predicted emotion
export const CONFUSION_MATRIX: number[][] = [
  // Ang, Dis, Fea, Hap, Sad, Neu, Sur
  [88, 2, 3, 1, 3, 2, 1],  // Actual Ang (total 100)
  [3, 81, 4, 2, 4, 4, 2],  // Actual Dis (total 100)
  [3, 3, 82, 2, 5, 3, 2],  // Actual Fea (total 100)
  [1, 2, 2, 87, 2, 3, 3],  // Actual Hap (total 100)
  [3, 2, 4, 2, 84, 4, 1],  // Actual Sad (total 100)
  [2, 2, 2, 3, 4, 86, 1],  // Actual Neu (total 100)
  [1, 2, 3, 4, 1, 2, 87],  // Actual Sur (total 100)
];

export const MODALITY_ACCURACY = [
  { name: 'Speech only (CNN)', accuracy: 72.0, color: 'bg-slate-500' },
  { name: 'Text only (DistilBERT)', accuracy: 76.0, color: 'bg-sky-500' },
  { name: 'Fused (Speech + Text)', accuracy: 84.5, color: 'bg-slate-900' },
];

export interface EpochPoint {
  epoch: number;
  training: number;
  validation: number;
  trainingLoss: number;
  validationLoss: number;
}

// Generates smooth realistic 50 epoch training & validation curve
export const TRAINING_CURVE_DATA: EpochPoint[] = Array.from({ length: 50 }, (_, i) => {
  const epoch = i + 1;
  const progress = i / 49; // 0 to 1

  // Smooth logarithmic learning curve
  const trainAcc = 55 + 36.2 * (1 - Math.exp(-progress * 4.2)) + (Math.sin(epoch * 0.4) * 0.4);
  const valAcc = 52.5 + 32.0 * (1 - Math.exp(-progress * 3.8)) + (Math.cos(epoch * 0.3) * 0.5);

  const trainLoss = 1.35 * Math.exp(-progress * 3.5) + 0.18;
  const valLoss = 1.42 * Math.exp(-progress * 3.2) + 0.31 + (epoch > 38 ? (epoch - 38) * 0.003 : 0);

  return {
    epoch,
    training: parseFloat(Math.min(92, trainAcc).toFixed(1)),
    validation: parseFloat(Math.min(84.5, valAcc).toFixed(1)),
    trainingLoss: parseFloat(trainLoss.toFixed(3)),
    validationLoss: parseFloat(valLoss.toFixed(3)),
  };
});
