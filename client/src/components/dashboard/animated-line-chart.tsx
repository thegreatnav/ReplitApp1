import { useState, useEffect, useRef } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from 'chart.js';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useDashboard } from '@/contexts/DashboardContext';
import type { TimeSeriesData } from '@shared/schema';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Generate mock time series data for different memes
const generateTimeSeriesData = (): Record<string, TimeSeriesData[]> => {
  const memes = ['Drake Meme', 'Distracted Boyfriend', 'Woman Yelling at Cat', 'Two Buttons', 'Change My Mind'];
  const data: Record<string, TimeSeriesData[]> = {};
  
  memes.forEach(meme => {
    data[meme] = [];
    let baseValue = Math.random() * 50 + 20;
    
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - (29 - i));
      
      // Add some realistic volatility
      baseValue += (Math.random() - 0.5) * 10;
      baseValue = Math.max(0, Math.min(100, baseValue));
      
      data[meme].push({
        timestamp: date.toISOString(),
        value: Math.round(baseValue),
        label: date.toLocaleDateString(),
        category: meme,
      });
    }
  });
  
  return data;
};

export default function AnimatedLineChart() {
  const { filters } = useDashboard();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [speed, setSpeed] = useState(1);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const timeSeriesData = generateTimeSeriesData();
  const maxFrames = 30;
  
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentFrame(prev => {
          if (prev >= maxFrames - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / speed);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, speed]);

  const handlePlay = () => setIsPlaying(!isPlaying);
  const handleReset = () => {
    setCurrentFrame(0);
    setIsPlaying(false);
  };
  
  const handleSpeedChange = () => {
    setSpeed(prev => prev === 1 ? 2 : prev === 2 ? 4 : 1);
  };

  // Prepare chart data up to current frame
  const chartData = {
    labels: timeSeriesData['Drake Meme']?.slice(0, currentFrame + 1).map(d => d.label) || [],
    datasets: Object.entries(timeSeriesData).map(([meme, data], index) => ({
      label: meme,
      data: data.slice(0, currentFrame + 1).map(d => d.value),
      borderColor: [
        'rgb(59, 130, 246)', // blue
        'rgb(139, 92, 246)', // purple
        'rgb(236, 72, 153)', // pink
        'rgb(34, 197, 94)', // green
        'rgb(251, 146, 60)', // orange
      ][index % 5],
      backgroundColor: [
        'rgba(59, 130, 246, 0.1)',
        'rgba(139, 92, 246, 0.1)',
        'rgba(236, 72, 153, 0.1)',
        'rgba(34, 197, 94, 0.1)',
        'rgba(251, 146, 60, 0.1)',
      ][index % 5],
      borderWidth: 3,
      pointRadius: 4,
      pointHoverRadius: 6,
      tension: 0.4,
      fill: false,
    })),
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Time',
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Popularity Score',
        },
        min: 0,
        max: 100,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
    animation: {
      duration: 0, // Disable animations for smooth frame-by-frame control
    },
  };

  return (
    <Card className="hover:shadow-md transition-shadow animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Meme Popularity Timeline</h3>
            <p className="text-slate-600 text-sm">
              {filters.hashtag ? `Filtered by ${filters.hashtag}` : 'Interactive animated chart'}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="p-2"
            >
              <RotateCcw size={16} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSpeedChange}
              className="p-2"
            >
              <FastForward size={16} />
              <span className="ml-1 text-xs">{speed}x</span>
            </Button>
            <Button
              variant={isPlaying ? "default" : "outline"}
              size="sm"
              onClick={handlePlay}
              className="p-2"
              disabled={currentFrame >= maxFrames - 1}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80 mb-4">
          <Line data={chartData} options={options} />
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-600 w-16">Progress:</span>
            <Slider
              value={[currentFrame]}
              onValueChange={([value]) => setCurrentFrame(value)}
              max={maxFrames - 1}
              step={1}
              className="flex-1"
            />
            <span className="text-sm text-slate-600 w-16">
              {currentFrame + 1}/{maxFrames}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>30 days ago</span>
            <span className="font-medium">
              Current: Day {currentFrame + 1}
            </span>
            <span>Today</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}