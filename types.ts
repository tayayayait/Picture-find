// Game States
export type ScreenState = 'landing' | 'playing' | 'form' | 'success';

// Hidden Object Target Definition
export interface TargetItem {
  id: string;
  name: string;
  x: number; // Base pixel coordinate relative to SCENE_BASE_WIDTH
  y: number; // Base pixel coordinate relative to SCENE_BASE_HEIGHT
  tolerancePx: number; // Hit radius (px) anchored to the base scene size
  description: string;
}

// Click Feedback (Visual ripples)
export interface ClickFeedback {
  id: number;
  x: number; // Percentage
  y: number; // Percentage
  isHit: boolean;
}

// Form Data Model
export interface UserSubmission {
  name: string;
  phone: string;
  agreedToPrivacy: boolean;
  agreedToMarketing: boolean;
  timestamp: string;
}

// Global window extension for confetti
declare global {
  interface Window {
    confetti: any;
  }
}
