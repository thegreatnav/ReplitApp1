import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockChartData } from "@/lib/mock-data";

export default function MemePopularityChart() {
  const [activeTab, setActiveTab] = useState("7D");
  
  // Simple bar chart visualization
  const maxValue = Math.max(...mockChartData.map(d => d.value));
  
  return (
    <Card className="hover:shadow-md transition-shadow animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Meme Popularity Trends</h3>
            <p className="text-slate-600 text-sm">Last 7 days performance</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              size="sm" 
              variant={activeTab === "7D" ? "default" : "ghost"}
              onClick={() => setActiveTab("7D")}
              className="px-3 py-1 text-xs font-medium"
            >
              7D
            </Button>
            <Button 
              size="sm" 
              variant={activeTab === "30D" ? "default" : "ghost"}
              onClick={() => setActiveTab("30D")}
              className="px-3 py-1 text-xs font-medium"
            >
              30D
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64 flex items-end justify-between space-x-2">
          {mockChartData.map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-primary-500 rounded-t-md transition-all duration-300 hover:bg-primary-600"
                style={{ 
                  height: `${(data.value / maxValue) * 200}px`,
                  minHeight: '20px'
                }}
              />
              <span className="text-xs text-slate-600 mt-2">{data.day}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
          <span>Peak: 12:30 PM</span>
          <span className="text-accent-green">↗ 24% vs yesterday</span>
        </div>
      </CardContent>
    </Card>
  );
}
