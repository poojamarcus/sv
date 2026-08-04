/**
 * Converts text to spoken audio using the browser's SpeechSynthesis API. 
 * Automatically outputs to the system's preferred audio destination (e.g. speakers or Bluetooth headset).
 * 
 * @param {string} text - The words/commands to speak.
 * @param {Function} [onEndCallback] - Optional callback fired when speaking finishes.
 */
export function speak(text, onEndCallback) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis is not supported in this environment.');
    return;
  }

  // Clear any pending utterances to speak the new command immediately
  window.speechSynthesis.cancel();

  // Do not speak placeholder states
  if (!text || text === 'Waiting...' || text === 'No Hand Detected') {
    if (onEndCallback) onEndCallback();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 1.0; // Natural speech speed
  utterance.pitch = 1.0; // Natural pitching
  
  utterance.onend = () => {
    if (onEndCallback) {
      onEndCallback();
    }
  };

  utterance.onerror = (event) => {
    console.error('SpeechSynthesis error:', event);
    if (onEndCallback) onEndCallback();
  };

  window.speechSynthesis.speak(utterance);
}

/**
 * Halts any active speech synthesis output.
 */
export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
