import { Star, MapPin, Calendar } from 'lucide-react';
import { Stylist } from '../data/mockData';

interface StylistCardProps {
  stylist: Stylist;
  nextAvailable: string;
  onSelect: (stylist: Stylist) => void;
}

export function StylistCard({ stylist, nextAvailable, onSelect }: StylistCardProps) {
  return (
    <div className="p-6 bg-card border border-border rounded-xl hover:shadow-lg hover:border-accent/30 transition-all cursor-pointer group">
      <div className="flex gap-4">
        <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-secondary group-hover:ring-accent/30 transition-all">
          <img
            src={stylist.photo}
            alt={stylist.name}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h4 className="mb-1">{stylist.name}</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-3.5 h-3.5" />
                <span className="truncate">{stylist.business}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 bg-secondary rounded-full flex-shrink-0">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="text-sm">{stylist.rating}</span>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {stylist.bio}
          </p>
          
          <div className="flex flex-wrap gap-1.5 mb-4">
            {stylist.specialties.slice(0, 3).map((specialty) => (
              <span
                key={specialty}
                className="px-2 py-0.5 bg-accent/10 text-accent rounded text-xs"
              >
                {specialty}
              </span>
            ))}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-muted-foreground">
                Available <span className="text-foreground">{nextAvailable}</span>
              </span>
            </div>
            
            <button
              onClick={() => onSelect(stylist)}
              className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all"
            >
              Select
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
