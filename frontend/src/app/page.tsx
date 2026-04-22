"use client";

import { useState, useEffect, Suspense } from 'react';
import Header from '@/components/Header';
import CategoryFilter from '@/components/CategoryFilter';
import WebsiteGrid from '@/components/WebsiteGrid';
import BackToTop from '@/components/BackToTop';
import { Category, Website } from '@/types';
import { categoryApi, websiteApi } from '@/lib/api';
import { Heart, Sparkles } from 'lucide-react';
import dynamic from 'next/dynamic';

// 动态导入宠物组件，避免 SSR 问题
const PetGirl = dynamic(() => import('@/components/pets/PetGirl'), { ssr: false });
const PetCat = dynamic(() => import('@/components/pets/PetCat'), { ssr: false });

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [websites, setWebsites] = useState<Website[]>([]);
  const [filteredWebsites, setFilteredWebsites] = useState<Website[]>([]);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    filterWebsites();
  }, [websites, activeCategory, searchQuery]);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [categoriesData, websitesData] = await Promise.all([
        categoryApi.getAll(),
        websiteApi.getAll()
      ]);
      setCategories(categoriesData);
      setWebsites(websitesData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      // 使用模拟数据作为后备
      setCategories([
        { id: 1, name: '开发工具', icon: 'code', color: '#00d4ff', sort_order: 1 },
        { id: 2, name: '设计资源', icon: 'design', color: '#f472b6', sort_order: 2 },
        { id: 3, name: '实用工具', icon: 'tool', color: '#7c3aed', sort_order: 3 },
        { id: 4, name: '娱乐休闲', icon: 'entertainment', color: '#ef4444', sort_order: 4 },
        { id: 5, name: '学习提升', icon: 'study', color: '#10b981', sort_order: 5 },
      ]);
      setWebsites([
        { id: 1, name: 'GitHub', url: 'https://github.com', description: '全球最大的代码托管平台', icon: '', category_id: 1, category_name: '开发工具', click_count: 1250, is_hot: true, sort_order: 1 },
        { id: 2, name: 'Vercel', url: 'https://vercel.com', description: '前端部署平台', icon: '', category_id: 1, category_name: '开发工具', click_count: 890, is_hot: true, sort_order: 2 },
        { id: 3, name: 'Figma', url: 'https://figma.com', description: '协作设计工具', icon: '', category_id: 2, category_name: '设计资源', click_count: 650, is_hot: true, sort_order: 1 },
        { id: 4, name: 'Dribbble', url: 'https://dribbble.com', description: '设计灵感社区', icon: '', category_id: 2, category_name: '设计资源', click_count: 420, is_hot: false, sort_order: 2 },
        { id: 5, name: 'Notion', url: 'https://notion.so', description: '全能工作空间', icon: '', category_id: 3, category_name: '实用工具', click_count: 980, is_hot: true, sort_order: 1 },
        { id: 6, name: 'YouTube', url: 'https://youtube.com', description: '视频分享平台', icon: '', category_id: 4, category_name: '娱乐休闲', click_count: 1500, is_hot: true, sort_order: 1 },
        { id: 7, name: 'Coursera', url: 'https://coursera.org', description: '在线学习平台', icon: '', category_id: 5, category_name: '学习提升', click_count: 320, is_hot: false, sort_order: 1 },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const filterWebsites = () => {
    let result = [...websites];
    
    // 按分类筛选
    if (activeCategory !== null) {
      result = result.filter(w => w.category_id === activeCategory);
    }
    
    // 按搜索词筛选
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(w => 
        w.name.toLowerCase().includes(query) ||
        w.description.toLowerCase().includes(query) ||
        w.url.toLowerCase().includes(query)
      );
    }
    
    setFilteredWebsites(result);
  };

  const handleCategoryChange = (categoryId: number | null) => {
    setActiveCategory(categoryId);
  };

  return (
    <main className="min-h-screen pb-20">
      <Header 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery} 
      />
      
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
      
      <WebsiteGrid 
        websites={filteredWebsites} 
        isLoading={isLoading} 
      />
      
      <BackToTop />
      
      {/* 宠物角色 */}
      <Suspense fallback={null}>
        <PetGirl />
        <PetCat />
      </Suspense>
      
      {/* Footer */}
      <footer className="text-center py-12 border-t border-[var(--border-color)] mt-12">
        <div className="flex items-center justify-center gap-2 text-[var(--text-muted)] mb-4">
          <span>Made with</span> Hugo
          <span>，有任何开发需求可以联系微信 : yework2016</span> 
        </div>
        <p className="text-sm text-[var(--text-muted)]">
          © 2026 我的导航 | 个人网址收藏系统
        </p>
      </footer>
    </main>
  );
}
