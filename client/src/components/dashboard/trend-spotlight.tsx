import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
  TrendingUp, 
  Clock, 
  Users, 
  Share2, 
  Eye,
  Flame,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause
} from 'lucide-react';

interface SpotlightTrend {
  id: string;
  title: string;
  description: string;
  category: string;
  timeline: string;
  velocity: number;
  engagement: number;
  reach: number;
  platforms: string[];
  keyMoments: {
    time: string;
    event: string;
    impact: number;
  }[];
  prediction: string;
  imageUrl?: string;
}

const spotlightTrends: SpotlightTrend[] = [
  {
    id: 'distracted-boyfriend-2024',
    title: 'Distracted Boyfriend: Corporate Edition',
    description: 'The classic distracted boyfriend meme has evolved into a powerful commentary on workplace dynamics, with variations focusing on career choices, workplace culture, and professional relationships.',
    category: 'Workplace Humor',
    timeline: '6 days ago',
    velocity: 94,
    engagement: 156,
    reach: 2340000,
    platforms: ['LinkedIn', 'Twitter', 'Instagram', 'TikTok'],
    keyMoments: [
      { time: '6 days ago', event: 'First workplace variation posted', impact: 15 },
      { time: '4 days ago', event: 'HR professionals start sharing', impact: 45 },
      { time: '2 days ago', event: 'LinkedIn algorithm boost', impact: 85 },
      { time: '1 day ago', event: 'Corporate accounts join trend', impact: 156 }
    ],
    prediction: 'Expected to peak within 24 hours, with sustained engagement for 7-10 days'
  },
  {
    id: 'ai-confusion-cat',
    title: 'Confused Cat vs. AI Explanations',
    description: 'A new format featuring a confused-looking cat paired with overly complex AI or tech explanations, resonating with people trying to understand rapidly advancing technology.',
    category: 'Tech Commentary',
    timeline: '3 days ago',
    velocity: 127,
    engagement: 189,
    reach: 1890000,
    platforms: ['Reddit', 'Twitter', 'TikTok', 'YouTube'],
    keyMoments: [
      { time: '3 days ago', event: 'Original post on r/ProgrammerHumor', impact: 35 },
      { time: '2 days ago', event: 'Tech Twitter adoption', impact: 78 },
      { time: '1 day ago', event: 'TikTok video variations surge', impact: 145 },
      { time: '6 hours ago', event: 'Mainstream media pickup', impact: 189 }
    ],
    prediction: 'Viral trajectory suggests 300%+ growth in next 48 hours'
  },
  {
    id: 'monday-motivation-mockery',
    title: 'Monday Motivation Mockery Meta',
    description: 'Self-aware memes that mock traditional "Monday motivation" posts while paradoxically being motivational themselves, creating a new layer of workplace humor.',
    category: 'Meta Humor',
    timeline: '5 days ago',
    velocity: 73,
    engagement: 112,
    reach: 1230000,
    platforms: ['Instagram', 'Facebook', 'LinkedIn'],
    keyMoments: [
      { time: '5 days ago', event: 'First anti-motivation post', impact: 20 },
      { time: '3 days ago', event: 'Office workers share widely', impact: 55 },
      { time: '1 day ago', event: 'Brands attempt participation', impact: 85 },
      { time: '12 hours ago', event: 'Backlash to brand attempts', impact: 112 }
    ],
    prediction: 'Moderate sustained engagement expected, 4-6 day lifecycle'
  }
];

