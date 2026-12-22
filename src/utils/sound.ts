let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  try {
    if (typeof window === 'undefined') return null;
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  durationSec: number,
  delaySec = 0,
  type: OscillatorType = 'sine',
  peakGain = 0.08,
): void {
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Ignore Web Audio failures in muted or restricted environments
  }
}

export function playClickSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(520, 0.055, 0, 'triangle', 0.045);
}

export function playCorrectSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 'triangle', 0.08);
  playTone(659.25, 0.15, 0.07, 'triangle', 0.08);
  playTone(783.99, 0.22, 0.14, 'triangle', 0.085);
}

export function playWrongSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(260, 0.14, 0, 'sine', 0.06);
  playTone(215, 0.2, 0.09, 'sine', 0.055);
}

export function playCompleteSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 'triangle', 0.08);
  playTone(659.25, 0.14, 0.08, 'triangle', 0.08);
  playTone(783.99, 0.14, 0.16, 'triangle', 0.08);
  playTone(1046.5, 0.36, 0.24, 'triangle', 0.095);
}
