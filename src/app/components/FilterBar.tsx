import { Search, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

interface FilterBarProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  search: string;
  tags: string[];
  businessType: string[];
  serviceCategory: string[];
}

const availableTags = ['Braids', 'Color', 'Cut', 'Updo', 'Curly', 'Highlights', 'Formal', 'Creative', 'Gel', 'Nail Art', 'Spa', 'Natural', 'Glam', 'Bridal', 'Evening'];
const businessTypes = ['All', 'Salon', 'Independent', 'Startup'];
const serviceCategories = ['All Services', 'Hair', 'Nails', 'Makeup'];

export function FilterBar({ onFilterChange }: FilterBarProps) {
  const [search, setSearch] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [businessType, setBusinessType] = useState<string[]>(['All']);
  const [serviceCategory, setServiceCategory] = useState<string[]>(['All Services']);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    onFilterChange({ search: value, tags: selectedTags, businessType, serviceCategory });
  };

  const toggleTag = (tag: string) => {
    const newTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
    setSelectedTags(newTags);
    onFilterChange({ search, tags: newTags, businessType, serviceCategory });
  };

  const toggleBusinessType = (type: string) => {
    let newTypes: string[];
    if (type === 'All') {
      newTypes = ['All'];
    } else {
      newTypes = businessType.includes(type)
        ? businessType.filter((t) => t !== type && t !== 'All')
        : [...businessType.filter((t) => t !== 'All'), type];
      if (newTypes.length === 0) newTypes = ['All'];
    }
    setBusinessType(newTypes);
    onFilterChange({ search, tags: selectedTags, businessType: newTypes, serviceCategory });
  };

  const toggleServiceCategory = (category: string) => {
    let newCategories: string[];
    if (category === 'All Services') {
      newCategories = ['All Services'];
    } else {
      newCategories = serviceCategory.includes(category)
        ? serviceCategory.filter((c) => c !== category && c !== 'All Services')
        : [...serviceCategory.filter((c) => c !== 'All Services'), category];
      if (newCategories.length === 0) newCategories = ['All Services'];
    }
    setServiceCategory(newCategories);
    onFilterChange({ search, tags: selectedTags, businessType, serviceCategory: newCategories });
  };

  return (
    <div className="space-y-4">
      {/* Service Category Quick Filters */}
      <div className="flex gap-2 flex-wrap">
        {serviceCategories.map((category) => (
          <button
            key={category}
            onClick={() => toggleServiceCategory(category)}
            className={`px-5 py-2.5 rounded-full text-sm transition-all border-2 ${
              serviceCategory.includes(category)
                ? 'bg-accent text-accent-foreground border-accent shadow-md'
                : 'bg-card border-border hover:border-accent/50'
            }`}
          >
            {category === 'All Services' ? '✨ All Services' : 
             category === 'Hair' ? '💇 Hair' :
             category === 'Nails' ? '💅 Nails' :
             '💄 Makeup'}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search styles..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-6 py-3 rounded-xl border transition-all flex items-center gap-2 ${
            showFilters
              ? 'bg-accent text-accent-foreground border-accent'
              : 'bg-card border-border hover:border-accent/50'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          Filters
        </button>
      </div>

      {showFilters && (
        <div className="p-6 bg-card border border-border rounded-xl space-y-6 animate-in slide-in-from-top-2">
          {/* Style Tags */}
          <div>
            <label className="block mb-3 text-sm text-muted-foreground">
              Style Categories
            </label>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    selectedTags.includes(tag)
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Business Type */}
          <div>
            <label className="block mb-3 text-sm text-muted-foreground">
              Business Type
            </label>
            <div className="flex flex-wrap gap-2">
              {businessTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => toggleBusinessType(type)}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    businessType.includes(type)
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}