import { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  Lightbulb,
  Mouse,
  Eye,
  Hand
} from 'lucide-react';

interface TourStep {
  id: string;
  target: string;
  title: string;
  description: string;
  tip: string;
  position: 'top' | 'bottom' | 'left' | 'right';
  action?: string;
}

const tourSteps: TourStep[] = [
  {
    id: 'welcome',
    target: 'dashboard-header',
    title: 'Welcome to Meme Analytics',
    description: 'This dashboard tracks viral content and analyzes meme performance across social media platforms in real-time.',
    tip: 'Use the filters and interactive elements to explore different aspects of meme trends.',
    position: 'bottom'
  },
  {
    id: 'filters',
    target: 'filter-controls',
    title: 'Filter Controls',
    description: 'Filter data by year, category, and region to focus on specific trends and patterns.',
    tip: 'Try combining different filters to discover unique insights about meme performance.',
    position: 'bottom',
    action: 'Click on any dropdown to see available options'
  },
  {
    id: 'stats',
    target: 'stats-overview',
    title: 'Key Metrics',
    description: 'Track important metrics like total views, engagement rate, viral velocity, and trending score.',
    tip: 'These metrics update in real-time as new data comes in from social media platforms.',
    position: 'bottom'
  },
  {
    id: 'chart',
    target: 'animated-chart',
    title: 'Interactive Timeline',
    description: 'Watch meme popularity change over time with animated visualizations and playback controls.',
    tip: 'Use the play/pause button to control the animation and the slider to jump to specific time periods.',
    position: 'bottom',
    action: 'Try clicking the play button to see the animation'
  },
  {
    id: 'popularity',
    target: 'popularity-chart',
    title: 'Popularity Analysis',
    description: 'Analyze how different meme categories perform and identify rising trends.',
    tip: 'Hover over data points to see detailed information about specific memes.',
    position: 'top'
  },
  {
    id: 'carousel',
    target: 'meme-carousel',
    title: 'Trending Templates',
    description: 'Browse through the most popular meme templates currently trending across platforms.',
    tip: 'Click on any template to see more details and usage statistics.',
    position: 'top',
    action: 'Use the navigation arrows to browse templates'
  },
  {
    id: 'hashtags',
    target: 'trending-hashtags',
    title: 'Hashtag Cloud',
    description: 'Explore trending hashtags with visual representation of their popularity and engagement.',
    tip: 'Click on any hashtag to filter the entire dashboard to show related content.',
    position: 'top',
    action: 'Try clicking on a hashtag to see filtering in action'
  },
  {
    id: 'insights',
    target: 'ai-insights',
    title: 'AI-Powered Insights',
    description: 'Get intelligent analysis and predictions about meme trends powered by machine learning.',
    tip: 'These insights are updated regularly and can help predict which memes might go viral next.',
    position: 'top'
  },
  {
    id: 'narrative',
    target: 'narrative-insights',
    title: 'Narrative Insights',
    description: 'Discover detailed stories behind the data with contextual analysis and trend explanations.',
    tip: 'Click on any insight to expand and see detailed context about why trends are happening.',
    position: 'top',
    action: 'Try clicking on an insight card to see detailed analysis'
  },
  {
    id: 'spotlight',
    target: 'trend-spotlight',
    title: 'Trend Spotlight',
    description: 'Deep dive into individual trending memes with timeline analysis and predictions.',
    tip: 'Use the autoplay feature to automatically cycle through trending spotlights.',
    position: 'top',
    action: 'Click the play button to enable autoplay mode'
  }
];

