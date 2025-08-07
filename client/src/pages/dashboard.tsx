import Header from "@/components/layout/header";
import StatsOverview from "@/components/dashboard/stats-overview";
import MemePopularityChart from "@/components/dashboard/meme-popularity-chart";
import AnimatedLineChart from "@/components/dashboard/animated-line-chart";
import MemeImageCarousel from "@/components/dashboard/meme-image-carousel";
import TrendingHashtags from "@/components/dashboard/trending-hashtags";
import AIInsights from "@/components/dashboard/ai-insights";
import FilterControls from "@/components/dashboard/filter-controls";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockPerformanceMetrics } from "@/lib/mock-data";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Meme Trends Dashboard</h2>
          <p className="text-slate-600">Track viral content and analyze meme performance in real-time</p>
        </div>

        {/* Filter Controls */}
        <FilterControls />

        {/* Stats Overview */}
        <StatsOverview />

        {/* Animated Line Chart - Full Width */}
        <div className="mb-8">
          <AnimatedLineChart />
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <MemePopularityChart />
          <MemeImageCarousel />
          <TrendingHashtags />
          <AIInsights />
        </div>

        {/* Additional Analytics Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Performance Metrics</h3>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" className="px-3 py-1 text-xs font-medium">
                  Today
                </Button>
                <Button variant="ghost" size="sm" className="px-3 py-1 text-xs font-medium">
                  Week
                </Button>
                <Button variant="ghost" size="sm" className="px-3 py-1 text-xs font-medium">
                  Month
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">{mockPerformanceMetrics.engagement}</div>
                <div className="text-sm text-slate-600 mt-1">Engagement Rate</div>
                <div className="text-xs text-accent-green mt-1">↗ +5.2% from last week</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-600">{mockPerformanceMetrics.reach}</div>
                <div className="text-sm text-slate-600 mt-1">Total Reach</div>
                <div className="text-xs text-accent-green mt-1">↗ +12.8% from last week</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-green">{mockPerformanceMetrics.viralScore}</div>
                <div className="text-sm text-slate-600 mt-1">Viral Score</div>
                <div className="text-xs text-accent-green mt-1">↗ +8.1% from last week</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
