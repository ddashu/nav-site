"use client";

import { Category } from '@/types';

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: number | null;
  onCategoryChange: (categoryId: number | null) => void;
}

// 图标映射
const iconMap: Record<string, string> = {
  'code': '💻',
  'design': '🎨',
  'tool': '🔧',
  'entertainment': '🎮',
  'study': '📚',
  'shopping': '🛒',
  'social': '💬',
  'news': '📰',
  'finance': '💰',
  'other': '📌',
};

export default function CategoryFilter({ 
  categories, 
  activeCategory, 
  onCategoryChange 
}: CategoryFilterProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* 分类列表 - 平铺换行 */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => onCategoryChange(null)}
          className={`glass-btn px-6 py-3 flex items-center gap-2.5 transition-all ${
            activeCategory === null ? 'active' : ''
          }`}
        >
          <span className="text-xl">🏠</span>
          <span className="text-sm font-semibold">全部</span>
        </button>
        
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`glass-btn px-6 py-3 flex items-center gap-2.5 transition-all ${
              activeCategory === category.id ? 'active' : ''
            }`}
          >
            <span className="text-xl">{iconMap[category.icon] || '📁'}</span>
            <span className="text-sm font-semibold">{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
