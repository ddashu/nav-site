"use client";

import { Website } from '@/types';
import WebsiteCard from './WebsiteCard';
import { Globe, Sparkles } from 'lucide-react';

interface WebsiteGridProps {
  websites: Website[];
  isLoading: boolean;
}

export default function WebsiteGrid({ websites, isLoading }: WebsiteGridProps) {
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="glass-card p-6 animate-pulse">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-[var(--border-color)]" />
                <div className="flex-1 space-y-3">
                  <div className="h-5 bg-[var(--border-color)] rounded w-3/4" />
                  <div className="h-4 bg-[var(--border-color)] rounded w-1/2" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-[var(--border-color)] rounded" />
                <div className="h-3 bg-[var(--border-color)] rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (websites.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl glass-card mb-6">
            <Globe className="text-[var(--text-muted)]" size={40} />
          </div>
          <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-3">
            暂无网站
          </h3>
          <p className="text-[var(--text-secondary)]">
            该分类下还没有添加任何网站
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* 结果统计 */}
      <div className="flex items-center gap-2 mb-8 text-[var(--text-muted)]">
        <Sparkles size={16} className="text-[var(--accent-cyan)]" />
        <span className="text-sm font-medium">
          共找到 <span className="text-[var(--text-primary)] font-bold">{websites.length}</span> 个网站
        </span>
      </div>
      
      {/* 网站网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {websites.map((website) => (
          <WebsiteCard key={website.id} website={website} />
        ))}
      </div>
    </div>
  );
}
