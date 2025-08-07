import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  BookOpen, 
  TrendingUp, 
  Eye,
  MessageCircle,
  Hash,
  BarChart3,
  X
} from 'lucide-react';
import { useDashboard } from '@/contexts/DashboardContext';

interface StoryStep {
  id: string;
  title: string;
  description: string;
  insight: string;
  targetComponent: string;
  filters?: Record<string, string>;
  duration: number;
  icon: React.ReactNode;
}

const stories: StoryStep[] = [
  {
    id: 'trending-overview',
    title: 'The Current Meme Landscape',
    description: 'Let\'s explore what\'s trending right now across social media platforms.',
    insight: 'Meme engagement has increased 340% this quarter, with video memes leading the surge.',
    targetComponent: 'stats',
    duration: 5000,
    icon: <TrendingUp size={16} />
  },
  {
    id: 'viral-patterns',
    title: 'Viral Growth Patterns',
    description: 'Watch how memes gain momentum and reach peak virality.',
    insight: 'Most viral memes reach 80% of their peak engagement within the first 48 hours.',
    targetComponent: 'chart',
    duration: 8000,
    icon: <BarChart3 size={16} />
  },
  {
    id: 'platform-dominance',
    title: 'Platform Performance',
    description: 'Different platforms show unique meme consumption patterns.',
    insight: 'TikTok drives initial viral spread, while Instagram sustains longer engagement cycles.',
    targetComponent: 'hashtags',
    filters: { platform: 'tiktok' },
    duration: 6000,
    icon: <Hash size={16} />
  },
  {
    id: 'template-evolution',
    title: 'Template Evolution',
    description: 'See how classic meme templates adapt and evolve over time.',
    insight: 'Drake pointing template variations have generated over 2.3M unique iterations this year.',
    targetComponent: 'carousel',
    duration: 7000,
    icon: <Eye size={16} />
  },
  {
    id: 'engagement-insights',
    title: 'Engagement Deep Dive',
    description: 'Understanding what drives meme sharing and interaction.',
    insight: 'Memes with relatable workplace humor see 240% higher engagement rates.',
    targetComponent: 'insights',
    duration: 6000,
    icon: <MessageCircle size={16} />
  },
  {
    id: 'narrative-stories',
    title: 'The Stories Behind Data',
    description: 'Every viral meme has a unique journey and context that explains its success.',
    insight: 'Understanding the narrative context helps predict which content will resonate with audiences.',
    targetComponent: 'narrative-insights',
    duration: 7000,
    icon: <BookOpen size={16} />
  },
  {
    id: 'spotlight-analysis',
    title: 'Individual Trend Deep Dives',
    description: 'Each trending meme follows predictable patterns of growth and engagement.',
    insight: 'Memes that cross platform boundaries typically achieve 3x longer engagement lifecycles.',
    targetComponent: 'trend-spotlight',
    duration: 8000,
    icon: <Eye size={16} />
  }
];

export default function StoryMode() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const { setFilters, clearFilters } = useDashboard();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying && isOpen) {
      const duration = stories[currentStep].duration;
      const updateInterval = 100;
      const progressIncrement = (updateInterval / duration) * 100;
      
      interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + progressIncrement;
          if (newProgress >= 100) {
            // Auto-advance to next step
            if (currentStep < stories.length - 1) {
              setCurrentStep(prev => prev + 1);
              return 0;
            } else {
              setIsPlaying(false);
              return 100;
            }
          }
          return newProgress;
        });
      }, updateInterval);
    }

    return () => clearInterval(interval);
  }, [isPlaying, isOpen, currentStep]);

  useEffect(() => {
    if (isOpen) {
      const story = stories[currentStep];
      if (story.filters) {
        setFilters(story.filters);
      } else {
        clearFilters();
      }
      
      // Scroll to target component
      setTimeout(() => {
        const element = document.getElementById(story.targetComponent);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 500);
    }
  }, [currentStep, isOpen, setFilters, clearFilters]);

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (currentStep < stories.length - 1) {
      setCurrentStep(prev => prev + 1);
      setProgress(0);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      setProgress(0);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsPlaying(false);
    setCurrentStep(0);
    setProgress(0);
    clearFilters();
  };

  const currentStory = stories[currentStep];

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg"
          size="lg"
        >
          <BookOpen className="mr-2" size={16} />
          Story Mode
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-white/95 backdrop-blur">
        <CardHeader className="relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white">
                {currentStory.icon}
              </div>
              <div>
                <CardTitle className="text-xl font-bold text-slate-900">
                  {currentStory.title}
                </CardTitle>
                <Badge variant="secondary" className="mt-1">
                  Step {currentStep + 1} of {stories.length}
                </Badge>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-slate-500 hover:text-slate-700"
            >
              <X size={16} />
            </Button>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Story Content */}
          <div className="space-y-4">
            <p className="text-lg text-slate-700 leading-relaxed">
              {currentStory.description}
            </p>
            
            <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border-l-4 border-purple-500">
              <div className="flex items-start space-x-2">
                <TrendingUp className="mt-1 text-purple-600" size={16} />
                <div>
                  <h4 className="font-semibold text-purple-900 mb-1">Key Insight</h4>
                  <p className="text-purple-800">{currentStory.insight}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Story Navigation */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrevious}
                disabled={currentStep === 0}
              >
                <SkipBack size={14} />
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handlePlay}
                className="px-4"
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                {isPlaying ? 'Pause' : 'Play'}
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleNext}
                disabled={currentStep === stories.length - 1}
              >
                <SkipForward size={14} />
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-slate-500">
                {Math.round((currentStep + 1) / stories.length * 100)}% Complete
              </span>
            </div>
          </div>

          {/* Step Indicators */}
          <div className="flex space-x-2 pt-2">
            {stories.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentStep(index);
                  setProgress(0);
                }}
                className={`w-8 h-2 rounded-full transition-all ${
                  index === currentStep
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600'
                    : index < currentStep
                    ? 'bg-slate-400'
                    : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}