import { useState } from 'react';
import { Calendar, Upload, Plus, Edit2, Trash2, Clock } from 'lucide-react';

interface PortfolioItem {
  id: string;
  image: string;
  name: string;
  tags: string[];
  duration: string;
}

export function BusinessDashboard() {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'calendar'>('portfolio');

  const portfolioItems: PortfolioItem[] = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1764265151075-2119203418bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      name: 'Classic French Braid',
      tags: ['Braids', 'Formal'],
      duration: '90 min',
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1759675905846-d9ec793714af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      name: 'Romantic Bridal Updo',
      tags: ['Bridal', 'Updo'],
      duration: '120 min',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <h1 className="mb-2">Business Dashboard</h1>
            <p className="text-muted-foreground">
              Manage your style portfolio and availability
            </p>
          </div>
          
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`px-6 py-3 border-b-2 transition-all ${
                activeTab === 'portfolio'
                  ? 'border-accent text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Style Portfolio
            </button>
            <button
              onClick={() => setActiveTab('calendar')}
              className={`px-6 py-3 border-b-2 transition-all ${
                activeTab === 'calendar'
                  ? 'border-accent text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Availability Calendar
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'portfolio' ? (
          <PortfolioSection items={portfolioItems} />
        ) : (
          <CalendarSection />
        )}
      </div>
    </div>
  );
}

function PortfolioSection({ items }: { items: PortfolioItem[] }) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3>Your Style Portfolio</h3>
          <p className="text-muted-foreground text-sm mt-1">
            Showcase your work to attract clients
          </p>
        </div>
        <button className="px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all flex items-center gap-2 shadow-md">
          <Upload className="w-5 h-5" />
          Upload New Style
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-4">
              <h4 className="mb-2">{item.name}</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <Clock className="w-4 h-4" />
                {item.duration}
              </div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-accent/10 text-accent rounded text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-all flex items-center justify-center gap-2 text-sm">
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button className="px-3 py-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        <button className="aspect-[3/4] border-2 border-dashed border-border rounded-xl hover:border-accent hover:bg-accent/5 transition-all flex flex-col items-center justify-center gap-3 text-muted-foreground hover:text-foreground">
          <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
            <Plus className="w-8 h-8" />
          </div>
          <span>Add New Style</span>
        </button>
      </div>
    </div>
  );
}

function CalendarSection() {
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 12 }, (_, i) => i + 9);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3>Availability Calendar</h3>
          <p className="text-muted-foreground text-sm mt-1">
            Set your working hours and manage appointments
          </p>
        </div>
        <button className="px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all flex items-center gap-2 shadow-md">
          <Calendar className="w-5 h-5" />
          Block Time Off
        </button>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="grid grid-cols-8 border-b border-border">
          <div className="p-4 bg-secondary/50" />
          {weekDays.map((day) => (
            <div key={day} className="p-4 text-center bg-secondary/50">
              {day}
            </div>
          ))}
        </div>
        
        <div className="max-h-[600px] overflow-y-auto">
          {hours.map((hour) => (
            <div key={hour} className="grid grid-cols-8 border-b border-border last:border-0">
              <div className="p-4 bg-secondary/30 text-sm text-muted-foreground">
                {hour > 12 ? hour - 12 : hour}:00 {hour >= 12 ? 'PM' : 'AM'}
              </div>
              {weekDays.map((day) => {
                const isAvailable = Math.random() > 0.3;
                return (
                  <div
                    key={`${day}-${hour}`}
                    className={`p-4 cursor-pointer transition-all ${
                      isAvailable
                        ? 'bg-accent/5 hover:bg-accent/10'
                        : 'bg-muted/20 hover:bg-muted/30'
                    }`}
                  >
                    {isAvailable && (
                      <div className="text-xs text-accent">Available</div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
