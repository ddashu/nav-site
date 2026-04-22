"use client";

import { useState, useEffect } from 'react';
import { 
  Globe, 
  FolderOpen, 
  MousePointer, 
  TrendingUp,
  Plus,
  ExternalLink
} from 'lucide-react';
import Link from 'next/link';
import { statsApi, websiteApi } from '@/lib/api';
import { Stats, Website } from '@/types';

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalWebsites: 0,
    totalCategories: 0,
    totalClicks: 0,
    todayClicks: 0
  });
  const [recentWebsites, setRecentWebsites] = useState<Website[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [statsData, websitesData] = await Promise.all([
        statsApi.getStats(),
        websiteApi.getAll()
      ]);
      setStats(statsData);
      setRecentWebsites(websitesData.slice(0, 5));
    } catch (error) {
      console.error('Failed to fetch data:', error);
      // 使用模拟数据
      setStats({
        totalWebsites: 42,
        totalCategories: 8,
        totalClicks: 15890,
        todayClicks: 234
      });
      setRecentWebsites([
        { id: 1, name: 'GitHub', url: 'https://github.com', description: '代码托管平台', icon: '', category_id: 1, category_name: '开发工具', click_count: 1250, is_hot: true, sort_order: 1 },
        { id: 2, name: 'Figma', url: 'https://figma.com', description: '设计工具', icon: '', category_id: 2, category_name: '设计资源', click_count: 890, is_hot: true, sort_order: 1 },
        { id: 3, name: 'Notion', url: 'https://notion.so', description: '笔记工具', icon: '', category_id: 3, category_name: '实用工具', click_count: 650, is_hot: false, sort_order: 1 },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    { icon: Globe, label: '网站总数', value: stats.totalWebsites, color: 'blue' },
    { icon: FolderOpen, label: '分类总数', value: stats.totalCategories, color: 'purple' },
    { icon: MousePointer, label: '总点击量', value: stats.totalClicks.toLocaleString(), color: 'green' },
    { icon: TrendingUp, label: '今日点击', value: stats.todayClicks.toLocaleString(), color: 'orange' },
  ];

  const getColorClass = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'bg-blue-100 text-blue-600',
      purple: 'bg-purple-100 text-purple-600',
      green: 'bg-green-100 text-green-600',
      orange: 'bg-orange-100 text-orange-600',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">仪表盘</h1>
          <p className="text-gray-500 mt-1">欢迎回来，查看系统概况</p>
        </div>
        <Link
          href="/admin/websites"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={18} />
          <span>添加网站</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getColorClass(card.color)}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{card.label}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {isLoading ? '-' : card.value}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Websites */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">最近添加的网站</h2>
          <Link 
            href="/admin/websites"
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            查看全部
          </Link>
        </div>
        <div className="divide-y divide-gray-100">
          {isLoading ? (
            <div className="p-6 space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center gap-4 animate-pulse">
                  <div className="w-10 h-10 rounded-lg bg-gray-200"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : recentWebsites.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              暂无网站，请先添加
            </div>
          ) : (
            recentWebsites.map((website) => (
              <div key={website.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl">
                    {website.icon || '🌐'}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{website.name}</h3>
                    <p className="text-sm text-gray-500">{website.category_name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500">{website.click_count} 次点击</span>
                  <a
                    href={website.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
