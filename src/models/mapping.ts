import type { DetectedRegion } from './detection';

export type NormalizedPoint = {
  x: number;
  y: number;
};

export function normalizeTouchPoint(clientX: number, clientY: number, bounds: DOMRect): NormalizedPoint {
  return {
    x: (clientX - bounds.left) / bounds.width,
    y: (clientY - bounds.top) / bounds.height,
  };
}

export function hitTestRegion(point: NormalizedPoint, regions: DetectedRegion[]): DetectedRegion | null {
  return (
    regions.find((region) => {
      return (
        point.x >= region.x &&
        point.x <= region.x + region.width &&
        point.y >= region.y &&
        point.y <= region.y + region.height
      );
    }) || null
  );
}
