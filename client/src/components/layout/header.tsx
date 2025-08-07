import { Bell, ChartLine } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <ChartLine className="text-white text-sm" size={16} />
              </div>
              <h1 className="text-xl font-bold text-slate-900">Meme Analytics</h1>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-primary-600 font-medium border-b-2 border-primary-600 pb-4 -mb-px">
              Dashboard
            </a>
            <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
              Analytics
            </a>
            <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
              Trends
            </a>
            <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
              Settings
            </a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="p-2 text-slate-600 hover:text-slate-900">
              <Bell size={20} />
            </Button>
            <div className="w-8 h-8 bg-slate-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </header>
  );
}
