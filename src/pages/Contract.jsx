import { useState, useRef, useEffect } from "react";
import lock from '../assets/finger_lock.png';

const Contract = () => {
  const [unlocked, setUnlocked] = useState(false);
  const timerRef = useRef(null);

  // start holding
  const handleHoldStart = () => {
    timerRef.current = setTimeout(() => {
      setUnlocked(true);
    }, 1000); // 2 seconds hold
  };

  // stop holding
  const handleHoldEnd = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // cleanup on unmount
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <div className="h-screen w-full bg-gradient-to-br from-pink-100 to-pink-300 flex items-center justify-center p-6">

      {!unlocked ? (
        /* 🔒 LOCK SCREEN */
        <div className="text-center h-[80%] flex items-end">
          <div
            onMouseDown={handleHoldStart}
            onMouseUp={handleHoldEnd}
            onMouseLeave={handleHoldEnd}
            onTouchStart={handleHoldStart}
            onTouchEnd={handleHoldEnd}
            className="w-full h-40 flex flex-col items-center"
          >
            <img 
                className="w-20 select-none pointer-events-auto" 
                src={lock}
                 draggable={false}
                onContextMenu={(e) => e.preventDefault()}
            />
            <p className="mt-6 text-md font-semibold text-pink-700">
                Click & hold to unlock my heart 💖
            </p>
          </div>

        </div>
      ) : (
        /* 💖 LOVE CONTRACT PAGE */
        <div className="bg-white max-w-2xl w-full p-8 rounded-3xl shadow-[0_0_60px_rgba(236,72,153,0.4)] overflow-y-auto max-h-[90vh]">

          <h1 className="text-4xl font-bold text-center text-pink-600 mb-6">
            💌 Official Love Contract 💌
          </h1>

          <p className="mb-4 text-gray-700 leading-relaxed">
            This document confirms that from this day forward,
            you are officially my favorite human being 💕
          </p>

          <h2 className="text-2xl font-semibold text-pink-500 mt-6 mb-3">
            Terms & Conditions of Love
          </h2>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>I promise to make you smile even on your worst days.</li>
            <li>I promise to listen… even when you’re always right 😌</li>
            <li>I promise unlimited hugs and forehead kisses.</li>
            <li>I promise to support your dreams like they’re mine.</li>
            <li>I promise to love you louder every single day.</li>
          </ul>

          <p className="mt-6 text-gray-700 leading-relaxed">
            You are not just my Valentine…  
            You are my peace, my happiness, and my favorite notification 💖
          </p>

          <p className="mt-4 text-gray-700 leading-relaxed">
            If life gets hard, I’ll hold your hand.  
            If you fall, I’ll lift you.  
            If you doubt yourself, I’ll remind you who you are ✨
          </p>

          <div className="mt-8 text-center">
            <p className="text-xl font-bold text-pink-600">
              Signed With All My Heart ❤️
            </p>

            <p className="mt-2 text-gray-600">
              Forever Yours 💞
            </p>
          </div>

        </div>
      )}
    </div>
  );
};

export default Contract;
