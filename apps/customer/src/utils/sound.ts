let audioContext: AudioContext | null = null;

/**
 * Plays a short, gentle two-note chime using the Web Audio API.
 * Only call this from a user action handler. Any failure is ignored so sound
 * is never required to understand success.
 */
export function playSuccessSound(): void {
  try {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    audioContext = audioContext ?? new AudioCtor();
    const context = audioContext;
    if (context.state === 'suspended') {
      void context.resume().catch(() => undefined);
    }
    const start = context.currentTime + 0.01;
    const notes: [number, number][] = [
      [659.25, 0],
      [880, 0.11],
    ];
    for (const [frequency, offset] of notes) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, start + offset);
      gain.gain.setValueAtTime(0.0001, start + offset);
      gain.gain.exponentialRampToValueAtTime(0.07, start + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + offset + 0.28);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(start + offset);
      oscillator.stop(start + offset + 0.3);
    }
  } catch {
    // Sound is optional; ignore autoplay or audio-device errors.
  }
}
