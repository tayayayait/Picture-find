import { TargetItem } from './types';

export const GAME_DURATION_SECONDS = 40;
export const HINT_COOLDOWN_SECONDS = 10;

export const GAME_IMAGE_URL = '/hamgu-scene.png';
export const SCENE_BASE_WIDTH = 1024;
export const SCENE_BASE_HEIGHT = 768;
export const HITBOX_SHRINK_PX = 12;
export const MIN_HITBOX_RADIUS_PX = 18;

export const TARGET_ITEMS: TargetItem[] = [
  {
    id: 'hamgu-1',
    name: 'Hamgu 1',
    x: 260,
    y: 310,
    tolerancePx: 20,
    description: 'Scallion cluster hamgu',
  },
  {
    id: 'hamgu-2',
    name: 'Hamgu 2',
    x: 760,
    y: 250,
    tolerancePx: 20,
    description: 'Right pepper hamgu',
  },
  {
    id: 'hamgu-3',
    name: 'Hamgu 3',
    x: 540,
    y: 360,
    tolerancePx: 20,
    description: 'Noodle rim hamgu',
  },
  {
    id: 'hamgu-4',
    name: 'Hamgu 4',
    x: 420,
    y: 540,
    tolerancePx: 20,
    description: 'Pot tofu hamgu',
  },
  {
    id: 'hamgu-5',
    name: 'Hamgu 5',
    x: 700,
    y: 580,
    tolerancePx: 20,
    description: 'Bottom pepper hamgu',
  },
];

export const TOTAL_ITEMS = TARGET_ITEMS.length;

export const PARTICIPATION_API_URL = "/api/event/hamgu/participate";

export const SFX_CORRECT = '/sfx-correct.mp3';
export const SFX_WRONG = '/sfx-wrong.mp3';
export const SFX_HINT = '/sfx-hint.mp3';
export const SFX_TIMEOUT = '/sfx-timeout.mp3';
export const SFX_WARNING = '/sfx-warning.mp3';
export const SFX_COMPLETE = '/sfx-complete.mp3';
