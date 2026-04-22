"use client";

import { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  ExternalLink,
  TrendingUp,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Website, Category } from '@/types';
import { websiteApi, categoryApi } from '@/lib/api';
import WebsiteModal from '@/components/admin/WebsiteModal';

export default function WebsitesPage() {
  const [websites, setWebsites] = useState<Website[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | ''>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWebsite, setEditingWebsite] = useState<Website | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [websitesData, categoriesData] = await Promise.all([
        websiteApi.getAll(),
        categoryApi.getAll()
      ]);
      setWebsites(websitesData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      // 使用模拟数据
      setCategories([
        { id: 1, name: '开发工具', icon: 'code', color: '#00d4ff', sort_order: 1 },
        { id: 2, name: '设计资源', icon: 'design', color: '#f472b6', sort_order: 2 },
        { id: 3, name: '实用工具', icon: 'tool', color: '#7c3aed', sort_order: 3 },
      ]);
      setWebsites([
        { id: 1, name: 'GitHub', url: 'https://github.com', description: '全球最大的代码托管平台', icon: '', category_id: 1, category_name: '开发工具', click_count: 1250, is_hot: true, sort_order: 1 },
        { id: 2, name: 'Vercel', url: 'https://vercel.com', description: '前端部署平台', icon: '', category_id: 1, category_name: '开发工具', click_count: 890, is_hot: true, sort_order: 2 },
        { id: 3, name: 'Figma', url: 'https://figma.com', description: '协作设计工具', icon: '', category_id: 2, category_name: '设计资源', click_count: 650, is_hot: false, sort_order: 1 },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这个网站吗？')) return;
    try {
      await websiteApi.delete(id);
      setWebsites(websites.filter(w => w.id !== id));
    } catch (error) {
      console.error('Failed to delete website:', error);
      alert('删除失败');
    }
  };

  const handleEdit = (website: Website) => {
    setEditingWebsite(website);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingWebsite(null);
    setIsModalOpen(true);
  };

  const handleSave = async (data: Partial<Website>) => {
    try {
      if (editingWebsite) {
        const updated = await websiteApi.update(editingWebsite.id, data);
        setWebsites(websites.map(w => w.id === editingWebsite.id ? { ...w, ...updated } : w));
      } else {
        const created = await websiteApi.create(data);
        setWebsites([...websites, created]);
      }
      setIsModalOpen(false);
      setEditingWebsite(null);
    } catch (error) {
      console.error('Failed to save website:', error);
      alert('保存失败');
    }
  };

  // 筛选
  const filteredWebsites = websites.filter(w => {
    const matchSearch = !searchQuery || 
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.url.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = !selectedCategory || w.category_id === selectedCategory;
    return matchSearch && matchCategory;
  });

  // 分页
  const totalPages = Math.ceil(filteredWebsites.length / itemsPerPage);
  const paginatedWebsites = filteredWebsites.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getFavicon = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
    } catch {
      return '/default-icon.png';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">网站管理</h1>
          <p className="text-gray-500 mt-1">管理所有导航网站</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={18} />
          <span>添加网站</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索网站..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value ? Number(e.target.value) : '')}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
        >
          <option value="">全部分类</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">网站</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">分类</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">点击量</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">状态</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  </td>
                </tr>
              ) : paginatedWebsites.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    没有找到相关网站
                  </td>
                </tr>
              ) : (
                paginatedWebsites.map((website) => (
                  <tr key={website.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={getFavicon(website.url)}
                          alt={website.name}
                          className="w-8 h-8 rounded"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/default-icon.png';
                          }}
                        />
                        <div>
                          <p className="font-medium text-gray-900">{website.name}</p>
                          <p className="text-sm text-gray-500 truncate max-w-xs">{website.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                        {website.category_name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-900">{website.click_count}</span>
                    </td>
                    <td className="px-6 py-4">
                      {website.is_hot ? (
                        <span className="flex items-center gap-1 text-orange-600 text-sm">
                          <TrendingUp size={14} />
                          热门
                        </span>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <a
                          href={website.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                          title="访问"
                        >
                          <ExternalLink size={16} />
                        </a>
                        <button
                          onClick={() => handleEdit(website)}
                          className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                          title="编辑"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(website.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          title="删除"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              共 {filteredWebsites.length} 条记录
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-sm text-gray-600">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      <WebsiteModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingWebsite(null);
        }}
        onSave={handleSave}
        website={editingWebsite}
        categories={categories}
      />
    </div>
  );
}
