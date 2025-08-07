import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockMemes } from "@/lib/mock-data";

export default function MemeImageCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % mockMemes.length);
  };
  
  const prevSlide = () => {
    setCurrentSlide((prev) => prev === 0 ? mockMemes.length - 1 : prev - 1);
  };
  
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);
  
  const currentMeme = mockMemes[currentSlide];
  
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
            src={currentMeme.imageUrl}
            alt={currentMeme.title}
            className="w-full h-48 object-cover rounded-lg transition-transform duration-300"
          />
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-900">{currentMeme.title}</span>
              <div className="flex items-center space-x-1 text-sm text-slate-600">
                <Heart className="text-red-500" size={16} />
                <span>{currentMeme.likes}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-primary-100 text-primary-700">
                {currentMeme.category}
              </Badge>
              <span className="text-xs text-slate-500">{currentMeme.timestamp}</span>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-center space-x-2">
          {mockMemes.map((_, index) => (
            <div 
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentSlide ? 'bg-primary-500' : 'bg-slate-300'
              }`}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
