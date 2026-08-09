# TouchBridge

TouchBridge is an open-source Progressive Web App (PWA) concept for bridging digital and physical interfaces for visually impaired users. It uses the rear camera as a live viewfinder and maps physical buttons and controls into touch-explorable regions on the screen.

## Features

- Full-screen rear-camera live preview
- Touch and pointer tracking over the camera feed
- Normalized coordinate mapping for physical interface regions
- Real-time audio feedback via Web Speech API
- Haptic feedback on region entry via Vibration API
- Accessibility-first UI with screen reader-friendly status reporting

## Project structure

```
/src
  /components
    CameraTouchView.tsx
  /models
    detection.ts
    mapping.ts
  /services
    camera.ts
    haptics.ts
    speech.ts
  App.tsx
  main.tsx
  styles.css
manifest.webmanifest
vite.config.ts
package.json
tsconfig.json
```

## Installation

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Usage

1. Open the app in a browser that supports camera access and PWA features.
2. Allow camera access when prompted.
3. Place the phone so the rear camera sees the physical interface.
4. Drag your finger across the screen to hear labels for detected button regions.

## Implementation notes

- `src/components/CameraTouchView.tsx` manages the live camera stream, touch/pointer event loop, normalized hit-testing, speech output, and vibration cues.
- `src/services/camera.ts` abstracts camera initialization and cleanup.
- `src/services/speech.ts` encapsulates low-latency text-to-speech with cancellation.
- `src/services/haptics.ts` wraps device vibration for tactile boundary feedback.
- `src/models/detection.ts` currently contains a stubbed detection loader; replace it with a lightweight TensorFlow.js or OpenCV.js detection pipeline for real-world button recognition.
- `src/models/mapping.ts` provides normalized coordinate conversions and region hit-testing.

## Next steps

- Replace sample region detection with on-device computer vision.
- Add a Web Worker for continuous frame inference.
- Improve orientation handling and viewport aspect ratio mapping.
- Add robust offline PWA support and installation instructions.

## License

This project is open-source and intended for community contributions.
