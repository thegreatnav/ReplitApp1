import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Heart, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import type { MemeTemplate } from "@shared/schema";

export default function MemeImageCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Fetch meme templates from Imgflip API
  const { data: memeData, isLoading, error } = useQuery<{ templates: MemeTemplate[] }>({
    queryKey: ['/api/memes/templates'],
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });
  
  const memes = memeData?.templates || [];
  
  const nextSlide = () => {
    if (memes.length > 0) {
      setCurrentSlide((prev) => (prev + 1) % memes.length);
    }
  };
  
  const prevSlide = () => {
    if (memes.length > 0) {
      setCurrentSlide((prev) => prev === 0 ? memes.length - 1 : prev - 1);
    }
  };
  
  useEffect(() => {
    if (memes.length > 0) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [memes.length]);
  
  // Reset slide when data changes
  useEffect(() => {
    setCurrentSlide(0);
  }, [memes.length]);
  
  if (isLoading) {
    return (
      <Card className="hover:shadow-md transition-shadow animate-fade-in">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Trending Memes</h3>
              <p className="text-slate-600 text-sm">Loading popular templates...</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-48 flex items-center justify-center bg-slate-100 rounded-lg">
            <Loader2 className="animate-spin text-slate-400" size={32} />
          </div>
        </CardContent>
      </Card>
    );
  }
  
  if (error || memes.length === 0) {
    return (
      <Card className="hover:shadow-md transition-shadow animate-fade-in">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Trending Memes</h3>
              <p className="text-slate-600 text-sm">Unable to load templates</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-48 flex items-center justify-center bg-slate-100 rounded-lg">
            <p className="text-slate-500">Failed to load meme templates</p>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  const currentMeme = memes[currentSlide];
  
  return (
    <Card className="hover:shadow-md transition-shadow animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Trending Memes</h3>
            <p className="text-slate-600 text-sm">Most viral content today</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={prevSlide} className="p-2">
              <ChevronLeft size={16} />
            </Button>
            <Button variant="ghost" size="sm" onClick={nextSlide} className="p-2">
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative overflow-hidden rounded-lg">
          <img 
            src={currentMeme.url}
            alt={currentMeme.name}
            className="w-full h-48 object-cover rounded-lg transition-transform duration-300"
            loading="lazy"
          />
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-900">{currentMeme.name}</span>
              <div className="flex items-center space-x-1 text-sm text-slate-600">
                <Heart className="text-red-500" size={16} />
                <span>{Math.floor(Math.random() * 5000) + 500}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-primary-100 text-primary-700">
                #{currentMeme.id}
              </Badge>
              <span className="text-xs text-slate-500">{currentMeme.width}x{currentMeme.height}</span>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-center space-x-2">
          {memes.slice(0, 10).map((_: MemeTemplate, index: number) => (
            <div 
              key={index}
              className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                index === currentSlide ? 'bg-primary-500' : 'bg-slate-300'
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
