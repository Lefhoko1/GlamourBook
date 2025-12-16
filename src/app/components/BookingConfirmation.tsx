import { Check, Calendar, Clock, MapPin, User } from 'lucide-react';
import { Style, Stylist } from '../data/mockData';

interface BookingConfirmationProps {
  style: Style;
  stylist: Stylist;
  date: Date;
  time: string;
  onConfirm: () => void;
}

export function BookingConfirmation({
  style,
  stylist,
  date,
  time,
  onConfirm,
}: BookingConfirmationProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Success Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center">
          <Check className="w-10 h-10 text-accent" />
        </div>
      </div>

      <div className="text-center mb-8">
        <h2 className="mb-2">Confirm Your Appointment</h2>
        <p className="text-muted-foreground">
          Please review your booking details before confirming
        </p>
      </div>

      {/* Booking Details */}
      <div className="space-y-4">
        {/* Style */}
        <div className="p-6 bg-card border border-border rounded-xl">
          <div className="flex gap-4">
            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={style.image}
                alt={style.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h4 className="mb-2">{style.name}</h4>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{style.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-foreground">{style.priceRange}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stylist */}
        <div className="p-6 bg-card border border-border rounded-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
              <img
                src={stylist.photo}
                alt={stylist.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <User className="w-4 h-4 text-muted-foreground" />
                <h4>{stylist.name}</h4>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{stylist.business}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Date & Time */}
        <div className="p-6 bg-card border border-border rounded-xl">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Calendar className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Date</div>
                <div>{formatDate(date)}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Time</div>
                <div>{time}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        <div className="p-6 bg-card border border-border rounded-xl">
          <label className="block mb-2 text-sm">
            Additional Notes (Optional)
          </label>
          <textarea
            className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
            rows={3}
            placeholder="Any specific requests or preferences..."
          />
        </div>
      </div>

      {/* Cancellation Policy */}
      <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Cancellation Policy:</strong> Free cancellation up to
          24 hours before your appointment. Late cancellations may incur a fee.
        </p>
      </div>

      {/* Confirm Button */}
      <button
        onClick={onConfirm}
        className="w-full py-4 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all shadow-md"
      >
        Confirm Booking
      </button>
    </div>
  );
}
