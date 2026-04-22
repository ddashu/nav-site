'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Position {
  x: number;
  y: number;
}

const catMessages = [
  '喵~ 🐱',
  '要摸摸我吗？',
  '我饿了喵~',
  '这里好舒服喵',
  '陪我玩嘛~',
  '喵喵喵~',
  '抓老鼠去！',
  '太阳晒得好舒服~',
  '蹭蹭你~',
  '呼噜呼噜...',
];

export default function PetCat() {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isFloating, setIsFloating] = useState(true);
  const [direction, setDirection] = useState(-1); // 1 = right, -1 = left
  const [animationState, setAnimationState] = useState<'idle' | 'walk' | 'happy' | 'sleep'>('idle');
  const [tailWag, setTailWag] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<Position>({ x: 0, y: 0 });

  // 初始化位置在右侧
  useEffect(() => {
    setPosition({
      x: window.innerWidth - 140,
      y: 200
    });
  }, []);

  // 悬浮动画
  useEffect(() => {
    if (!isDragging && isFloating && animationState !== 'sleep') {
      const interval = setInterval(() => {
        setPosition(prev => ({
          ...prev,
          y: prev.y + Math.sin(Date.now() / 500) * 0.5
        }));
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isDragging, isFloating, animationState]);

  // 尾巴摆动
  useEffect(() => {
    const interval = setInterval(() => {
      setTailWag(prev => prev + 1);
    }, 200);
    return () => clearInterval(interval);
  }, []);

  // 随机行为
  useEffect(() => {
    if (isDragging) return;

    const behaviorInterval = setInterval(() => {
      const rand = Math.random();
      
      if (rand > 0.85) {
        // 走动
        setAnimationState('walk');
        const newDirection = Math.random() > 0.5 ? 1 : -1;
        setDirection(newDirection);
        
        const distance = 15 + Math.random() * 25;
        setPosition(prev => ({
          x: Math.max(20, Math.min(window.innerWidth - 120, prev.x + distance * newDirection)),
          y: Math.max(100, Math.min(window.innerHeight - 150, prev.y + (Math.random() - 0.5) * 30))
        }));
        
        setTimeout(() => setAnimationState('idle'), 1500);
      } else if (rand > 0.95) {
        // 睡觉
        setAnimationState('sleep');
        setTimeout(() => setAnimationState('idle'), 4000);
      }
    }, 4000 + Math.random() * 3000);

    return () => clearInterval(behaviorInterval);
  }, [isDragging]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setIsFloating(false);
    setAnimationState('idle');
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
  }, [position]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      const newX = e.clientX - dragStartRef.current.x;
      const newY = e.clientY - dragStartRef.current.y;
      setPosition({
        x: Math.max(0, Math.min(window.innerWidth - 100, newX)),
        y: Math.max(0, Math.min(window.innerHeight - 100, newY))
      });
      setDirection(e.movementX > 0 ? 1 : -1);
    }
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsFloating(true);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const handleClick = () => {
    if (!isDragging) {
      setAnimationState('happy');
      const randomMessage = catMessages[Math.floor(Math.random() * catMessages.length)];
      setCurrentMessage(randomMessage);
      setShowMessage(true);
      
      setTimeout(() => {
        setShowMessage(false);
        setAnimationState('idle');
      }, 3000);
    }
  };

  // 眼睛跟随
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMoveGlobal = (e: MouseEvent) => {
      if (containerRef.current && animationState !== 'sleep') {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        const distance = Math.min(2, Math.hypot(e.clientX - centerX, e.clientY - centerY) / 60);
        setEyeOffset({
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMoveGlobal);
    return () => window.removeEventListener('mousemove', handleMouseMoveGlobal);
  }, [animationState]);

  return (
    <motion.div
      ref={containerRef}
      className="fixed z-50 cursor-grab active:cursor-grabbing select-none"
      style={{
        left: position.x,
        top: position.y,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      {/* 对话气泡 */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -70, scale: 1 }}
            exit={{ opacity: 0, y: -90, scale: 0.8 }}
            className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-orange-200"
            style={{ top: -10 }}
          >
            <p className="text-sm font-medium text-gray-800">{currentMessage}</p>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-white/90 rotate-45 border-r border-b border-orange-200" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 睡觉气泡 */}
      <AnimatePresence>
        {animationState === 'sleep' && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="absolute -top-4 right-0"
          >
            <span className="text-2xl">💤</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 宠物猫 SVG */}
      <motion.div
        animate={{
          y: isFloating && animationState !== 'sleep' ? [0, -5, 0] : 0,
          rotate: animationState === 'happy' ? [0, -5, 5, -5, 5, 0] : 0,
        }}
        transition={{
          y: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 0.4 }
        }}
        style={{ transform: `scaleX(${direction})` }}
      >
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 尾巴 */}
          <motion.path
            d="M 75 65 Q 85 55 80 45"
            stroke="#FF8C42"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            animate={{
              d: [
                'M 75 65 Q 85 55 80 45',
                'M 75 65 Q 88 60 82 50',
                'M 75 65 Q 85 55 80 45'
              ]
            }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
          
          {/* 身体 */}
          <ellipse cx="45" cy="60" rx="28" ry="22" fill="#FF8C42" />
          <ellipse cx="45" cy="62" rx="20" ry="15" fill="#FFB366" />
          
          {/* 头 */}
          <circle cx="45" cy="35" r="20" fill="#FF8C42" />
          
          {/* 耳朵 */}
          <motion.path
            d="M 28 22 L 22 8 L 35 18"
            fill="#FF8C42"
            stroke="#E67329"
            strokeWidth="1"
            animate={animationState === 'happy' ? { rotate: [-5, 5, -5] } : {}}
            style={{ originX: 0.5 }}
          />
          <motion.path
            d="M 62 22 L 68 8 L 55 18"
            fill="#FF8C42"
            stroke="#E67329"
            strokeWidth="1"
            animate={animationState === 'happy' ? { rotate: [5, -5, 5] } : {}}
            style={{ originX: 0.5 }}
          />
          
          {/* 眼睛 */}
          {animationState === 'sleep' ? (
            <>
              <path d="M 36 32 Q 40 35 44 32" stroke="#333" strokeWidth="2" fill="none" />
              <path d="M 50 32 Q 54 35 58 32" stroke="#333" strokeWidth="2" fill="none" />
            </>
          ) : (
            <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
              <ellipse cx="40" cy="33" rx="4" ry="5" fill="#333" />
              <ellipse cx="54" cy="33" rx="4" ry="5" fill="#333" />
              <circle cx="41.5" cy="31.5" r="1.5" fill="white" />
              <circle cx="55.5" cy="31.5" r="1.5" fill="white" />
            </g>
          )}
          
          {/* 鼻子 */}
          <polygon points="45,40 43,44 47,44" fill="#FF6B9D" />
          
          {/* 嘴巴 */}
          <motion.path
            d="M 42 45 Q 45 48 48 45"
            stroke="#333"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            animate={{ d: animationState === 'happy' ? 'M 42 45 Q 45 50 48 45' : 'M 42 45 Q 45 48 48 45' }}
          />
          
          {/* 胡须 */}
          <line x1="25" y1="38" x2="10" y2="35" stroke="#333" strokeWidth="1" opacity="0.6" />
          <line x1="25" y1="42" x2="10" y2="42" stroke="#333" strokeWidth="1" opacity="0.6" />
          <line x1="25" y1="46" x2="10" y2="49" stroke="#333" strokeWidth="1" opacity="0.6" />
          
          <line x1="65" y1="38" x2="80" y2="35" stroke="#333" strokeWidth="1" opacity="0.6" />
          <line x1="65" y1="42" x2="80" y2="42" stroke="#333" strokeWidth="1" opacity="0.6" />
          <line x1="65" y1="46" x2="80" y2="49" stroke="#333" strokeWidth="1" opacity="0.6" />
          
          {/* 爪子 */}
          <motion.ellipse
            cx="28"
            cy="75"
            rx="6"
            ry="4"
            fill="#FFB366"
            animate={animationState === 'happy' ? { y: [0, -3, 0] } : {}}
          />
          <motion.ellipse
            cx="62"
            cy="75"
            rx="6"
            ry="4"
            fill="#FFB366"
            animate={animationState === 'happy' ? { y: [0, -3, 0] } : {}}
          />
          
          {/* 斑纹 */}
          <path d="M 40 55 L 45 52 L 50 55" stroke="#E67329" strokeWidth="2" fill="none" opacity="0.5" />
          <path d="M 42 62 L 45 59 L 48 62" stroke="#E67329" strokeWidth="2" fill="none" opacity="0.5" />
        </svg>
      </motion.div>

      {/* 拖拽提示 */}
      {isDragging && (
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/70 text-white text-xs rounded whitespace-nowrap">
          喵~
        </div>
      )}
    </motion.div>
  );
}
