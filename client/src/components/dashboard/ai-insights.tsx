import { Bot, Lightbulb, BarChart3, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockAIInsights } from "@/lib/mock-data";

export default function AIInsights() {
  const getConfidenceColor = (type: string) => {
    switch (type) {
      case 'high': return 'bg-accent-green/10 text-accent-green';
      case 'medium': return 'bg-accent-amber/10 text-accent-amber';
      case 'low': return 'bg-red-100 text-red-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };
  
  const getIcon = (index: number) => {
    return index === 0 ? Lightbulb : BarChart3;
  };
  
  return (
    <Card className="bg-gradient-to-br from-purple-50 to-blue-50 hover:shadow-md transition-shadow animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-primary-500 rounded-lg flex items-center justify-center">
              <Bot className="text-white" size={20} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">AI Trend Insights</h3>
              <p className="text-slate-600 text-sm">Generated 5 minutes ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse-slow"></div>
            <span className="text-xs text-accent-green font-medium">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockAIInsights.map((insight, index) => {
            const IconComponent = getIcon(index);
            return (
              <div key={insight.id} className="bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-white/50">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <IconComponent className="text-white text-xs" size={12} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-slate-900 mb-2">{insight.title}</h4>
                    <p className="text-sm text-slate-700 leading-relaxed mb-3">
                      {insight.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge className={getConfidenceColor(insight.type)}>
                          {insight.type === 'high' ? 'High' : insight.type === 'medium' ? 'Medium' : 'Low'} Confidence
                        </Badge>
                        <span className="text-xs text-slate-500">{insight.confidence}</span>
                      </div>
                      <Button variant="ghost" className="text-primary-600 hover:text-primary-700 text-xs font-medium p-0 h-auto">
                        View Details →
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 p-4 bg-white/60 backdrop-blur-sm rounded-lg border border-white/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <RefreshCw className="text-secondary-500" size={16} />
              <span className="text-sm font-medium text-slate-900">Next update in 2 minutes</span>
            </div>
            <Button className="bg-secondary-500 hover:bg-secondary-600 text-white text-sm font-medium">
              Refresh Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
