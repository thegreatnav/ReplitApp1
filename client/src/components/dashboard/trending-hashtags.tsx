import { TrendingUp, Loader2, Instagram, Youtube, Hash } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useDashboard } from "@/contexts/DashboardContext";
import type { HashtagData } from "@shared/schema";

const additionalTags = ["#funny", "#cats", "#monday", "#work"];

export default function TrendingHashtags() {
  const { filters, setFilters } = useDashboard();
  
  // Fetch trending hashtags from Apify API
  const { data: hashtagData, isLoading, error } = useQuery<{ hashtags: HashtagData[] }>({
    queryKey: ['/api/hashtags/trending'],
    refetchInterval: 10 * 60 * 1000, // Refetch every 10 minutes
  });

  const hashtags = hashtagData?.hashtags || [];

  const handleHashtagClick = (hashtag: string) => {
    setFilters({ hashtag });
  };

  const getSizeClass = (count: number) => {
    if (count > 20000) return 'text-2xl font-bold text-primary-500';
    if (count > 10000) return 'text-xl font-semibold text-secondary-500';
    return 'text-base font-medium text-accent-amber';
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram': return Instagram;
      case 'youtube': return Youtube;
      case 'tiktok': return TrendingUp;
      default: return TrendingUp;
    }
  };
  
  if (isLoading) {
    return (
      <Card className="hover:shadow-md transition-shadow animate-fade-in">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Trending Hashtags</h3>
              <p className="text-slate-600 text-sm">Loading trending data...</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center">
            <Loader2 className="animate-spin text-slate-400" size={32} />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || hashtags.length === 0) {
    return (
      <Card className="hover:shadow-md transition-shadow animate-fade-in">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Trending Hashtags</h3>
              <p className="text-slate-600 text-sm">Unable to load hashtag data</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center">
            <p className="text-slate-500">Failed to load trending hashtags</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="hover:shadow-md transition-shadow animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Trending Hashtags</h3>
            <p className="text-slate-600 text-sm">Popular tags from social media</p>
          </div>
          <Button variant="ghost" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {hashtags.slice(0, 6).map((tag, index) => {
            const PlatformIcon = getPlatformIcon(tag.platform);
            const isSelected = filters.hashtag === tag.hashtag;
            return (
              <div 
                key={index} 
                className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all hover:bg-primary-50 ${
                  isSelected ? 'bg-primary-100 border border-primary-200' : 'hover:shadow-sm'
                }`}
                onClick={() => handleHashtagClick(tag.hashtag)}
              >
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    {isSelected && <Hash className="text-primary-600" size={14} />}
                    <span className={`${getSizeClass(tag.count)} ${isSelected ? 'text-primary-700' : ''}`}>
                      {tag.hashtag}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-slate-600">
                    <PlatformIcon className="text-accent-green" size={16} />
                    <span>{tag.growth_rate ? `+${tag.growth_rate}%` : '+0%'}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-slate-900">{tag.count.toLocaleString()}</span>
                  <Badge variant={isSelected ? "default" : "outline"} className="text-xs">
                    {tag.platform}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 p-4 bg-slate-50 rounded-lg">
          <div className="flex flex-wrap gap-2">
            {additionalTags.map((tag, index) => (
              <Badge key={index} variant="outline" className="bg-white border-slate-200">
                {tag}
              </Badge>
            ))}
            <Badge variant="outline" className="bg-white border-slate-200">
              +28 more
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
