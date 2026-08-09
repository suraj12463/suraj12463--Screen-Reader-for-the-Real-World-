export type DetectedRegion = {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

export async function detectRegionsFromVideo(video: HTMLVideoElement): Promise<DetectedRegion[]> {
  // TODO: Replace this sample stub with a TensorFlow.js / OpenCV.js model.
  return [
    { id: 'button-1', label: 'Button one', x: 0.12, y: 0.2, width: 0.3, height: 0.15 },
    { id: 'button-2', label: 'Button two', x: 0.55, y: 0.25, width: 0.28, height: 0.16 },
    { id: 'start', label: 'Start button', x: 0.34, y: 0.62, width: 0.3, height: 0.14 },
  ];
}
