import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

const ValentineProject = () => {
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState("Initializing Love Protocol...");
  const [isAccepted, setIsAccepted] = useState(false);
  // State for Yes button evasion
  // State for Yes button evasion
  const [yesBtnStyle, setYesBtnStyle] = useState({});
  const [yesHoverCount, setYesHoverCount] = useState(0);
  
  const [noBtnStyle, setNoBtnStyle] = useState({});
  const [messageIndex, setMessageIndex] = useState(0);

  const cardRef = useRef(null);
  const noBtnRef = useRef(null);
  const yesBtnRef = useRef(null);

  const messages = [
    "Are you sure? 🥺",
    "Think again! 🌸",
    "But we'd be so cute together! ✨",
    "Nice try! 😉",
    "Give up and say Yes! ❤️",
    "Please? 🎀",
    "I'm not asking, I'm begging! 😭",
    "Don't break my heart! 💔",
    "Okay, I'll buy you food! 🍔"
  ];

  useEffect(() => {
    const loadingPhrases = [
      "Searching for the perfect person...",
      "Analyzing compatibility...",
      "Success: 100% Match Found! ✨"
    ];
    let step = 0;

    const interval = setInterval(() => {
      if (step < loadingPhrases.length) {
        setLoadingText(loadingPhrases[step]);
        step++;
      } else {
        clearInterval(interval);
        setTimeout(() => setLoading(false), 500);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const handleYesInteraction = (e) => {
    if (yesHoverCount >= 3) return; // Stop moving after 3 times

    // Prevent default if touch
    if (e.type === 'touchstart') e.preventDefault();
    
    setYesHoverCount(prev => prev + 1);

    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const padding = 20;

    // Get button position and dimensions
    const btnRect = yesBtnRef.current.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // Get mouse/touch position
    let clientX, clientY;
    if (e.type === 'touchstart') {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    // Calculate vector from cursor to button center
    const deltaX = btnCenterX - clientX;
    const deltaY = btnCenterY - clientY;
    
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY) || 1;
    const moveDistance = 150; 
    const moveX = (deltaX / distance) * moveDistance;
    const moveY = (deltaY / distance) * moveDistance;

    let newLeft = btnRect.left + moveX;
    let newTop = btnRect.top + moveY;

    // Boundary constraints
    const maxLeft = viewportWidth - btnRect.width - padding;
    const maxTop = viewportHeight - btnRect.height - padding;

    if (newLeft < padding) newLeft = padding;
    if (newLeft > maxLeft) newLeft = maxLeft;
    if (newTop < padding) newTop = padding;
    if (newTop > maxTop) newTop = maxTop;

    // Robust relative positioning
    const offsetParent = yesBtnRef.current.offsetParent;
    const parentRect = offsetParent ? offsetParent.getBoundingClientRect() : { left: 0, top: 0 };
    const relativeLeft = newLeft - parentRect.left;
    const relativeTop = newTop - parentRect.top;

    setYesBtnStyle({
      position: 'absolute',
      left: `${relativeLeft}px`,
      top: `${relativeTop}px`,
      transition: 'left 0.5s ease-out, top 0.5s ease-out',
      zIndex: 9999
    });
  };

  const handleNoInteraction = (e) => {
    // Prevent default if touch
    if (e.type === 'touchstart') e.preventDefault();
    
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const padding = 20;

    // Get button position and dimensions
    const btnRect = noBtnRef.current.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // Get mouse/touch position
    let clientX, clientY;
    if (e.type === 'touchstart') {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    // Calculate vector from cursor to button center
    const deltaX = btnCenterX - clientX;
    const deltaY = btnCenterY - clientY;
    
    // Avoid division by zero
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY) || 1;
    
    // Normalized direction * speed factor (move away fast enough to be annoying but visible)
    // The user asked for "slowly", so we rely on CSS transition for the speed visual,
    // but the destination needs to be far enough to escape.
    const moveDistance = 150; 
    const moveX = (deltaX / distance) * moveDistance;
    const moveY = (deltaY / distance) * moveDistance;

    // Calculate new position relative to current client rect (viewport relative)
    let newLeft = btnRect.left + moveX;
    let newTop = btnRect.top + moveY;

    // Strict Boundary constraints (in Viewport coordinates)
    // padding already defined above
    const maxLeft = viewportWidth - btnRect.width - padding;
    const maxTop = viewportHeight - btnRect.height - padding;

    // Clamp values (still in Viewport coordinates)
    if (newLeft < padding) newLeft = padding;
    if (newLeft > maxLeft) newLeft = maxLeft;
    if (newTop < padding) newTop = padding;
    if (newTop > maxTop) newTop = maxTop;

    // Correct for the containing block created by the card (glass effect/backdrop-filter)
    // The button's position: absolute becomes relative to the nearest positioned ancestor.
    // We should compute the offset relative to that ancestor to be robust.
    const offsetParent = noBtnRef.current.offsetParent;
    const parentRect = offsetParent ? offsetParent.getBoundingClientRect() : { left: 0, top: 0 };
    const relativeLeft = newLeft - parentRect.left;
    const relativeTop = newTop - parentRect.top;

    setNoBtnStyle({
      position: 'absolute',
      left: `${relativeLeft}px`,
      top: `${relativeTop}px`,
      transition: 'left 0.5s ease-out, top 0.5s ease-out',
      zIndex: 9999
    });

    // Advance message index cyclically
    setMessageIndex((prev) => (prev + 1) % messages.length);
  };
  
  const handleAccept = () => {
    if (yesHoverCount < 3) return; // Enforce evasion

    setIsAccepted(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1744', '#ffffff']
    });
    
    // Continuous confetti for a few seconds
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff69b4', '#ff1744']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff69b4', '#ff1744']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center z-50 bg-pink-50/90 backdrop-blur-sm">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          key={loadingText}
          className="text-2xl font-bold text-pink-600 mb-8 font-serif"
        >
          {loadingText}
        </motion.h2>
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="text-6xl"
        >
          ❤️
        </motion.div>
      </div>
    );
  }

  if (isAccepted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass p-8 md:p-12 rounded-3xl text-center max-w-md w-full mx-4 z-10 flex flex-col items-center"
      >
        <div className="text-[100px] mb-6 drop-shadow-xl animate-bounce">
          💑
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4 drop-shadow-sm">Yay! 🥰</h1>
        <p className="text-xl text-pink-500 font-medium font-serif">Best decision ever!</p>
        <p className="text-md text-pink-400 mt-2">I knew you'd say yes! ❤️ box of chocolates pending...</p>
      </motion.div>
    );
  }

  console.log("Render: loading=", loading, "isAccepted=", isAccepted);

  return (
    <div 
      ref={cardRef}
      className="glass p-8 md:p-12 rounded-[2rem] max-w-md w-full text-center relative z-10 flex flex-col items-center mx-4"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="mb-6 relative"
      >
        <div className="text-[120px] drop-shadow-2xl filter hover:scale-110 transition-transform duration-300">
          🧸
        </div>
      </motion.div>
      
      <motion.h1 
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-500 via-red-500 to-pink-500 text-transparent bg-clip-text mb-8 drop-shadow-sm pb-2"
      >
        Will you be my Valentine? ❤️
      </motion.h1>
      
      <div className="h-8 mb-8 flex items-center justify-center w-full">
        <AnimatePresence mode='wait'>
          <motion.p 
            key={messageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-pink-500 text-lg font-medium italic"
          >
            {messageIndex === 0 ? "✨" : messages[messageIndex % messages.length]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center gap-6 w-full relative h-auto md:h-16 mt-4">
        {/* The Yes Button Container */}
         <div className="relative h-14 w-32 flex items-center justify-center">
            <motion.button 
              ref={yesBtnRef}
              onClick={handleAccept}
              onMouseEnter={handleYesInteraction}
              onTouchStart={handleYesInteraction}
              style={yesBtnStyle}
              animate={{ scale: yesHoverCount >= 3 ? 1.2 : 1 }}
              whileTap={{ scale: 0.9 }}
              className={`font-bold py-3 px-10 rounded-full shadow-lg transform transition-all duration-300 z-20 whitespace-nowrap ${yesHoverCount >= 3 ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white hover:shadow-pink-300/50' : 'bg-pink-300 text-white cursor-not-allowed'}`}
            >
              {"Yes!"}
            </motion.button>
         </div>
        
        {/* The No Button Container */}
        <div className="relative h-14 w-28 flex items-center justify-center">
           <button 
            ref={noBtnRef}
            onMouseEnter={handleNoInteraction}
            onTouchStart={handleNoInteraction}
            onClick={handleNoInteraction}
            style={noBtnStyle}
            className="bg-gray-300/80 hover:bg-gray-400 text-gray-700 font-bold py-3 px-10 rounded-full shadow-inner transform transition-all duration-300 text-nowrap"
          >
            {messageIndex === 0 ? "No" : ["No", "Nope", "Can't", "Impossible"][Math.floor(Math.random() * 4)]}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ValentineProject;