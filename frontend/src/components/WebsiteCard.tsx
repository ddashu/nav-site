"use client";

import { useState } from 'react';
import { ExternalLink, TrendingUp, Sparkles } from 'lucide-react';
import { Website } from '@/types';
import { websiteApi } from '@/lib/api';

interface WebsiteCardProps {
  website: Website;
}

export default function WebsiteCard({ website }: WebsiteCardProps) {
  const [clickCount, setClickCount] = useState(website.click_count);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = async () => {
    try {
      await websiteApi.recordClick(website.id);
      setClickCount(prev => prev + 1);
    } catch (error) {
      console.error('Failed to record click:', error);
    }
    window.open(website.url, '_blank', 'noopener,noreferrer');
  };

  const getFavicon = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
    } catch {
      return '/default-icon.png';
    }
  };

  return (
    <div
      className="glass-card p-6 cursor-pointer group relative"
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 背景发光效果 */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
      />
      
      {/* 热门标签 */}
      {website.is_hot && (
        <div className="absolute top-4 right-4 flex items-center gap-1 z-10">
          <span className="hot-badge flex items-center gap-1">
            <TrendingUp size={10} />
            HOT
          </span>
        </div>
      )}

      <div className="relative z-10">
        {/* 图标和标题 */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative group/icon">
            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-0.5">
              <img
                src={website.icon || getFavicon(website.url)}
                alt={website.name}
                className="w-full h-full rounded-xl object-cover bg-white dark:bg-gray-900"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/default-icon.png';
                }}
              />
            </div>
            {/* 图标悬浮效果 */}
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover/icon:opacity-20 transition-opacity blur`} />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-[var(--text-primary)] truncate group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 transition-all">
              {website.name}
            </h3>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="category-tag">
                {website.category_name}
              </span>
            </div>
          </div>
        </div>

        {/* 描述 */}
        <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mb-5 min-h-[44px] leading-relaxed">
          {website.description || '暂无描述'}
        </p>

        {/* 底部信息 */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--border-color)]">
          <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium">
            <ExternalLink size={12} />
            {new URL(website.url).hostname}
          </span>
          
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-[var(--accent-cyan)]" />
            <span className={`text-xs font-semibold transition-all ${
              isHovered ? 'text-[var(--accent-cyan)]' : 'text-[var(--text-muted)]'
            }`}>
              {clickCount.toLocaleString()} 访问
            </span>
          </div>
        </div>
      </div>

      {/* 角落装饰 */}
      <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl pointer-events-none">
        <div className={`absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-xl transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} />
      </div>
    </div>
  );
}
