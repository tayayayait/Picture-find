import React, { useState, useEffect } from 'react';
import { ScreenState } from './types';
import { GameScreen } from './components/GameScreen';
import { FormModal } from './components/FormModal';
import { Button } from './components/Button';
import { Search, Share2, RefreshCw, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenState>('landing');

  // Trigger confetti when entering Success state
  useEffect(() => {
    if (screen === 'success' && window.confetti) {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        window.confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#c80815', '#ff8a8a', '#ffd166']
        });
        window.confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#c80815', '#ff8a8a', '#ffd166']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [screen]);

  return (
    <AnimatePresence mode="wait">
      {screen === 'landing' && (
        <motion.div 
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          className="min-h-screen bg-gradient-to-b from-[#fff3f4] via-white to-white flex flex-col items-center justify-center p-6 text-center"
        >
          <div className="max-w-md w-full space-y-10">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="relative inline-block"
            >
              <div className="absolute -inset-2 bg-gradient-to-r from-[#c80815] via-[#ff6b6b] to-[#ffc3c3] rounded-full blur-lg opacity-60 animate-pulse"></div>
              <div className="relative bg-white rounded-full p-8 shadow-xl border border-rose-100">
                <Search className="w-20 h-20 text-[#c80815]" strokeWidth={2.5} />
              </div>
            </motion.div>
            
            <div className="space-y-3">
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-4xl font-black text-gray-900 tracking-tight leading-tight"
              >
                햄구의<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c80815] to-[#ff6b6b]">숨은그림찾기</span>
              </motion.h1>
              
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-600 font-medium break-keep"
              >
                40초 안에 숨은 햄구 5마리를 모두 찾아<br/>
                경품 이벤트에 바로 응모하세요.
              </motion.p>
            </div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="pt-4 px-4"
            >
               <Button fullWidth onClick={() => setScreen('playing')} className="text-lg py-4 shadow-rose-300/50">
                 게임 시작하기
               </Button>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-xs text-gray-400 mt-8 font-medium"
            >
              모바일 환경에 최적화되어 있습니다 • 제한시간 40초 • 무제한 재도전 가능
            </motion.p>
          </div>
        </motion.div>
      )}

      {screen === 'success' && (
        <motion.div 
          key="success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="min-h-screen bg-gradient-to-b from-[#fff3f4] to-white flex flex-col items-center justify-center p-6 text-center"
        >
          <div className="max-w-md w-full space-y-8">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="w-28 h-28 bg-[#c80815]/10 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-[#c80815]/10 shadow-inner"
            >
              <span className="text-6xl animate-bounce">🎉</span>
            </motion.div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">응모 완료!</h2>
              <p className="text-gray-600 text-lg leading-relaxed break-keep">
                참여해 주셔서 감사합니다.<br/>
                당첨자는 추후 인스타그램을 통해 발표됩니다.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-rose-100 shadow-xl shadow-rose-100/50">
               <div className="flex items-center justify-center gap-2 text-[#c80815] font-bold mb-4">
                  <Gift className="w-5 h-5" />
                  <span>친구에게도 알려주세요!</span>
               </div>
               <div className="flex gap-3">
                 <Button variant="secondary" fullWidth onClick={() => {
                   if(navigator.share) {
                     navigator.share({
                       title: "햄구의 숨은그림찾기",
                       text: "너도 한번 찾아볼래? 40초 안에 숨겨진 햄구 5마리를 찾으면 경품 응모 가능!",
                       url: window.location.href
                     });
                   } else {
                     navigator.clipboard.writeText(window.location.href);
                   alert("링크가 복사되었습니다!");
                 }
                 }}>
                   <Share2 className="w-5 h-5 mr-2 inline" /> 친구에게 공유하기
                 </Button>
               </div>
            </div>

            <button 
              onClick={() => window.location.reload()}
              className="flex items-center justify-center w-full text-gray-400 hover:text-gray-600 text-sm py-4 font-medium transition-colors"
            >
              <RefreshCw className="w-4 h-4 mr-2" /> 처음으로 돌아가기
            </button>
          </div>
        </motion.div>
      )}

      {/* Game & Form Screens */}
      {screen === 'playing' || screen === 'form' ? (
        <>
          {screen === 'playing' && <GameScreen onComplete={() => setScreen('form')} />}
          {screen === 'form' && <FormModal onSuccess={() => setScreen('success')} />}
        </>
      ) : null}
    </AnimatePresence>
  );
};

export default App;
