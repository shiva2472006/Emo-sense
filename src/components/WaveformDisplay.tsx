import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2 } from 'lucide-react';
import { generateWaveformPattern, playEmotionalSpeech } from '../utils/audioSynthesizer';

interface WaveformDisplayProps {
  fileName: string;
  duration: string;
  sampleRate: string;
  transcript: string;
  targetEmotion: string;
  audioBlobUrl?: string | null;
  onTimeUpdate?: (currentTime: number, totalDuration: number) => void;
}

export const WaveformDisplay: React.FC<WaveformDisplayProps> = ({
  fileName,
  duration,
  sampleRate,
  transcript,
  targetEmotion,
  audioBlobUrl,
  onTimeUpdate,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0); // 0 to 1
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const totalDurationSec = useRef(7);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speechControllerRef = useRef<{ stop: () => void } | null>(null);

  // Generate waveform bars based on file and text
  const [bars, setBars] = useState<number[]>([]);

  useEffect(() => {
    // parse duration e.g. "00:07" -> 7
    const parts = duration.split(':');
    if (parts.length === 2) {
      const sec = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
      totalDurationSec.current = sec > 0 ? sec : 7;
    }

    setBars(generateWaveformPattern(fileName + transcript, 68));
    setIsPlaying(false);
    setPlaybackProgress(0);
    setCurrentTimeSec(0);

    return () => {
      speechControllerRef.current?.stop();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [fileName, transcript, duration]);

  const handlePlayToggle = () => {
    if (isPlaying) {
      if (audioBlobUrl && audioRef.current) {
        audioRef.current.pause();
      } else {
        speechControllerRef.current?.stop();
      }
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);

    // If we have a real recorded/uploaded audio blob
    if (audioBlobUrl) {
      if (!audioRef.current) {
        audioRef.current = new Audio(audioBlobUrl);
      } else if (audioRef.current.src !== audioBlobUrl) {
        audioRef.current.src = audioBlobUrl;
      }

      audioRef.current.currentTime = playbackProgress * (audioRef.current.duration || totalDurationSec.current);
      audioRef.current.play().catch(e => console.warn('Audio play error:', e));

      audioRef.current.ontimeupdate = () => {
        if (!audioRef.current) return;
        const cur = audioRef.current.currentTime;
        const dur = audioRef.current.duration || totalDurationSec.current;
        const p = Math.min(1, cur / dur);
        setPlaybackProgress(p);
        setCurrentTimeSec(cur);
        onTimeUpdate?.(cur, dur);
      };

      audioRef.current.onended = () => {
        setIsPlaying(false);
        setPlaybackProgress(1);
      };
      return;
    }

    // Otherwise play synthesized emotional speech
    speechControllerRef.current = playEmotionalSpeech(
      transcript,
      targetEmotion,
      (progress, curTime, dur) => {
        setPlaybackProgress(progress);
        setCurrentTimeSec(curTime);
        onTimeUpdate?.(curTime, dur);
      },
      () => {
        setIsPlaying(false);
        setPlaybackProgress(1);
      }
    );
  };

  const handleReset = () => {
    speechControllerRef.current?.stop();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setPlaybackProgress(0);
    setCurrentTimeSec(0);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newProgress = Math.max(0, Math.min(1, clickX / rect.width));
    setPlaybackProgress(newProgress);
    const newTime = newProgress * totalDurationSec.current;
    setCurrentTimeSec(newTime);

    if (audioBlobUrl && audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-2">
      {/* Title & Metadata Header */}
      <div className="flex items-center justify-between text-xs font-medium text-slate-600">
        <span className="flex items-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5 text-blue-600" />
          <span>Audio signal ({fileName} • {duration} • {sampleRate})</span>
        </span>
        <div className="flex items-center gap-2 text-slate-500 font-mono text-[11px]">
          <span>{formatTime(currentTimeSec)}</span>
          <span>/</span>
          <span>{duration}</span>
        </div>
      </div>

      {/* Waveform Canvas / Bar Container */}
      <div
        className="relative h-24 bg-slate-50/80 rounded-lg border border-slate-200/90 p-2.5 flex items-center gap-[2px] cursor-pointer group overflow-hidden select-none"
        onClick={handleSeek}
        title="Click anywhere to seek"
      >
        {/* Center zero line */}
        <div className="absolute inset-x-0 top-1/2 h-[1px] bg-slate-200 pointer-events-none" />

        {/* Playback progress background tint */}
        <div
          className="absolute inset-y-0 left-0 bg-blue-50/60 pointer-events-none transition-[width] duration-75"
          style={{ width: `${playbackProgress * 100}%` }}
        />

        {/* Scrubber Playhead Line */}
        <div
          className="absolute inset-y-0 w-[2px] bg-blue-600 shadow-sm pointer-events-none z-10 transition-[left] duration-75"
          style={{ left: `${playbackProgress * 100}%` }}
        >
          <div className="w-2.5 h-2.5 -ml-1 -top-1 bg-blue-600 rounded-full shadow" />
        </div>

        {/* Waveform Bars */}
        <div className="relative w-full h-full flex items-center justify-between gap-[2px] z-0">
          {bars.map((height, idx) => {
            const barProgress = idx / bars.length;
            const isPlayed = barProgress <= playbackProgress;
            // Height between 8% and 94%
            const barHeightPct = Math.max(10, Math.round(height * 88));

            return (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center justify-center h-full"
              >
                <div
                  className={`w-full rounded-full transition-colors duration-150 ${
                    isPlayed
                      ? 'bg-blue-600 group-hover:bg-blue-700'
                      : 'bg-sky-300/80 hover:bg-sky-400'
                  }`}
                  style={{ height: `${barHeightPct}%` }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Audio Playback Controls */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayToggle}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-white transition-colors shadow-xs ${
              isPlaying
                ? 'bg-amber-600 hover:bg-amber-700'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play Audio</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
            title="Reset to beginning"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <span className="text-[11px] text-slate-400">
          Acoustic Prosody & Pitch Analysis
        </span>
      </div>
    </div>
  );
};
