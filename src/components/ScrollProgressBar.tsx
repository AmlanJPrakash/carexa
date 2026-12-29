import { useEffect, useState } from 'react';

export function ScrollProgressBar({
  dark: darkProp = false,
  autoSwitchOnScroll = false,
}: {
  dark?: boolean;
  autoSwitchOnScroll?: boolean;
}) {
  const [progress, setProgress] = useState(0);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setPastHero(window.scrollY > window.innerHeight * 0.85);
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(Math.max(window.scrollY / total, 0), 1));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const dark = autoSwitchOnScroll ? !pastHero : darkProp;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]"
    >
      <div
        className={`h-full origin-left transition-all duration-150 ${
          dark ? 'bg-[#68b2fc]' : 'bg-[#005eb8]'
        }`}
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
