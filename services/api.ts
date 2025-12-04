import { UserSubmission } from '../types';
import { PARTICIPATION_API_URL } from '../constants';

const persistLocally = (data: UserSubmission) => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const key = 'hamgu-submissions';
    const existing = JSON.parse(window.localStorage.getItem(key) || '[]') as UserSubmission[];
    existing.push(data);
    window.localStorage.setItem(key, JSON.stringify(existing));
  } catch (err) {
    console.error("Local persistence error:", err);
  }
};

export const submitEntry = async (data: UserSubmission): Promise<boolean> => {
  try {
    // Real API request
    const response = await fetch(PARTICIPATION_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    persistLocally(data); // 백업 저장
    return true;
  } catch (error) {
    console.error("Submission error:", error);

    // 오프라인/개발용 로컬 저장소 백업
    persistLocally(data);
    await new Promise(resolve => setTimeout(resolve, 500));

    return true;
  }
};
