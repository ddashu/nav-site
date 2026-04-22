export interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
  sort_order: number;
}

export interface Website {
  id: number;
  name: string;
  url: string;
  description: string;
  icon: string;
  category_id: number;
  category_name?: string;
  click_count: number;
  is_hot: boolean;
  sort_order: number;
}

export interface User {
  id: number;
  username: string;
}

export interface Stats {
  totalWebsites: number;
  totalCategories: number;
  totalClicks: number;
  todayClicks: number;
}
