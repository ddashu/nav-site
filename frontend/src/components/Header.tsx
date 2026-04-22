"use client";

import { useState, useEffect } from 'react';
import { Search, Moon, Sun, LayoutDashboard, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState('');
  const [isDark, setIsDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    
    // 监听滚动
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
    document.documentElement.classList.toggle('light');
  };

  return (
    <header className={`w-full py-6 px-4 sm:px-6 lg:px-8 sticky top-0 z-50 transition-all duration-500 ${
      scrolled ? 'backdrop-blur-xl bg-opacity-80 bg-[var(--bg-primary)] shadow-2xl' : ''
    }`}>
      <div className="max-w-7xl mx-auto">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-10">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center animate-pulse-glow">
              <Sparkles className="text-white" size={20} />
            </div>
            <span className="text-sm font-medium text-[var(--text-secondary)] hidden sm:block">
              {currentTime}
            </span>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="glass-btn p-3 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
              title="切换主题"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Link
              href="/admin"
              className="glass-btn px-5 py-2.5 flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
            >
              <LayoutDashboard size={18} />
              <span className="hidden sm:inline">管理后台</span>
            </Link>
          </div>
        </div>

        {/* Title & Search */}
        <div className="text-center space-y-10">
          {/* 主标题 */}
          <div className="space-y-4 relative">
            {/* 装饰元素 */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-32 h-32 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full blur-3xl opacity-30" />
            
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black gradient-text animate-gradient tracking-tight relative">
              我的导航
            </h1>
            <p className="text-lg sm:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
              精心整理的个人网址收藏，让浏览更加高效
            </p>
          </div>

          {/* 搜索框 */}
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <Search className="text-[var(--text-muted)]" size={22} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="搜索你想要的网站..."
              className="search-input w-full py-5 pl-16 pr-6 text-lg"
            />
            {/* 搜索框发光效果 */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full blur opacity-20 -z-10" />
          </div>
        </div>
      </div>
    </header>
  );
}
