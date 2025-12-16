import { useState } from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { Style } from '../data/mockData';

interface StyleCardProps {
  style: Style;
  onBook: (style: Style) => void;
}

export function StyleCard({ style, onBook }: StyleCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div
      className="relative group cursor-pointer overflow-hidden rounded-lg bg-card shadow-sm transition-all duration-300 hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={style.image}
          alt={style.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="absolute inset-0 flex flex-col justify-end p-4">
          <div className="mb-3 space-y-1">
            <h3 className="text-white">{style.name}</h3>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <span>{style.duration}</span>
              <span>•</span>
              <span>{style.priceRange}</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsSaved(!isSaved);
              }}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all ${
                isSaved
                  ? 'bg-white text-primary'
                  : 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onBook(style);
              }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all"
            >
              Book
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Tags - always visible */}
      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
        {/* Category Badge */}
        <span className={`px-2.5 py-1 backdrop-blur-sm text-white rounded-full text-xs shadow-md ${
          style.category === 'Hair' ? 'bg-accent/90' :
          style.category === 'Nails' ? 'bg-pink-500/90' :
          'bg-purple-500/90'
        }`}>
          {style.category === 'Hair' ? '💇 Hair' :
           style.category === 'Nails' ? '💅 Nails' :
           '💄 Makeup'}
        </span>
        {style.tags.slice(0, 1).map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-primary rounded-full text-xs"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}