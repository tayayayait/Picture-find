import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ClickFeedback, TargetItem } from '../types';
import {
  TARGET_ITEMS,
  GAME_IMAGE_URL,
  TOTAL_ITEMS,
  GAME_DURATION_SECONDS,
  HINT_COOLDOWN_SECONDS,
  SFX_CORRECT,
  SFX_WRONG,
  SFX_HINT,
  SFX_TIMEOUT,
  SFX_WARNING,
  SFX_COMPLETE,
  SCENE_BASE_WIDTH,
  SCENE_BASE_HEIGHT,
  HITBOX_SHRINK_PX,
  MIN_HITBOX_RADIUS_PX,
} from '../constants';
import { checkHit, getSceneScale } from '../utils/gameHelpers';
import { XCircle, Search, TimerReset, RefreshCw, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { FoodTableScene } from './FoodTableScene';

interface GameScreenProps {
  onComplete: () => void;
}

interface SpriteStyle {
  scale: number;
  rotate: number;
  opacity?: number;
}

const DEFAULT_SPRITE_STYLE: Required<SpriteStyle> = {
  scale: 0.45,
  rotate: 0,
  opacity: 1,
};

const HAMGU_SPRITE_STYLES: Record<string, SpriteStyle> = {
  'hamgu-1': { scale: 0.44, rotate: -8, opacity: 1 },
  'hamgu-2': { scale: 0.5, rotate: 6, opacity: 1 },
  'hamgu-3': { scale: 0.52, rotate: -4, opacity: 0.96 },
  'hamgu-4': { scale: 0.42, rotate: 4, opacity: 1 },
  'hamgu-5': { scale: 0.48, rotate: -6, opacity: 1 },
};

interface PositionedTarget extends TargetItem {
  sceneX: number;
  sceneY: number;
  percentX: number;
  percentY: number;
}

const BRAND_PRIMARY = '#B4002E';
const SPRITE_BASE_PERCENT = 12;
const TARGET_OFFSET_RANGE_PX = 42;
const SPRITE_MIN_BOUNDARY_PX = 90;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const pxToPercent = (value: number, base: number) => (value / base) * 100;
const randomOffset = (range: number) => (Math.random() * 2 - 1) * range;

const createPlacedTargets = (): PositionedTarget[] => {
  return TARGET_ITEMS.map(target => {
    const offsetX = randomOffset(TARGET_OFFSET_RANGE_PX);
    const offsetY = randomOffset(TARGET_OFFSET_RANGE_PX);
    const sceneX = clamp(target.x + offsetX, SPRITE_MIN_BOUNDARY_PX, SCENE_BASE_WIDTH - SPRITE_MIN_BOUNDARY_PX);
    const sceneY = clamp(target.y + offsetY, SPRITE_MIN_BOUNDARY_PX, SCENE_BASE_HEIGHT - SPRITE_MIN_BOUNDARY_PX);

    return {
      ...target,
      sceneX,
      sceneY,
      percentX: pxToPercent(sceneX, SCENE_BASE_WIDTH),
      percentY: pxToPercent(sceneY, SCENE_BASE_HEIGHT),
    };
  });
};

export const GameScreen: React.FC<GameScreenProps> = ({ onComplete }) => {
  const [placedTargets, setPlacedTargets] = useState<PositionedTarget[]>(() => createPlacedTargets());
  const [foundItems, setFoundItems] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<ClickFeedback[]>([]);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_SECONDS);
  const [status, setStatus] = useState<'playing' | 'failed' | 'complete'>('playing');
  const [hintTargetId, setHintTargetId] = useState<string | null>(null);
  const [lastHintUsedAt, setLastHintUsedAt] = useState<number | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const correctSfxRef = useRef<HTMLAudioElement | null>(null);
  const wrongSfxRef = useRef<HTMLAudioElement | null>(null);
  const hintSfxRef = useRef<HTMLAudioElement | null>(null);
  const timeoutSfxRef = useRef<HTMLAudioElement | null>(null);
  const warningSfxRef = useRef<HTMLAudioElement | null>(null);
  const completeSfxRef = useRef<HTMLAudioElement | null>(null);
  const boardControls = useAnimationControls();

  const sprites = placedTargets.map(target => {
    const style = HAMGU_SPRITE_STYLES[target.id] ?? DEFAULT_SPRITE_STYLE;
    return {
      ...target,
      scale: style.scale ?? DEFAULT_SPRITE_STYLE.scale,
      rotate: style.rotate ?? DEFAULT_SPRITE_STYLE.rotate,
      opacity: style.opacity ?? DEFAULT_SPRITE_STYLE.opacity,
    };
  });

  const triggerShake = useCallback(
    (intensity = 6) => {
      boardControls.start({
        x: [0, -intensity, intensity, -intensity * 0.6, intensity * 0.6, 0],
        transition: { duration: 0.45, ease: 'easeInOut' },
      });
    },
    [boardControls]
  );

  const playSound = (ref: React.RefObject<HTMLAudioElement>) => {
    const audio = ref.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => undefined);
  };

  useEffect(() => {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return;
    correctSfxRef.current = new Audio(SFX_CORRECT);
    wrongSfxRef.current = new Audio(SFX_WRONG);
    hintSfxRef.current = new Audio(SFX_HINT);
    timeoutSfxRef.current = new Audio(SFX_TIMEOUT);
    warningSfxRef.current = new Audio(SFX_WARNING);
    completeSfxRef.current = new Audio(SFX_COMPLETE);
  }, []);

  useEffect(() => {
    if (feedback.length > 0) {
      const timer = setTimeout(() => {
        setFeedback(prev => prev.slice(1));
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  useEffect(() => {
    if (foundItems.length === TOTAL_ITEMS && status === 'playing') {
      setStatus('complete');
      setTimeout(() => onComplete(), 800);
    }
  }, [foundItems, onComplete, status]);

  useEffect(() => {
    if (status === 'failed') {
      playSound(timeoutSfxRef);
      triggerShake(9);
    }
    if (status === 'complete') {
      playSound(completeSfxRef);
    }
  }, [status, triggerShake]);

  useEffect(() => {
    if (status !== 'playing') return;

    const interval = window.setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setStatus(current => (current === 'playing' ? 'failed' : current));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [status]);

  useEffect(() => {
    if (!hintTargetId) return;
    const timer = window.setTimeout(() => setHintTargetId(null), 1500);
    return () => window.clearTimeout(timer);
  }, [hintTargetId]);

  useEffect(() => {
    if (timeLeft === 10) {
      playSound(warningSfxRef);
    }
  }, [timeLeft]);

  const handleRetry = () => {
    setPlacedTargets(createPlacedTargets());
    setFoundItems([]);
    setFeedback([]);
    setTimeLeft(GAME_DURATION_SECONDS);
    setStatus('playing');
    setHintTargetId(null);
    setLastHintUsedAt(null);
    setIsImageLoaded(false);
  };

  const handleHint = () => {
    const now = Date.now();
    const elapsed = lastHintUsedAt ? (now - lastHintUsedAt) / 1000 : Infinity;
    if (status !== 'playing') return;
    if (foundItems.length === TOTAL_ITEMS) return;
    if (elapsed < HINT_COOLDOWN_SECONDS) return;

    const remaining = placedTargets.filter(item => !foundItems.includes(item.id));
    if (remaining.length === 0) return;

    const target = remaining[Math.floor(Math.random() * remaining.length)];
    setHintTargetId(target.id);
    setLastHintUsedAt(now);
    playSound(hintSfxRef);
    if (navigator.vibrate) navigator.vibrate(30);
  };

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    if (status !== 'playing') return;
    if (foundItems.length === TOTAL_ITEMS) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clickXPercent = ((e.clientX - rect.left) / rect.width) * 100;
    const clickYPercent = ((e.clientY - rect.top) / rect.height) * 100;
    const sceneScale = getSceneScale(rect, SCENE_BASE_WIDTH, SCENE_BASE_HEIGHT);
    const getHitboxMetrics = (item: PositionedTarget) => {
      const tolerancePx = Math.max(item.tolerancePx * sceneScale, MIN_HITBOX_RADIUS_PX);
      const shrinkPx = Math.min(HITBOX_SHRINK_PX * sceneScale, tolerancePx * 0.4);
      return { tolerancePx, shrinkPx };
    };

    const alreadyFound = placedTargets.some(
      item =>
        foundItems.includes(item.id) &&
        checkHit({
          clickXPercent,
          clickYPercent,
          targetXPercent: item.percentX,
          targetYPercent: item.percentY,
          rect,
          ...getHitboxMetrics(item),
        })
    );
    if (alreadyFound) return;

    let hitTarget: PositionedTarget | null = null;

    for (const item of placedTargets) {
      if (foundItems.includes(item.id)) continue;
      const { tolerancePx, shrinkPx } = getHitboxMetrics(item);
      const didHit = checkHit({
        clickXPercent,
        clickYPercent,
        targetXPercent: item.percentX,
        targetYPercent: item.percentY,
        rect,
        tolerancePx,
        shrinkPx,
      });

      if (didHit) {
        hitTarget = item;
        break;
      }
    }

    const newFeedback: ClickFeedback = {
      id: Date.now(),
      x: clickXPercent,
      y: clickYPercent,
      isHit: Boolean(hitTarget),
    };

    setFeedback(prev => [...prev, newFeedback]);

    if (hitTarget) {
      setFoundItems(prev => [...prev, hitTarget!.id]);
      playSound(correctSfxRef);
      if (navigator.vibrate) navigator.vibrate(50);
    } else {
      playSound(wrongSfxRef);
      triggerShake(6);
      if (navigator.vibrate) navigator.vibrate([50, 30, 50]);
    }
  };

  const progress = Math.max(0, Math.min(100, (timeLeft / GAME_DURATION_SECONDS) * 100));
  const minutes = Math.floor(timeLeft / 60).toString().padStart(1, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');
  const isCriticalTime = timeLeft <= 10;
  const hintCooldownLeft = lastHintUsedAt
    ? Math.max(0, HINT_COOLDOWN_SECONDS - Math.floor((Date.now() - lastHintUsedAt) / 1000))
    : 0;
  const canUseHint =
    status === 'playing' && foundItems.length < TOTAL_ITEMS && hintCooldownLeft === 0;

  const hintTarget = hintTargetId
    ? placedTargets.find(item => item.id === hintTargetId) || null
    : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-full bg-gradient-to-b from-[#460010] via-[#1b0105] to-[#060001] text-gray-900"
    >
      <div className="px-5 pt-4 pb-3 bg-white/90 backdrop-blur-xl flex flex-col gap-3 shadow-md shadow-rose-50/70 z-20 border-b border-rose-100">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.35em] uppercase text-[#c8324e]">
            <Search className="w-4 h-4" />
            <span>Hamgu Patrol</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-[minmax(0,2.3fr)_minmax(0,1fr)]">
            <div className="bg-white border border-rose-50 rounded-2xl px-4 py-3 shadow-inner shadow-rose-100/70 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-black uppercase tracking-wide" style={{ color: BRAND_PRIMARY }}>
                  <TimerReset className="w-4 h-4" />
                  Timer
                </div>
                <span
                  className={`font-mono text-2xl ${
                    isCriticalTime ? 'text-[#c80815] animate-pulse' : 'text-gray-900'
                  }`}
                >
                  {minutes}:{seconds}
                </span>
              </div>
              <div className="h-2 bg-rose-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width,background-color] ${
                    isCriticalTime
                      ? 'bg-[#c80815]'
                      : 'bg-gradient-to-r from-[#c80815] via-[#e43131] to-[#ff6b6b]'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <div className="bg-[#b4002e]/5 border border-[#b4002e]/20 rounded-2xl px-4 py-3 flex flex-col justify-center gap-1 text-sm text-[#5c0c16]">
              <div className="flex items-center justify-between font-semibold text-[#6b0d1a]">
                <span>Found</span>
                <span>
                  {foundItems.length} / {TOTAL_ITEMS}
                </span>
              </div>
              <p className="text-xs text-[#a51830] leading-snug">
              제한 시간 안에 햄구 다섯 마리를 모두 찾아내세요. 집중력이 승부!
              </p>
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-500">
          <p className="font-medium text-gray-600">
            40초 안에 숨어 있는 햄구 다섯 마리를 모두 찾아 경품 응모 기회를 잡으세요.
          </p>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-gradient-to-b from-[#5a0013] to-[#120105] px-4 py-6">
        <motion.div
          ref={containerRef}
          animate={boardControls}
          className="relative w-full max-w-3xl aspect-[4/3] min-h-[420px] max-h-[70vh] shadow-2xl shadow-rose-900/30 cursor-crosshair select-none touch-none rounded-[32px] overflow-hidden border border-[#631120] bg-[#2c050b]"
          onClick={handleImageClick}
        >
          <FoodTableScene />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.2),transparent_70%)] pointer-events-none mix-blend-screen" />

          {sprites.map((sprite, idx) => {
            const isFound = foundItems.includes(sprite.id);
            return (
              <div
                key={sprite.id}
                className="absolute pointer-events-none z-10 select-none drop-shadow-[0_10px_24px_rgba(152,69,42,0.3)]"
                style={{
                  left: `${sprite.percentX}%`,
                  top: `${sprite.percentY}%`,
                  width: `${SPRITE_BASE_PERCENT}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <motion.img
                  ref={idx === 0 ? imageRef : undefined}
                  src={GAME_IMAGE_URL}
                  alt="hamgu sticker"
                  className="w-full select-none pointer-events-none"
                  style={{ opacity: sprite.opacity }}
                  initial={false}
                  animate={{
                    scale: isFound ? sprite.scale * 1.15 : sprite.scale,
                    rotate: sprite.rotate,
                  }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  draggable={false}
                />
              </div>
            );
          })}

          <AnimatePresence>
            {placedTargets.map(item => {
              const isFound = foundItems.includes(item.id);
              if (!isFound) return null;
              return (
                <motion.div
                  key={item.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="absolute w-12 h-12 -ml-6 -mt-6 z-20 pointer-events-none drop-shadow-[0_4px_8px_rgba(200,8,21,0.25)]"
                  style={{ left: `${item.percentX}%`, top: `${item.percentY}%` }}
                >
                  <div className="w-full h-full rounded-full border-[6px] border-[#c80815] bg-white/90 flex items-center justify-center text-[#c80815] text-2xl font-black">
                    O
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {hintTarget && !foundItems.includes(hintTarget.id) && (
            <motion.div
              key={`hint-${hintTarget.id}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.1, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-20 h-20 -ml-10 -mt-10 z-20 pointer-events-none"
              style={{ left: `${hintTarget.percentX}%`, top: `${hintTarget.percentY}%` }}
            >
              <div className="w-full h-full rounded-full border-[4px] border-amber-300 bg-amber-100/40 shadow-[0_0_20px_rgba(251,191,36,0.9)]" />
            </motion.div>
          )}

          <AnimatePresence>
            {feedback.map(fb => (
              <motion.div
                key={fb.id}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute -ml-8 -mt-8 w-16 h-16 pointer-events-none flex items-center justify-center"
                style={{ left: `${fb.x}%`, top: `${fb.y}%` }}
              >
                {fb.isHit ? (
                  <div className="w-full h-full rounded-full border-[5px] border-[#c80815] bg-white/80 flex items-center justify-center text-[#c80815] text-2xl font-black animate-ping">
                    O
                  </div>
                ) : (
                  <div className="w-full h-full rounded-full border-[4px] border-rose-400 bg-white/80 flex items-center justify-center animate-[shake_0.35s_ease]">
                    <XCircle className="w-7 h-7 text-rose-500" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {status === 'failed' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/65 backdrop-blur-sm flex flex-col items-center justify-center text-white gap-4"
              >
                <div className="bg-white/95 text-center px-6 py-5 rounded-2xl shadow-xl text-gray-900 max-w-xs w-[85%]">
                  <div className="flex justify-center mb-3">
                    <RefreshCw className="w-8 h-8 text-[#c80815]" />
                  </div>
                  <p className="font-bold text-lg mb-2 text-[#c80815]">아쉽게도 시간이 초과됐어요.</p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    다시 섞인 배경에서 햄구들을 찾아보세요!
                  </p>
                  <button
                    onClick={handleRetry}
                    className="mt-4 w-full bg-[#c80815] text-white py-3 rounded-xl font-semibold shadow-lg shadow-rose-300 active:translate-y-[1px] transition"
                  >
                    다시 도전하기
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="p-4 bg-white/90 border-t border-rose-100 backdrop-blur-md">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <p className="text-gray-500 text-xs sm:text-sm font-semibold">
            힌트: 찾기 어렵다면 힌트를 눌러 도움을 받아보세요.
          </p>
          <button
            type="button"
            onClick={handleHint}
            disabled={!canUseHint}
            aria-label="힌트 사용하기"
            className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 text-xs font-bold shadow-md transition disabled:opacity-40 disabled:cursor-not-allowed ${
              canUseHint
                ? 'bg-[#c80815] text-white border-[#c80815] shadow-rose-200 hover:bg-[#a80710]'
                : 'bg-rose-50 text-rose-400 border-rose-200'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            {hintCooldownLeft > 0 && (
              <span className="absolute -bottom-3 text-[10px] font-semibold text-rose-400">
                {hintCooldownLeft}초
              </span>
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes ping {
          0% { transform: scale(0.5); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }
        .animate-ping {
          animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </motion.div>
  );
};
