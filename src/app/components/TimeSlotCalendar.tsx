import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { TimeSlot, generateTimeSlots } from '../data/mockData';

interface TimeSlotCalendarProps {
  onSelectTime: (date: Date, time: string) => void;
}

export function TimeSlotCalendar({ onSelectTime }: TimeSlotCalendarProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [timeSlots] = useState<TimeSlot[]>(generateTimeSlots(selectedDate));

  const addDays = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() + days);
    setSelectedDate(newDate);
    setSelectedTime(null);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    onSelectTime(selectedDate, time);
  };

  const morningSlots = timeSlots.filter((_, i) => i < 8);
  const afternoonSlots = timeSlots.filter((_, i) => i >= 8 && i < 14);
  const eveningSlots = timeSlots.filter((_, i) => i >= 14);

  return (
    <div className="space-y-6">
      {/* Date Selector */}
      <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
        <button
          onClick={() => addDays(-1)}
          className="p-2 hover:bg-accent/10 rounded-lg transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-3">
          <CalendarIcon className="w-5 h-5 text-accent" />
          <span>{formatDate(selectedDate)}</span>
        </div>
        
        <button
          onClick={() => addDays(1)}
          className="p-2 hover:bg-accent/10 rounded-lg transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Time Slots */}
      <div className="space-y-6">
        <TimeSlotSection
          title="Morning"
          slots={morningSlots}
          selectedTime={selectedTime}
          onSelectTime={handleTimeSelect}
        />
        <TimeSlotSection
          title="Afternoon"
          slots={afternoonSlots}
          selectedTime={selectedTime}
          onSelectTime={handleTimeSelect}
        />
        <TimeSlotSection
          title="Evening"
          slots={eveningSlots}
          selectedTime={selectedTime}
          onSelectTime={handleTimeSelect}
        />
      </div>
    </div>
  );
}

interface TimeSlotSectionProps {
  title: string;
  slots: TimeSlot[];
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
}

function TimeSlotSection({ title, slots, selectedTime, onSelectTime }: TimeSlotSectionProps) {
  return (
    <div>
      <h4 className="mb-3 text-muted-foreground">{title}</h4>
      <div className="grid grid-cols-4 gap-2">
        {slots.map((slot) => (
          <button
            key={slot.time}
            disabled={!slot.available}
            onClick={() => slot.available && onSelectTime(slot.time)}
            className={`py-3 px-4 rounded-lg text-sm transition-all ${
              selectedTime === slot.time
                ? 'bg-accent text-accent-foreground shadow-md'
                : slot.available
                ? 'bg-card border border-border hover:border-accent/50 hover:bg-accent/5'
                : 'bg-muted/30 text-muted-foreground cursor-not-allowed opacity-50'
            }`}
          >
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  );
}
