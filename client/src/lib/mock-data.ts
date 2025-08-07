export interface MemeData {
  id: string;
  title: string;
  imageUrl: string;
  likes: string;
  category: string;
  timestamp: string;
}

export interface HashtagData {
  name: string;
  mentions: string;
  growth: string;
  size: 'large' | 'medium' | 'small';
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  confidence: string;
  type: 'high' | 'medium' | 'low';
  timestamp: string;
}

export interface StatsData {
  totalMemes: string;
  totalViews: string;
  trendingHashtags: string;
  aiInsights: string;
}

export interface ChartDataPoint {
  day: string;
  value: number;
}

// Mock data for the dashboard
export const mockStats: StatsData = {
  totalMemes: "2,847",
  totalViews: "1.2M",
  trendingHashtags: "142",
  aiInsights: "89"
};

export const mockChartData: ChartDataPoint[] = [
  { day: "Mon", value: 65 },
  { day: "Tue", value: 78 },
  { day: "Wed", value: 90 },
  { day: "Thu", value: 81 },
  { day: "Fri", value: 95 },
  { day: "Sat", value: 88 },
  { day: "Sun", value: 92 }
];

export const mockMemes: MemeData[] = [
  {
    id: "1",
    title: "Surprised Pikachu Redux",
    imageUrl: "https://images.unsplash.com/photo-1574158622682-e40e69881006?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    likes: "1.2k",
    category: "#reaction",
    timestamp: "2 hours ago"
  },
  {
    id: "2",
    title: "Monday Mood",
    imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    likes: "890",
    category: "#relatable",
    timestamp: "3 hours ago"
  },
  {
    id: "3",
    title: "Cat Logic",
    imageUrl: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    likes: "2.1k",
    category: "#funny",
    timestamp: "5 hours ago"
  }
];

export const mockHashtags: HashtagData[] = [
  {
    name: "#MemeLord",
    mentions: "24.5k",
    growth: "+125%",
    size: "large"
  },
  {
    name: "#ViralMoment",
    mentions: "18.2k",
    growth: "+89%",
    size: "medium"
  },
  {
    name: "#Relatable",
    mentions: "15.7k",
    growth: "+67%",
    size: "medium"
  },
  {
    name: "#MoodToday",
    mentions: "12.3k",
    growth: "+45%",
    size: "small"
  }
];

export const mockAIInsights: AIInsight[] = [
  {
    id: "1",
    title: "Cat Memes Surge Detection",
    description: "Our AI detected a 340% increase in cat-related memes over the past 24 hours. This surge correlates with National Cat Day trends and is expected to peak within the next 6 hours.",
    confidence: "94% accuracy",
    type: "high",
    timestamp: "5 minutes ago"
  },
  {
    id: "2",
    title: "Emerging Format: Split Screen Reactions",
    description: "New meme format gaining traction: split-screen reaction videos. 180% growth in the last 48 hours. Recommend early adoption for maximum viral potential.",
    confidence: "78% accuracy",
    type: "medium",
    timestamp: "12 minutes ago"
  }
];

export const mockPerformanceMetrics = {
  engagement: "87.5%",
  reach: "2.8M",
  viralScore: "94.2"
};
