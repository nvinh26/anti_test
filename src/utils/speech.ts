/**
 * Converts Vietnamese math prompts containing fraction tokens, symbols, and units
 * into natural spoken Vietnamese text for Web Speech API read-aloud.
 */
export function mathPromptToSpeechText(prompt: string, subPrompt?: string): string {
  const combined = subPrompt ? `${prompt}. ${subPrompt}` : prompt;
  return combined
    .replace(/\[\[frac:(\d+)\/(\d+)\]\]/g, '$1 phần $2')
    .replace(/km\/giờ/gi, 'ki lô mét trên giờ')
    .replace(/cm²/g, 'xen ti mét vuông')
    .replace(/m²/g, 'mét vuông')
    .replace(/(^|\s)cm(\b|[.,?!])/g, '$1xen ti mét$2')
    .replace(/(^|\s)dm(\b|[.,?!])/g, '$1đề xi mét$2')
    .replace(/(^|\s)kg(\b|[.,?!])/g, '$1ki lô gam$2')
    .replace(/\+/g, ' cộng ')
    .replace(/[−-]/g, ' trừ ')
    .replace(/×/g, ' nhân ')
    .replace(/÷/g, ' chia ')
    .replace(/=/g, ' bằng ')
    .replace(/</g, ' bé hơn ')
    .replace(/>/g, ' lớn hơn ')
    .replace(/\?/g, ' bao nhiêu ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stopSpeaking(): void {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore restricted synthesis environments
  }
}

export function speakVietnamese(text: string): boolean {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return false;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.95;
    utterance.pitch = 1.05;

    const voices = synth.getVoices();
    const viVoice = voices.find((v) => v.lang.toLowerCase().startsWith('vi'));
    if (viVoice) {
      utterance.voice = viVoice;
    }
    synth.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
