import { Youtube } from "lucide-react";

export const kpiData = {
  totalEngagement: { value: 45289, change: 12.5, trend: [40, 42, 45, 43, 48, 50, 45] },
  avgSentiment: { value: 72, change: 5.2, trend: [68, 70, 69, 71, 72, 73, 72] },
  totalPosts: { value: 1234, change: -3.2, trend: [1300, 1280, 1250, 1240, 1230, 1235, 1234] },
  activeUsers: { value: 8956, change: 8.7, trend: [8200, 8400, 8500, 8700, 8800, 8900, 8956] }
};

export const trendData = Array.from({ length: 30 }, (_, i) => ({
  date: `Day ${i + 1}`,
  engagement: Math.floor(Math.random() * 2000) + 3000,
  sentiment: Math.floor(Math.random() * 30) + 60
}));

export const sentimentData = [
  { name: 'Positive', value: 65, color: '#10b981' },
  { name: 'Neutral', value: 25, color: '#6b7280' },
  { name: 'Negative', value: 10, color: '#ef4444' }
];

export const commentsData = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  date: `2025-10-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
  platform: ['Twitter', 'YouTube', 'Instagram', 'LinkedIn'][Math.floor(Math.random() * 4)],
  author: `User${i + 1}`,
  sentiment: ['Positive', 'Neutral', 'Negative'][Math.floor(Math.random() * 3)],
  preview: `This is a sample comment preview for post ${i + 1}...`,
  full: `This is the full text of comment ${i + 1}. It contains more detailed information about the user's thoughts and feelings. The sentiment analysis has categorized this as ${['positive', 'neutral', 'negative'][Math.floor(Math.random() * 3)]} based on the language used.`,
  score: (Math.random() * 100).toFixed(1)
}));

export const forecastData = Array.from({ length: 45 }, (_, i) => ({
  date: `Day ${i + 1}`,
  actual: i < 30 ? Math.floor(Math.random() * 2000) + 3000 : null,
  forecast: i >= 25 ? Math.floor(Math.random() * 2000) + 3200 : null,
  upper: i >= 25 ? Math.floor(Math.random() * 2000) + 3800 : null,
  lower: i >= 25 ? Math.floor(Math.random() * 2000) + 2600 : null
}));



export const socialMetrics = {
  followers: { value: 125340, change: 8.3, trend: [115000, 118000, 120000, 122000, 123000, 124000, 125340] },
  likes: { value: 89234, change: 15.2, trend: [75000, 78000, 82000, 85000, 87000, 88000, 89234] },
  comments: { value: 12456, change: -2.1, trend: [13000, 12800, 12700, 12600, 12500, 12480, 12456] },
  reach: { value: 456789, change: 12.8, trend: [400000, 410000, 425000, 435000, 445000, 450000, 456789] }
};

export const crossPlatformData = [
  {
    platform: 'Twitter',
    views: 145000,
    likes: 28500,
    comments: 4200,
    sentiment: 72,
    color: '#1DA1F2'
  },
  {
    platform: 'YouTube',
    views: 98000,
    likes: 31200,
    comments: 5800,
    sentiment: 68,
    color: '#4267B2'
  },
  {
    platform: 'Instagram',
    views: 187000,
    likes: 42100,
    comments: 3900,
    sentiment: 78,
    color: '#E4405F'
  },
  {
    platform: 'LinkedIn',
    views: 67000,
    likes: 15400,
    comments: 2100,
    sentiment: 75,
    color: '#0077B5'
  }
];

export const platformTrendData = Array.from({ length: 30 }, (_, i) => ({
  date: `Day ${i + 1}`,
  Twitter: Math.floor(Math.random() * 5000) + 3000,
  Youtube: Math.floor(Math.random() * 4000) + 2500,
  Instagram: Math.floor(Math.random() * 6000) + 4000,
  LinkedIn: Math.floor(Math.random() * 3000) + 2000
}));