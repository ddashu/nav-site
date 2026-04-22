"use client";

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Category } from '@/types';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Partial<Category>) => void;
  category: Category | null;
}

const iconOptions = [
  { value: 'code', label: '💻 代码' },
  { value: 'design', label: '🎨 设计' },
  { value: 'tool', label: '🔧 工具' },
  { value: 'entertainment', label: '🎮 娱乐' },
  { value: 'study', label: '📚 学习' },
  { value: 'shopping', label: '🛒 购物' },
  { value: 'social', label: '💬 社交' },
  { value: 'news', label: '📰 新闻' },
  { value: 'finance', label: '💰 金融' },
  { value: 'other', label: '📌 其他' },
];

const colorOptions = [
  { value: '#00d4ff', label: '青色' },
  { value: '#7c3aed', label: '紫色' },
  { value: '#f472b6', label: '粉色' },
  { value: '#ef4444', label: '红色' },
  { value: '#f59e0b', label: '橙色' },
  { value: '#10b981', label: '绿色' },
  { value: '#3b82f6', label: '蓝色' },
  { value: '#6366f1', label: '靛蓝' },
];

export default function CategoryModal({ 
  isOpen, 
  onClose, 
  onSave, 
  category 
}: CategoryModalProps) {
  const [formData, setFormData] = useState<Partial<Category>>({
    name: '',
    icon: 'other',
    color: '#00d4ff',
    sort_order: 0,
  });

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        icon: category.icon,
        color: category.color,
        sort_order: category.sort_order,
      });
    } else {
      setFormData({
        name: '',
        icon: 'other',
        color: '#00d4ff',
        sort_order: 0,
      });
    }
  }, [category, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            {category ? '编辑分类' : '添加分类'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              分类名称 *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="例如：开发工具"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              图标 *
            </label>
            <div className="grid grid-cols-5 gap-2">
              {iconOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, icon: option.value })}
                  className={`p-2 rounded-lg border transition-all ${
                    formData.icon === option.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  title={option.label}
                >
                  <span className="text-xl">{option.label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              主题色 *
            </label>
            <div className="grid grid-cols-4 gap-2">
              {colorOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, color: option.value })}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all ${
                    formData.color === option.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: option.value }}
                  />
                  <span className="text-sm">{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {category ? '保存' : '添加'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
