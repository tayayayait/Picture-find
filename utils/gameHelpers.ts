export interface HitCheckPayload {
  clickXPercent: number;
  clickYPercent: number;
  targetXPercent: number;
  targetYPercent: number;
  rect: DOMRect;
  tolerancePx: number;
  shrinkPx?: number;
}

/**
 * Checks whether the click landed within a tolerance radius that is expressed in pixels.
 * Using pixels keeps the hit-area stable regardless of responsive scaling.
 */
export const checkHit = ({
  clickXPercent,
  clickYPercent,
  targetXPercent,
  targetYPercent,
  rect,
  tolerancePx,
  shrinkPx = 0,
}: HitCheckPayload): boolean => {
  if (!rect.width || !rect.height) return false;

  const dxPx = ((clickXPercent - targetXPercent) / 100) * rect.width;
  const dyPx = ((clickYPercent - targetYPercent) / 100) * rect.height;
  const distance = Math.hypot(dxPx, dyPx);
  const effectiveTolerance = Math.max(4, tolerancePx - shrinkPx);

  return distance <= effectiveTolerance;
};

export const getSceneScale = (
  rect: DOMRect,
  baseWidth: number,
  baseHeight: number
): number => {
  if (!baseWidth || !baseHeight) {
    return 1;
  }
  const scaleX = rect.width / baseWidth;
  const scaleY = rect.height / baseHeight;
  return Math.min(scaleX, scaleY);
};

/**
 * Validates Korean phone numbers format: 010-XXXX-XXXX
 */
export const validatePhone = (phone: string): boolean => {
  const regex = /^010-\d{4}-\d{4}$/;
  return regex.test(phone);
};

/**
 * Formats a raw input string into 010-XXXX-XXXX format automatically
 */
export const formatPhoneNumber = (value: string): string => {
  const numbers = value.replace(/[^\d]/g, '');
  if (numbers.length <= 3) return numbers;
  if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
  return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
};