export default function TrendSpotlight() {
  const [currentTrend, setCurrentTrend] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isAutoPlay) {
      interval = setInterval(() => {
        setTimeElapsed(prev => {
          if (prev >= 8000) { // 8 seconds per trend
            setCurrentTrend(prev => (prev + 1) % spotlightTrends.length);
            return 0;
          }
          return prev + 100;
        });
      }, 100);
    }

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const trend = spotlightTrends[currentTrend];
  const progress = (timeElapsed / 8000) * 100;

  const nextTrend = () => {
    setCurrentTrend(prev => (prev + 1) % spotlightTrends.length);
    setTimeElapsed(0);
  };

  const prevTrend = () => {
    setCurrentTrend(prev => (prev - 1 + spotlightTrends.length) % spotlightTrends.length);
    setTimeElapsed(0);
  };

  const getPlatformColor = (platform: string) => {
    const colors: Record<string, string> = {
      'TikTok': 'bg-black text-white',
      'Instagram': 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
      'Twitter': 'bg-blue-500 text-white',
      'LinkedIn': 'bg-blue-700 text-white',
      'Reddit': 'bg-orange-500 text-white',
      'YouTube': 'bg-red-500 text-white',
      'Facebook': 'bg-blue-600 text-white'
    };
    return colors[platform] || 'bg-slate-500 text-white';
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-slate-900 flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg text-white">
              <Search size={16} />
            </div>
            <span>Trend Spotlight</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="text-xs">
              {currentTrend + 1} of {spotlightTrends.length}
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className="p-1 h-6 w-6"
            >
              {isAutoPlay ? <Pause size={12} /> : <Play size={12} />}
            </Button>
          </div>
        </div>
        
        {isAutoPlay && (
          <Progress value={progress} className="h-1 mt-2" />
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Trend Header */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Badge className={`text-xs ${trend.velocity > 100 ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
              {trend.category}
            </Badge>
            <div className="flex items-center space-x-1 text-xs text-slate-500">
              <Clock size={12} />
              {trend.timeline}
            </div>
          </div>

          <h3 className="font-bold text-lg text-slate-900 leading-tight">
            {trend.title}
          </h3>

          <p className="text-sm text-slate-700 leading-relaxed">
            {trend.description}
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <Flame size={12} className="text-orange-500" />
              <span className="text-xs font-medium text-slate-600">Velocity</span>
            </div>
            <div className="text-lg font-bold text-orange-600">{trend.velocity}%</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <Share2 size={12} className="text-blue-500" />
              <span className="text-xs font-medium text-slate-600">Engagement</span>
            </div>
            <div className="text-lg font-bold text-blue-600">+{trend.engagement}%</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <Users size={12} className="text-green-500" />
              <span className="text-xs font-medium text-slate-600">Reach</span>
            </div>
            <div className="text-lg font-bold text-green-600">
              {(trend.reach / 1000000).toFixed(1)}M
            </div>
          </div>
        </div>

        {/* Platform Distribution */}
        <div>
          <h4 className="text-sm font-medium text-slate-700 mb-2">Active Platforms</h4>
          <div className="flex flex-wrap gap-2">
            {trend.platforms.map(platform => (
              <Badge 
                key={platform}
                variant="outline"
                className={`text-xs px-2 py-1 ${getPlatformColor(platform)}`}
              >
                {platform}
              </Badge>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h4 className="text-sm font-medium text-slate-700 mb-3">Key Moments</h4>
          <div className="space-y-2">
            {trend.keyMoments.map((moment, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex-shrink-0 mt-1" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-900">{moment.event}</span>
                    <div className="flex items-center space-x-1">
                      <TrendingUp size={10} className="text-green-500" />
                      <span className="text-xs text-green-600 font-medium">+{moment.impact}%</span>
                    </div>
                  </div>
                  <span className="text-xs text-slate-500">{moment.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prediction */}
        <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
          <div className="flex items-start space-x-2">
            <Eye size={14} className="text-blue-600 mt-0.5" />
            <div>
              <h5 className="text-xs font-semibold text-blue-900 mb-1">AI Prediction</h5>
              <p className="text-xs text-blue-800">{trend.prediction}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={prevTrend}
            className="flex items-center space-x-1"
          >
            <ChevronLeft size={14} />
            <span>Previous</span>
          </Button>

          <div className="flex space-x-1">
            {spotlightTrends.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentTrend(index);
                  setTimeElapsed(0);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentTrend
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 w-4'
                    : 'bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={nextTrend}
            className="flex items-center space-x-1"
          >
            <span>Next</span>
            <ChevronRight size={14} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}