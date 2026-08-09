import { useEffect, useMemo, useRef, useState } from 'react';

type DetectedRegion = {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

type FeedbackState = {
  currentRegionId: string | null;
  lastSpoken: string | null;
};

const VOICE_RATE = 1.0;
const VOICE_PITCH = 1.0;
const MIN_SPEECH_INTERVAL = 250;

function createSpeechUtterance(text: string) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = VOICE_RATE;
  utterance.pitch = VOICE_PITCH;
  utterance.volume = 1;
  return utterance;
}

function speak(text: string) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(createSpeechUtterance(text));
}

function vibrate(pattern: number | number[]) {
  if (navigator.vibrate) {
    navigator.vibrate(pattern);
  }
}

export default function CameraTouchView() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [detectedRegions, setDetectedRegions] = useState<DetectedRegion[]>([]);
  const feedbackRef = useRef<FeedbackState>({ currentRegionId: null, lastSpoken: null });
  const lastSpeechTimeRef = useRef<number>(0);
  const [permissionMessage, setPermissionMessage] = useState('Initializing camera...');

  useEffect(() => {
    let stream: MediaStream | null = null;
    async function initCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setPermissionMessage('Touch the screen to explore physical buttons.');
        }
      } catch (error) {
        setPermissionMessage('Camera access denied. Please allow camera permission and refresh.');
        console.error('Camera error', error);
      }
    }

    initCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    // Placeholder region detection. Replace with TensorFlow.js / OpenCV.js integration.
    const sampleRegions: DetectedRegion[] = [
      { id: 'button-1', label: 'Button one', x: 0.12, y: 0.2, width: 0.3, height: 0.15 },
      { id: 'button-2', label: 'Button two', x: 0.55, y: 0.25, width: 0.28, height: 0.16 },
      { id: 'start', label: 'Start button', x: 0.34, y: 0.62, width: 0.3, height: 0.14 },
    ];
    setDetectedRegions(sampleRegions);
  }, []);

  const hitTestRegion = (event: React.PointerEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return null;
    const bounds = containerRef.current.getBoundingClientRect();
    const clientX = 'touches' in event ? event.touches[0]?.clientX : event.clientX;
    const clientY = 'touches' in event ? event.touches[0]?.clientY : event.clientY;
    if (clientX === undefined || clientY === undefined) return null;

    const normalizedX = (clientX - bounds.left) / bounds.width;
    const normalizedY = (clientY - bounds.top) / bounds.height;

    return detectedRegions.find((region) => {
      return (
        normalizedX >= region.x &&
        normalizedX <= region.x + region.width &&
        normalizedY >= region.y &&
        normalizedY <= region.y + region.height
      );
    })
      || null;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const region = hitTestRegion(event);
    updateFeedback(region);
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    event.preventDefault();
    const region = hitTestRegion(event);
    updateFeedback(region);
  };

  const updateFeedback = (region: DetectedRegion | null) => {
    const now = performance.now();
    const regionId = region?.id ?? null;
    const label = region?.label ?? 'No labeled button detected';

    if (regionId === feedbackRef.current.currentRegionId) {
      if (now - lastSpeechTimeRef.current > 250 && regionId) {
        speak(label);
        lastSpeechTimeRef.current = now;
      }
      return;
    }

    feedbackRef.current.currentRegionId = regionId;

    if (regionId) {
      vibrate(30);
      if (now - lastSpeechTimeRef.current > MIN_SPEECH_INTERVAL) {
        speak(label);
        lastSpeechTimeRef.current = now;
      }
    } else if (now - lastSpeechTimeRef.current > MIN_SPEECH_INTERVAL) {
      speak(label);
      lastSpeechTimeRef.current = now;
    }
  };

  const regionOverlays = useMemo(
    () =>
      detectedRegions.map((region) => (
        <div
          key={region.id}
          className="region-overlay"
          style={{
            left: `${region.x * 100}%`,
            top: `${region.y * 100}%`,
            width: `${region.width * 100}%`,
            height: `${region.height * 100}%`,
          }}
          aria-label={region.label}
          role="button"
        />
      )),
    [detectedRegions],
  );

  return (
    <div className="app-shell">
      <div className="camera-panel" ref={containerRef} onPointerMove={handlePointerMove} onTouchMove={handleTouchMove}>
        <video ref={videoRef} className="camera-view" playsInline muted aria-label="Live camera preview" />
        <div className="camera-overlay" aria-hidden="true">
          {regionOverlays}
        </div>
      </div>
      <div className="status-bar" role="status" aria-live="polite">
        {permissionMessage}
      </div>
    </div>
  );
}
