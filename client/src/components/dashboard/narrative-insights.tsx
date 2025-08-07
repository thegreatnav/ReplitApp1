import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Users, 
  Zap,
  Eye,
  MessageCircle,
  Share2,
  Target,
  ChevronRight,
  Clock,
  Award
} from 'lucide-react';
import { useDashboard } from '@/contexts/DashboardContext';

interface Insight {
  id: string;
  type: 'trend' | 'pattern' | 'anomaly' | 'prediction';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  confidence: number;
  timeframe: string;
  metrics: {
    engagement?: number;
    reach?: number;
    velocity?: number;
  };
  context?: string;
}

const narrativeInsights: Insight[] = [
  {
    id: 'viral-velocity',
    type: 'trend',
    title: 'Accelerating Viral Velocity',
    description: 'Memes are reaching viral status 65% faster than last quarter, with peak engagement occurring within 18 hours instead of 48.',
    impact: 'high',
    confidence: 94,
    timeframe: 'Last 30 days',
    metrics: {
      engagement: 87,
      velocity: 165
    },
    context: 'Algorithm updates across platforms favor rapid content distribution, especially for visual memes with strong emotional triggers.'
  },
  {
    id: 'platform-migration',
    type: 'pattern',
    title: 'Cross-Platform Migration Pattern',
    description: 'Content typically originates on TikTok, peaks on Instagram within 6 hours, then sustains longer engagement on Twitter.',
    impact: 'high',
    confidence: 89,
    timeframe: 'Ongoing pattern',
    metrics: {
      reach: 78,
      engagement: 92
    },
    context: 'This migration pattern suggests optimal posting strategies should leverage sequential platform deployment.'
  },
  {
    id: 'format-evolution',
    type: 'trend',
    title: 'Video-First Format Dominance',
    description: 'Static image memes are declining (-23%) while short-form video adaptations of classic templates surge (+156%).',
    impact: 'medium',
    confidence: 91,
    timeframe: 'Last 90 days',
    metrics: {
      engagement: 156,
      reach: 134
    }
  },
  {
    id: 'demographic-shift',
    type: 'anomaly',
    title: 'Unexpected Demographic Crossover',
    description: 'Workplace humor memes show unusual 340% engagement spike among Gen Z, traditionally dominated by millennial audiences.',
    impact: 'medium',
    confidence: 76,
    timeframe: 'Last 14 days',
    metrics: {
      engagement: 340,
      reach: 89
    },
    context: 'Remote work culture and economic uncertainty may be driving cross-generational relatability in workplace content.'
  },
  {
    id: 'weekend-effect',
    type: 'pattern',
    title: 'Weekend Engagement Anomaly',
    description: 'Saturday morning (8-10 AM) shows 45% higher meme engagement than traditional peak evening hours.',
    impact: 'low',
    confidence: 82,
    timeframe: 'Last 60 days',
    metrics: {
      engagement: 145
    }
  },
  {
    id: 'ai-prediction',
    type: 'prediction',
    title: 'Emerging Template Prediction',
    description: 'AI models predict "confused cat at computer" template will reach viral status within 72 hours based on early engagement patterns.',
    impact: 'high',
    confidence: 73,
    timeframe: 'Next 72 hours',
    metrics: {
      velocity: 89,
      engagement: 67
    },
    context: 'Pattern matches 8 of 10 previous viral template indicators, including rapid early adoption and cross-platform seeding.'
  }
];

export default function NarrativeInsights() {
  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null);
  const [visibleInsights, setVisibleInsights] = useState(3);
  const { filters } = useDashboard();

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'trend': return <TrendingUp size={16} />;
      case 'pattern': return <Target size={16} />;
      case 'anomaly': return <Zap size={16} />;
      case 'prediction': return <Eye size={16} />;
      default: return <TrendingUp size={16} />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'trend': return 'text-green-700 bg-green-100';
      case 'pattern': return 'text-blue-700 bg-blue-100';
      case 'anomaly': return 'text-purple-700 bg-purple-100';
      case 'prediction': return 'text-orange-700 bg-orange-100';
      default: return 'text-slate-700 bg-slate-100';
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-slate-900 flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white">
              <MessageCircle size={16} />
            </div>
            <span>Narrative Insights</span>
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            AI-Powered
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {narrativeInsights.slice(0, visibleInsights).map((insight) => (
          <div 
            key={insight.id}
            className={`p-4 rounded-lg border transition-all cursor-pointer hover:shadow-md ${
              selectedInsight?.id === insight.id 
                ? 'border-purple-300 bg-purple-50' 
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
            onClick={() => setSelectedInsight(selectedInsight?.id === insight.id ? null : insight)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className={`p-1.5 rounded ${getTypeColor(insight.type)}`}>
                  {getInsightIcon(insight.type)}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">{insight.title}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getImpactColor(insight.impact)}`}
                    >
                      {insight.impact} impact
                    </Badge>
                    <span className="text-xs text-slate-500 flex items-center">
                      <Award size={12} className="mr-1" />
                      {insight.confidence}% confidence
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight 
                size={16} 
                className={`text-slate-400 transition-transform ${
                  selectedInsight?.id === insight.id ? 'rotate-90' : ''
                }`} 
              />
            </div>

            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              {insight.description}
            </p>

            {/* Metrics */}
            <div className="flex items-center space-x-4 text-xs">
              <div className="flex items-center space-x-1">
                <Clock size={12} className="text-slate-400" />
                <span className="text-slate-600">{insight.timeframe}</span>
              </div>
              {insight.metrics.engagement && (
                <div className="flex items-center space-x-1">
                  <MessageCircle size={12} className="text-blue-500" />
                  <span className="text-slate-600">+{insight.metrics.engagement}%</span>
                </div>
              )}
              {insight.metrics.reach && (
                <div className="flex items-center space-x-1">
                  <Users size={12} className="text-green-500" />
                  <span className="text-slate-600">+{insight.metrics.reach}%</span>
                </div>
              )}
              {insight.metrics.velocity && (
                <div className="flex items-center space-x-1">
                  <Zap size={12} className="text-yellow-500" />
                  <span className="text-slate-600">+{insight.metrics.velocity}%</span>
                </div>
              )}
            </div>

            {/* Expanded Context */}
            {selectedInsight?.id === insight.id && insight.context && (
              <div className="mt-4 pt-3 border-t border-slate-200">
                <div className="flex items-start space-x-2">
                  <div className="p-1 bg-blue-100 rounded mt-0.5">
                    <Eye size={12} className="text-blue-600" />
                  </div>
                  <div>
                    <h5 className="font-medium text-slate-900 text-xs mb-1">Context & Analysis</h5>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {insight.context}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {visibleInsights < narrativeInsights.length && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setVisibleInsights(prev => Math.min(prev + 2, narrativeInsights.length))}
            className="w-full mt-4"
          >
            Show More Insights ({narrativeInsights.length - visibleInsights} remaining)
          </Button>
        )}

        {/* Summary Stats */}
        <div className="mt-6 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-700 font-medium">Analysis Summary</span>
            <Badge variant="secondary" className="text-xs">
              Updated 2 min ago
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-3 text-xs">
            <div>
              <span className="text-slate-600">High Impact Trends</span>
              <div className="font-semibold text-slate-900">
                {narrativeInsights.filter(i => i.impact === 'high').length}
              </div>
            </div>
            <div>
              <span className="text-slate-600">Avg Confidence</span>
              <div className="font-semibold text-slate-900">
                {Math.round(narrativeInsights.reduce((acc, i) => acc + i.confidence, 0) / narrativeInsights.length)}%
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}