export default function GuidedTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [highlightedElement, setHighlightedElement] = useState<HTMLElement | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && currentStep < tourSteps.length) {
      const step = tourSteps[currentStep];
      const element = document.getElementById(step.target);
      
      if (element) {
        setHighlightedElement(element);
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Add highlight class
        element.classList.add('tour-highlight');
        
        // Remove highlight after tour ends
        return () => {
          element.classList.remove('tour-highlight');
        };
      }
    }
  }, [isOpen, currentStep]);

  useEffect(() => {
    // Add CSS for tour highlighting
    const style = document.createElement('style');
    style.textContent = `
      .tour-highlight {
        position: relative;
        z-index: 40;
        box-shadow: 0 0 0 4px rgba(147, 51, 234, 0.5), 0 0 20px rgba(147, 51, 234, 0.3) !important;
        border-radius: 8px;
        transition: all 0.3s ease;
      }
      
      .tour-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 30;
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleClose();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setCurrentStep(0);
    if (highlightedElement) {
      highlightedElement.classList.remove('tour-highlight');
      setHighlightedElement(null);
    }
  };

  const getTooltipPosition = () => {
    if (!highlightedElement) return {};
    
    const rect = highlightedElement.getBoundingClientRect();
    const step = tourSteps[currentStep];
    
    const offset = 20;
    
    switch (step.position) {
      case 'top':
        return {
          bottom: window.innerHeight - rect.top + offset,
          left: rect.left + rect.width / 2,
          transform: 'translateX(-50%)'
        };
      case 'bottom':
        return {
          top: rect.bottom + offset,
          left: rect.left + rect.width / 2,
          transform: 'translateX(-50%)'
        };
      case 'left':
        return {
          top: rect.top + rect.height / 2,
          right: window.innerWidth - rect.left + offset,
          transform: 'translateY(-50%)'
        };
      case 'right':
        return {
          top: rect.top + rect.height / 2,
          left: rect.right + offset,
          transform: 'translateY(-50%)'
        };
      default:
        return {
          top: rect.bottom + offset,
          left: rect.left + rect.width / 2,
          transform: 'translateX(-50%)'
        };
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 left-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          variant="outline"
          className="bg-white/95 backdrop-blur shadow-lg border-purple-200 hover:border-purple-400"
          size="lg"
        >
          <MapPin className="mr-2" size={16} />
          Take Tour
        </Button>
      </div>
    );
  }

  const currentTourStep = tourSteps[currentStep];

  return (
    <>
      {/* Overlay */}
      <div ref={overlayRef} className="tour-overlay" />
      
      {/* Tooltip */}
      <div
        className="fixed z-50 max-w-sm"
        style={getTooltipPosition()}
      >
        <Card className="bg-white/95 backdrop-blur shadow-xl border-purple-200">
          <CardContent className="p-6 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white">
                  <Eye size={14} />
                </div>
                <Badge variant="secondary">
                  {currentStep + 1} of {tourSteps.length}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClose}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={14} />
              </Button>
            </div>

            {/* Content */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-lg">
                {currentTourStep.title}
              </h3>
              
              <p className="text-slate-700 text-sm leading-relaxed">
                {currentTourStep.description}
              </p>

              {currentTourStep.tip && (
                <div className="flex items-start space-x-2 p-3 bg-purple-50 rounded-lg border-l-3 border-purple-500">
                  <Lightbulb className="text-purple-600 mt-0.5" size={14} />
                  <p className="text-purple-800 text-sm font-medium">
                    {currentTourStep.tip}
                  </p>
                </div>
              )}

              {currentTourStep.action && (
                <div className="flex items-start space-x-2 p-3 bg-blue-50 rounded-lg border-l-3 border-blue-500">
                  <Hand className="text-blue-600 mt-0.5" size={14} />
                  <p className="text-blue-800 text-sm font-medium">
                    {currentTourStep.action}
                  </p>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-2 border-t">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="flex items-center space-x-1"
              >
                <ArrowLeft size={14} />
                <span>Previous</span>
              </Button>

              <div className="flex space-x-1">
                {tourSteps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentStep
                        ? 'bg-purple-600'
                        : index < currentStep
                        ? 'bg-purple-400'
                        : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>

              <Button
                size="sm"
                onClick={handleNext}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 flex items-center space-x-1"
              >
                <span>{currentStep === tourSteps.length - 1 ? 'Finish' : 'Next'}</span>
                <ArrowRight size={14} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}