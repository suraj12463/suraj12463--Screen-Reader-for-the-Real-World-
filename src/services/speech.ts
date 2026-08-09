const VOICE_RATE = 1.0;
const VOICE_PITCH = 1.0;
const VOICE_LANGUAGE = 'en-US';

export function createSpeechUtterance(text: string) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = VOICE_LANGUAGE;
  utterance.rate = VOICE_RATE;
  utterance.pitch = VOICE_PITCH;
  utterance.volume = 1;
  return utterance;
}

export function cancelSpeech() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function speak(text: string) {
  if (!window.speechSynthesis) return;
  cancelSpeech();
  window.speechSynthesis.speak(createSpeechUtterance(text));
}
