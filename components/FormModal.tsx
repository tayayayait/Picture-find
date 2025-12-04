import React, { useState } from 'react';
import { UserSubmission } from '../types';
import { validatePhone, formatPhoneNumber } from '../utils/gameHelpers';
import { submitEntry } from '../services/api';
import { Button } from './Button';
import { Trophy, AlertCircle, Loader2, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface FormModalProps {
  onSuccess: () => void;
}

export const FormModal: React.FC<FormModalProps> = ({ onSuccess }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!name.trim()) {
      setError("이름을 입력해주세요.");
      return;
    }
    if (!validatePhone(phone)) {
      setError("올바른 휴대폰 번호를 입력해주세요 (010-0000-0000).");
      return;
    }
    if (!agreed) {
      setError("개인정보 수집 및 이용에 동의해야 합니다.");
      return;
    }

    setIsSubmitting(true);
    
    const submission: UserSubmission = {
      name,
      phone,
      agreedToPrivacy: agreed,
      agreedToMarketing: marketing,
      timestamp: new Date().toISOString()
    };

    const success = await submitEntry(submission);

    if (success) {
      onSuccess();
    } else {
      setError("서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-3xl w-full max-w-sm p-8 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#c80815] via-[#e43131] to-[#ff6b6b]"></div>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#c80815]/10 rounded-full mb-4 shadow-sm border border-[#c80815]/20">
            <Trophy className="w-10 h-10 text-[#c80815]" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">모두 찾았습니다! 🎉</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            축하합니다!<br/>경품 응모를 위해 정보를 입력해주세요.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">이름</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#c80815]/70 focus:border-transparent outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
              placeholder="홍길동"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">휴대폰 번호</label>
            <input
              type="tel"
              value={phone}
              onChange={handlePhoneChange}
              className={`w-full px-4 py-3.5 rounded-xl bg-gray-50 border focus:bg-white focus:ring-2 outline-none transition-all font-medium placeholder:text-gray-400 ${
                error && !validatePhone(phone) && phone.length > 0
                  ? 'border-red-300 focus:ring-red-200 bg-red-50'
                  : 'border-gray-200 focus:ring-[#c80815]/70 border-transparent'
              }`}
              placeholder="010-1234-5678"
              maxLength={13}
            />
          </div>

          <div className="pt-2">
            <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors group">
              <div className="relative flex items-center mt-0.5">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded checked:bg-[#c80815] checked:border-[#c80815] transition-all"
                />
                <Check className="absolute w-3.5 h-3.5 text-white left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 pointer-events-none" strokeWidth={3} />
              </div>
              <span className="text-xs text-gray-600 leading-snug select-none group-hover:text-gray-800">
                <span className="font-bold text-[#c80815]">[필수]</span> 개인정보 수집 및 이용에 동의합니다.
                <span className="block text-gray-400 mt-0.5 text-[10px]">수집된 정보는 이벤트 종료 후 파기됩니다.</span>
              </span>
            </label>
          </div>

          <div className="pt-0">
            <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors group">
              <div className="relative flex items-center mt-0.5">
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded checked:bg-[#c80815] checked:border-[#c80815] transition-all"
                />
                <Check className="absolute w-3.5 h-3.5 text-white left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 pointer-events-none" strokeWidth={3} />
              </div>
              <span className="text-xs text-gray-600 leading-snug select-none group-hover:text-gray-800">
                <span className="font-bold text-gray-700">[선택]</span> 마케팅 정보 수신에 동의합니다.
                <span className="block text-gray-400 mt-0.5 text-[10px]">신제품/이벤트 소식을 받아볼 수 있어요.</span>
              </span>
            </label>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm font-medium"
            >
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </motion.div>
          )}

          <Button type="submit" fullWidth disabled={isSubmitting} variant="primary" className="mt-2">
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="animate-spin w-5 h-5" /> 제출 중...
              </span>
            ) : (
              "응모하기"
            )}
          </Button>

        </form>
      </motion.div>
    </div>
  );
};
