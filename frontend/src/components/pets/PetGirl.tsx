'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Position {
  x: number;
  y: number;
}

const messages = [
  '今天也要加油哦！💕',
  '想我了吗？😊',
  '要休息一下吗？☕',
  '你的收藏真棒！✨',
  '记得多喝水哦~ 💧',
  '工作顺利吗？🌟',
  '加油！你可以的！💪',
  '最喜欢你了！❤️',
  '今天天气真好呢~ 🌈',
  '需要我帮忙吗？🙋‍♀️',
];

export default function PetGirl() {
  const [position, setPosition] = useState<Position>({ x: 40, y: 200 });
  const [isDragging, setIsDragging] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isFloating, setIsFloating] = useState(true);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left
  const [animationState, setAnimationState] = useState<'idle' | 'walk' | 'happy'>('idle');
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<Position>({ x: 0, y: 0 });
  const floatAnimationRef = useRef<number>();

  // 悬浮动画
  useEffect(() => {
    if (!isDragging && isFloating) {
      let startTime = Date.now();
      const animate = () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const y = Math.sin(elapsed * 2) * 10;
        setPosition(prev => ({ ...prev, y: prev.y + y * 0.1 }));
        floatAnimationRef.current = requestAnimationFrame(animate);
      };
      floatAnimationRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (floatAnimationRef.current) {
        cancelAnimationFrame(floatAnimationRef.current);
      }
    };
  }, [isDragging, isFloating]);

  // 随机走动
  useEffect(() => {
    if (isDragging) return;
    
    const walkInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setAnimationState('walk');
        const newDirection = Math.random() > 0.5 ? 1 : -1;
        setDirection(newDirection);
        
        const distance = 20 + Math.random() * 30;
        setPosition(prev => ({
          x: Math.max(20, Math.min(window.innerWidth - 200, prev.x + distance * newDirection)),
          y: Math.max(100, Math.min(window.innerHeight - 200, prev.y + (Math.random() - 0.5) * 40))
        }));
        
        setTimeout(() => setAnimationState('idle'), 1000);
      }
    }, 3000 + Math.random() * 4000);

    return () => clearInterval(walkInterval);
  }, [isDragging]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setIsFloating(false);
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
        x: Math.max(0, Math.min(window.innerWidth - 120, newX)),
        y: Math.max(0, Math.min(window.innerHeight - 150, newY))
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
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      setCurrentMessage(randomMessage);
      setShowMessage(true);
      
      setTimeout(() => {
        setShowMessage(false);
        setAnimationState('idle');
      }, 3000);
    }
  };

  // 眼睛跟随鼠标
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMoveGlobal = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        const distance = Math.min(3, Math.hypot(e.clientX - centerX, e.clientY - centerY) / 50);
        setEyeOffset({
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMoveGlobal);
    return () => window.removeEventListener('mousemove', handleMouseMoveGlobal);
  }, []);

  return (
    <motion.div
      ref={containerRef}
      className="fixed z-50 cursor-grab active:cursor-grabbing select-none"
      style={{
        left: position.x,
        top: position.y,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        x: animationState === 'walk' ? (direction * 5) : 0,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      {/* 对话气泡 */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -80, scale: 1 }}
            exit={{ opacity: 0, y: -100, scale: 0.8 }}
            className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-pink-200"
            style={{ top: -20 }}
          >
            <p className="text-sm font-medium text-gray-800">{currentMessage}</p>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-white/90 rotate-45 border-r border-b border-pink-200" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 宠物女朋友 SVG */}
      <motion.div
        animate={{
          y: isFloating ? [0, -8, 0] : 0,
          rotate: animationState === 'happy' ? [0, -10, 10, -10, 10, 0] : 0,
        }}
        transition={{
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 0.5 }
        }}
        style={{ transform: `scaleX(${direction})` }}
      >
        <svg width="100" height="120" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 头发 */}
          <ellipse cx="50" cy="35" rx="35" ry="30" fill="#FFB6C1" />
          <ellipse cx="25" cy="45" rx="15" ry="20" fill="#FFB6C1" />
          <ellipse cx="75" cy="45" rx="15" ry="20" fill="#FFB6C1" />
          
          {/* 脸 */}
          <circle cx="50" cy="45" r="22" fill="#FFE4D6" />
          
          {/* 眼睛 - 跟随鼠标 */}
          <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
            <ellipse cx="42" cy="42" rx="5" ry="6" fill="#333" />
            <ellipse cx="58" cy="42" rx="5" ry="6" fill="#333" />
            <circle cx="44" cy="40" r="2" fill="white" />
            <circle cx="60" cy="40" r="2" fill="white" />
          </g>
          
          {/* 腮红 */}
          <circle cx="35" cy="50" r="4" fill="#FFB6C1" opacity="0.6" />
          <circle cx="65" cy="50" r="4" fill="#FFB6C1" opacity="0.6" />
          
          {/* 嘴巴 */}
          <motion.path
            d="M 45 52 Q 50 56 55 52"
            stroke="#FF6B9D"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            animate={{ d: animationState === 'happy' ? 'M 45 52 Q 50 58 55 52' : 'M 45 52 Q 50 56 55 52' }}
          />
          
          {/* 身体 */}
          <ellipse cx="50" cy="85" rx="25" ry="30" fill="#E8F4FD" />
          
          {/* 衣服装饰 */}
          <path d="M 35 70 Q 50 80 65 70" stroke="#87CEEB" strokeWidth="3" fill="none" />
          <circle cx="50" cy="78" r="5" fill="#FF6B9D" />
          
          {/* 手臂 */}
          <motion.ellipse
            cx="25" cy="80"
            rx="8" ry="15"
            fill="#FFE4D6"
            animate={{ rotate: animationState === 'happy' ? [0, -20, 0] : 0 }}
            style={{ originX: 0.5, originY: 0.5 }}
          />
          <motion.ellipse
            cx="75" cy="80"
            rx="8" ry="15"
            fill="#FFE4D6"
            animate={{ rotate: animationState === 'happy' ? [0, 20, 0] : 0 }}
            style={{ originX: 0.5, originY: 0.5 }}
          />
          
          {/* 腿 */}
          <ellipse cx="40" cy="115" rx="8" ry="12" fill="#FFE4D6" />
          <ellipse cx="60" cy="115" rx="8" ry="12" fill="#FFE4D6" />
          
          {/* 蝴蝶结 */}
          <path d="M 50 20 L 45 15 L 45 25 Z" fill="#FF6B9D" />
          <path d="M 50 20 L 55 15 L 55 25 Z" fill="#FF6B9D" />
          <circle cx="50" cy="20" r="3" fill="#FF1493" />
        </svg>
      </motion.div>

      {/* 拖拽提示 */}
      {isDragging && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/70 text-white text-xs rounded whitespace-nowrap">
          放开我~
        </div>
      )}
    </motion.div>
  );
}
