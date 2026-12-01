import { FC, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profileData } from '../../data/portfolioData';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: FC<SplashScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 900;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const next = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(next);

      if (next >= 100) {
        clearInterval(timer);
        setTimeout(() => setExit(true), 120);
        setTimeout(() => onFinish(), 560);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F5F1E8] text-[#231F1B] select-none px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5 text-center max-w-xs w-full"
          >
            <div>
              <div className="font-condensed font-black text-4xl uppercase tracking-tight text-[#231F1B]">
                {profileData.fullName}
              </div>
              <div className="font-mono text-[11px] text-[#8B735B] mt-1">
                {profileData.title}
              </div>
            </div>

            <div className="w-full h-[2px] bg-[#231F1B]/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#8B735B] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="w-full flex items-center justify-between text-[11px] font-mono text-[#756C61] tabular-nums">
              <span>Preparing gallery</span>
              <span>{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
