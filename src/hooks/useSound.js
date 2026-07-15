import { useContext, useCallback } from 'react';
import { ShopContext } from '../context/ShopContext';

// Tiny base64-encoded pop sound (44100Hz, mono, ~50ms)
const POP_SOUND_B64 = 'data:audio/wav;base64,UklGRiQBAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQABAACA/3//gP+A/3//f/9//3//f/+A/4D/f/9//3//f/9//37/fv9+/37/fv99/33/fv9+/33/fP98/3z/fP98/3v/e/97/3v/ev96/3r/ev96/3r/ef95/3r/ev96/3v/e/98/3z/ff9+/3//gP+B/4L/g/+F/4b/iP+K/4z/jv+Q/5P/lf+Y/5v/nv+h/6X/qP+r/6//sv+2/7n/vf/A/8T/x//L/8//0v/V/9j/2//e/+D/4//l/+f/6f/r/+z/7v/v//D/8f/y//P/9P/0//X/9v/2//b/9//3//f/9//3//f/9//3//b/9v/2//X/9f/0//T/8//y//H/8P/v/+7/7f/s/+v/6v/p/+j/5//m/+X/5A==';

let audioCtx = null;
let popBuffer = null;

// Decode the pop sound lazily
async function initAudio() {
  if (audioCtx) return;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const response = await fetch(POP_SOUND_B64);
    const arrayBuffer = await response.arrayBuffer();
    popBuffer = await audioCtx.decodeAudioData(arrayBuffer);
  } catch {
    // silently fail — sound is optional
    audioCtx = null;
  }
}

function playPop() {
  if (!audioCtx || !popBuffer) return;
  try {
    const source = audioCtx.createBufferSource();
    source.buffer = popBuffer;
    const gain = audioCtx.createGain();
    gain.gain.value = 0.15; // keep it subtle
    source.connect(gain);
    gain.connect(audioCtx.destination);
    source.start(0);
  } catch {
    // silently fail
  }
}

/**
 * Hook that provides a playClick function.
 * Respects the global soundEnabled state from ShopContext.
 */
export function useSound() {
  const { soundEnabled } = useContext(ShopContext);

  const playClick = useCallback(() => {
    if (!soundEnabled) return;
    initAudio().then(() => playPop());
  }, [soundEnabled]);

  return { playClick };
}
