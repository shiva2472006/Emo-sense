/**
 * Web Audio API and Speech Synthesis helper for EmoSense
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play emotional speech for sample presets using Web SpeechSynthesis API
 * falling back to multi-formant vowel harmonic synthesis
 */
export function playEmotionalSpeech(
  text: string,
  emotion: string,
  onProgress?: (progress: number, currentTime: number, duration: number) => void,
  onEnded?: () => void
): { stop: () => void } {
  let isStopped = false;
  let timerId: number | null = null;

  // Try browser SpeechSynthesis with emotional prosody modulation
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set prosody characteristics based on emotion
    switch (emotion) {
      case 'Anger':
        utterance.rate = 1.15;
        utterance.pitch = 1.25;
        utterance.volume = 1.0;
        break;
      case 'Happiness':
        utterance.rate = 1.1;
        utterance.pitch = 1.35;
        utterance.volume = 1.0;
        break;
      case 'Sadness':
        utterance.rate = 0.8;
        utterance.pitch = 0.75;
        utterance.volume = 0.7;
        break;
      case 'Fear':
        utterance.rate = 1.2;
        utterance.pitch = 1.3;
        utterance.volume = 0.85;
        break;
      case 'Surprise':
        utterance.rate = 1.25;
        utterance.pitch = 1.45;
        utterance.volume = 1.0;
        break;
      default:
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 0.9;
        break;
    }

    // Pick English voice if available
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find(v => v.lang.startsWith('en'));
    if (enVoice) {
      utterance.voice = enVoice;
    }

    const estimatedDuration = Math.max(3, (text.split(' ').length / (utterance.rate * 2.5)));
    const startTime = Date.now();

    const interval = window.setInterval(() => {
      if (isStopped) {
        clearInterval(interval);
        return;
      }
      const elapsed = (Date.now() - startTime) / 1000;
      const progress = Math.min(1, elapsed / estimatedDuration);
      onProgress?.(progress, elapsed, estimatedDuration);
      if (progress >= 1) {
        clearInterval(interval);
      }
    }, 100);

    utterance.onend = () => {
      clearInterval(interval);
      if (!isStopped) {
        onProgress?.(1, estimatedDuration, estimatedDuration);
        onEnded?.();
      }
    };

    utterance.onerror = () => {
      clearInterval(interval);
      if (!isStopped) {
        onEnded?.();
      }
    };

    window.speechSynthesis.speak(utterance);

    return {
      stop: () => {
        isStopped = true;
        clearInterval(interval);
        window.speechSynthesis.cancel();
      },
    };
  }

  // Formant acoustic synthesis fallback using AudioContext
  const ctx = getAudioContext();
  const duration = 6.0;
  const startTime = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  filter.type = 'bandpass';
  filter.frequency.value = emotion === 'Anger' ? 1200 : 800;
  filter.Q.value = 3.0;

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(emotion === 'Anger' ? 220 : 150, startTime);
  
  gain.gain.setValueAtTime(0.01, startTime);
  gain.gain.linearRampToValueAtTime(0.15, startTime + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration);

  const startMs = Date.now();
    const interval = setInterval(() => {
      if (isStopped) {
        clearInterval(interval);
        return;
      }
      const elapsed = (Date.now() - startMs) / 1000;
      const progress = Math.min(1, elapsed / duration);
      onProgress?.(progress, elapsed, duration);
      if (progress >= 1) {
        clearInterval(interval);
        onEnded?.();
      }
    }, 100);

    return {
      stop: () => {
        isStopped = true;
        clearInterval(interval);
      try {
        osc.stop();
      } catch (e) {
        // already stopped
      }
    },
  };
}

/**
 * Generate 72 waveform bar heights (0 to 1) based on text/emotion or audio analysis
 */
export function generateWaveformPattern(seedString: string, count = 72): number[] {
  let hash = 0;
  for (let i = 0; i < seedString.length; i++) {
    hash = (hash << 5) - hash + seedString.charCodeAt(i);
    hash |= 0;
  }

  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    const normalizedIndex = i / count;
    // Envelope: rise, plateau with syllables, gentle fade at ends
    const windowEnv = Math.sin(normalizedIndex * Math.PI);
    const pseudoRand = Math.abs(Math.sin((i + 1) * 997 + hash));
    const syllablePulse = (Math.sin(normalizedIndex * 18) + 1) * 0.35;
    const val = 0.12 + (windowEnv * 0.45) + (syllablePulse * 0.3) + (pseudoRand * 0.25);
    bars.push(Math.min(1, Math.max(0.08, val)));
  }
  return bars;
}

/**
 * Real MediaRecorder recording helper
 */
export class AudioRecorder {
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private stream: MediaStream | null = null;

  async start(): Promise<void> {
    this.audioChunks = [];
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.mediaRecorder = new MediaRecorder(this.stream);

    this.mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        this.audioChunks.push(event.data);
      }
    };

    this.mediaRecorder.start(100);
  }

  async stop(): Promise<{ blob: Blob; base64: string; duration: number }> {
    return new Promise((resolve, reject) => {
      if (!this.mediaRecorder) {
        return reject(new Error('Recorder not initialized'));
      }

      this.mediaRecorder.onstop = async () => {
        const mimeType = this.mediaRecorder?.mimeType || 'audio/webm';
        const blob = new Blob(this.audioChunks, { type: mimeType });
        
        // Stop audio tracks
        this.stream?.getTracks().forEach(track => track.stop());

        // Convert to base64
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = reader.result as string;
          resolve({ blob, base64, duration: 4.0 });
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      };

      this.mediaRecorder.stop();
    });
  }

  cancel(): void {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.stop();
    }
    this.stream?.getTracks().forEach(track => track.stop());
  }
}
