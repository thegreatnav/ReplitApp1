import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockHashtags } from "@/lib/mock-data";

const additionalTags = ["#funny", "#cats", "#monday", "#work"];

export default function TrendingHashtags() {
  const getSizeClass = (size: string) => {
    switch (size) {
      case 'large': return 'text-2xl font-bold text-primary-500';
      case 'medium': return 'text-xl font-semibold text-secondary-500';
      case 'small': return 'text-base font-medium text-accent-amber';
      default: return 'text-base font-medium text-slate-600';
    }
  };
  
  return (
    <Card className="hover:shadow-md transition-shadow animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Trending Hashtags</h3>
            <p className="text-slate-600 text-sm">Popular tags this week</p>
          </div>
          <Button variant="ghost" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockHashtags.map((tag, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className={getSizeClass(tag.size)}>{tag.name}</span>
                <div className="flex items-center space-x-1 text-sm text-slate-600">
                  <TrendingUp className="text-accent-green" size={16} />
                  <span>{tag.growth}</span>
                </div>
              </div>
              <span className="text-sm font-medium text-slate-900">{tag.mentions}</span>
            </div>
          ))}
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
