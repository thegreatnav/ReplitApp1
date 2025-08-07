import { TrendingUp, Eye, Hash, Bot } from "lucide-react";
import { Card } from "@/components/ui/card";
import { mockStats } from "@/lib/mock-data";

const statsConfig = [
  {
    title: "Total Memes Tracked",
    value: mockStats.totalMemes,
    icon: TrendingUp,
    growth: "+12.5%",
    positive: true,
    bgColor: "bg-primary-100",
    iconColor: "text-primary-600"
  },
  {
    title: "Total Views",
    value: mockStats.totalViews,
    icon: Eye,
    growth: "+24.3%",
    positive: true,
    bgColor: "bg-secondary-100",
    iconColor: "text-secondary-600"
  },
  {
    title: "Trending Hashtags",
    value: mockStats.trendingHashtags,
    icon: Hash,
    growth: "-3.2%",
    positive: false,
    bgColor: "bg-accent-green/10",
    iconColor: "text-accent-green"
  },
  {
    title: "AI Insights Generated",
    value: mockStats.aiInsights,
    icon: Bot,
    growth: "+18.7%",
    positive: true,
    bgColor: "bg-accent-amber/10",
    iconColor: "text-accent-amber"
  }
];

export default function StatsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {statsConfig.map((stat, index) => (
        <Card key={index} className="p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
              <stat.icon className={`${stat.iconColor} text-xl`} size={24} />
            </div>
            <span className={`text-sm font-medium ${stat.positive ? 'text-accent-green' : 'text-red-500'}`}>
              {stat.growth}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
          <p className="text-slate-600 text-sm">{stat.title}</p>
        </Card>
      ))}
    </div>
  );
}
