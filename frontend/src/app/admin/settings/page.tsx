"use client";

import { useState } from 'react';
import { Save, Shield, Database, Bell } from 'lucide-react';

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [settings, setSettings] = useState({
    siteName: '我的导航',
    siteDescription: '个人网址导航系统',
    itemsPerPage: '12',
    showClickCount: true,
    allowSearch: true,
    darkModeDefault: true,
  });

  const handleSave = async () => {
    setIsSaving(true);
    // 模拟保存
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert('设置已保存');
    setIsSaving(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">系统设置</h1>
        <p className="text-gray-500 mt-1">配置网站基本信息和功能</p>
      </div>

      {/* Settings Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Site Settings */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Database className="text-blue-600" size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">网站信息</h2>
              <p className="text-sm text-gray-500">设置网站的基本信息</p>
            </div>
          </div>

          <div className="grid gap-4 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                网站名称
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                网站描述
              </label>
              <textarea
                value={settings.siteDescription}
                onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                rows={2}
              />
            </div>
          </div>
        </div>

        {/* Display Settings */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <Bell className="text-purple-600" size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">显示设置</h2>
              <p className="text-sm text-gray-500">配置前台页面的显示选项</p>
            </div>
          </div>

          <div className="grid gap-4 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                每页显示数量
              </label>
              <select
                value={settings.itemsPerPage}
                onChange={(e) => setSettings({ ...settings, itemsPerPage: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="8">8 个</option>
                <option value="12">12 个</option>
                <option value="16">16 个</option>
                <option value="24">24 个</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="showClickCount"
                checked={settings.showClickCount}
                onChange={(e) => setSettings({ ...settings, showClickCount: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="showClickCount" className="text-sm text-gray-700">
                显示点击次数
              </label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="allowSearch"
                checked={settings.allowSearch}
                onChange={(e) => setSettings({ ...settings, allowSearch: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="allowSearch" className="text-sm text-gray-700">
                启用搜索功能
              </label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="darkModeDefault"
                checked={settings.darkModeDefault}
                onChange={(e) => setSettings({ ...settings, darkModeDefault: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="darkModeDefault" className="text-sm text-gray-700">
                默认使用暗黑主题
              </label>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <Shield className="text-green-600" size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">安全设置</h2>
              <p className="text-sm text-gray-500">管理账户安全选项</p>
            </div>
          </div>

          <div className="grid gap-4 max-w-xl">
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors w-fit">
              修改登录密码
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {isSaving ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          ) : (
            <Save size={18} />
          )}
          <span>保存设置</span>
        </button>
      </div>
    </div>
  );
}
