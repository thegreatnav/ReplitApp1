import { Filter, X, Calendar, Globe, Hash, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useDashboard } from '@/contexts/DashboardContext';

const years = ['2024', '2023', '2022', '2021', '2020'];
const platforms = [
  { value: 'all', label: 'All Platforms' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'youtube', label: 'YouTube' },
];
const categories = ['Reaction', 'Relatable', 'Funny', 'Political', 'Animals', 'Gaming'];
const regions = ['Global', 'North America', 'Europe', 'Asia', 'South America', 'Africa'];

export default function FilterControls() {
  const { filters, setFilters, clearFilters, isFiltered } = useDashboard();

  const handleFilterChange = (key: string, value: string) => {
    if (value === 'all') {
      const newFilters = { ...filters };
      delete newFilters[key as keyof typeof filters];
      setFilters(newFilters);
    } else {
      setFilters({ [key]: value });
    }
  };

  const removeHashtagFilter = () => {
    const newFilters = { ...filters };
    delete newFilters.hashtag;
    setFilters(newFilters);
  };

  return (
    <Card className="mb-6 border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Filter className="text-primary-600" size={20} />
            <h3 className="font-semibold text-slate-900">Dashboard Filters</h3>
            {isFiltered && (
              <Badge variant="secondary" className="bg-primary-100 text-primary-700">
                {Object.keys(filters).filter(key => filters[key as keyof typeof filters]).length} active
              </Badge>
            )}
          </div>
          {isFiltered && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-slate-600 hover:text-slate-900"
            >
              <X size={16} className="mr-1" />
              Clear All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {/* Year Filter */}
          <div className="space-y-2">
            <div className="flex items-center space-x-1 text-sm font-medium text-slate-700">
              <Calendar size={14} />
              <span>Year</span>
            </div>
            <Select value={filters.year || 'all'} onValueChange={(value) => handleFilterChange('year', value)}>
              <SelectTrigger>
                <SelectValue placeholder="All Years" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map(year => (
                  <SelectItem key={year} value={year}>{year}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Platform Filter */}
          <div className="space-y-2">
            <div className="flex items-center space-x-1 text-sm font-medium text-slate-700">
              <Globe size={14} />
              <span>Platform</span>
            </div>
            <Select value={filters.platform || 'all'} onValueChange={(value) => handleFilterChange('platform', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {platforms.map(platform => (
                  <SelectItem key={platform.value} value={platform.value}>
                    {platform.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <div className="flex items-center space-x-1 text-sm font-medium text-slate-700">
              <Layers size={14} />
              <span>Category</span>
            </div>
            <Select value={filters.category || 'all'} onValueChange={(value) => handleFilterChange('category', value)}>
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Region Filter */}
          <div className="space-y-2">
            <div className="flex items-center space-x-1 text-sm font-medium text-slate-700">
              <Globe size={14} />
              <span>Region</span>
            </div>
            <Select value={filters.region || 'all'} onValueChange={(value) => handleFilterChange('region', value)}>
              <SelectTrigger>
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {regions.map(region => (
                  <SelectItem key={region} value={region}>{region}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Hashtag Filter */}
        {filters.hashtag && (
          <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg border border-primary-200">
            <div className="flex items-center space-x-2">
              <Hash className="text-primary-600" size={16} />
              <span className="text-sm font-medium text-primary-800">
                Filtering by hashtag: <strong>{filters.hashtag}</strong>
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={removeHashtagFilter}
              className="text-primary-600 hover:text-primary-800 p-1"
            >
              <X size={16} />
            </Button>
          </div>
        )}

        {/* Filter Summary */}
        {isFiltered && (
          <div className="mt-4 p-3 bg-slate-50 rounded-lg">
            <div className="text-xs text-slate-600 mb-2">Active Filters:</div>
            <div className="flex flex-wrap gap-2">
              {filters.year && (
                <Badge variant="outline" className="text-xs">
                  Year: {filters.year}
                </Badge>
              )}
              {filters.platform && filters.platform !== 'all' && (
                <Badge variant="outline" className="text-xs">
                  Platform: {platforms.find(p => p.value === filters.platform)?.label}
                </Badge>
              )}
              {filters.category && (
                <Badge variant="outline" className="text-xs">
                  Category: {filters.category}
                </Badge>
              )}
              {filters.region && (
                <Badge variant="outline" className="text-xs">
                  Region: {filters.region}
                </Badge>
              )}
              {filters.hashtag && (
                <Badge variant="outline" className="text-xs">
                  Hashtag: {filters.hashtag}
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}