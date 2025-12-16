import { X, Clock, DollarSign, Tag } from 'lucide-react';
import { Style } from '../data/mockData';

interface StyleDetailProps {
  style: Style;
  onClose: () => void;
  onBook: () => void;
}

export function StyleDetail({ style, onClose, onBook }: StyleDetailProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 overflow-y-auto">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="aspect-[4/5] md:aspect-auto md:min-h-[600px]">
              <img
                src={style.image}
                alt={style.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-8 md:p-10 flex flex-col">
              <div className="flex-1">
                <div className="mb-6">
                  <h2 className="mb-3">{style.name}</h2>
                  <div className="flex flex-wrap gap-2">
                    {style.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm flex items-center gap-1.5"
                      >
                        <Tag className="w-3.5 h-3.5" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {style.description}
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-lg">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Duration</div>
                      <div>{style.duration}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-lg">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <DollarSign className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Price Range</div>
                      <div>{style.priceRange}</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Note:</strong> Final pricing may vary based on
                    hair length, thickness, and additional services. A consultation will be provided
                    during your appointment.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <button
                  onClick={onBook}
                  className="w-full py-4 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all shadow-md"
                >
                  Book This Look
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
