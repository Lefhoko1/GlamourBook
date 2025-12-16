import { useState } from 'react';
import { Menu, X, Sparkles, User, Calendar, Building2 } from 'lucide-react';
import { StyleCard } from './components/StyleCard';
import { StyleDetail } from './components/StyleDetail';
import { BookingStepper } from './components/BookingStepper';
import { StylistCard } from './components/StylistCard';
import { TimeSlotCalendar } from './components/TimeSlotCalendar';
import { BookingConfirmation } from './components/BookingConfirmation';
import { FilterBar, FilterState } from './components/FilterBar';
import { BusinessDashboard } from './components/BusinessDashboard';
import { BusinessOnboarding } from './components/BusinessOnboarding';
import { styles, stylists, Style, Stylist } from './data/mockData';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';

type View = 'client' | 'business';
type BookingStep = 'style' | 'stylist' | 'time' | 'confirm';

function App() {
  const [currentView, setCurrentView] = useState<View>('client');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBusinessOnboarding, setShowBusinessOnboarding] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    tags: [],
    businessType: ['All'],
    serviceCategory: ['All Services'],
  });

  // Booking flow state
  const [selectedStyle, setSelectedStyle] = useState<Style | null>(null);
  const [bookingStep, setBookingStep] = useState<BookingStep>('style');
  const [selectedStylist, setSelectedStylist] = useState<Stylist | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [showStyleDetail, setShowStyleDetail] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Filter styles based on active filters
  const filteredStyles = styles.filter((style) => {
    const matchesSearch = style.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      style.description.toLowerCase().includes(filters.search.toLowerCase());
    const matchesTags = filters.tags.length === 0 || 
      filters.tags.some((tag) => style.tags.includes(tag));
    const matchesCategory = filters.serviceCategory.includes('All Services') ||
      filters.serviceCategory.includes(style.category);
    
    return matchesSearch && matchesTags && matchesCategory;
  });

  const handleStyleBook = (style: Style) => {
    setSelectedStyle(style);
    setShowStyleDetail(true);
  };

  const handleBookThisLook = () => {
    setShowStyleDetail(false);
    setShowBookingModal(true);
    setBookingStep('stylist');
  };

  const handleStylistSelect = (stylist: Stylist) => {
    setSelectedStylist(stylist);
    setBookingStep('time');
  };

  const handleTimeSelect = (date: Date, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
  };

  const handleContinueToConfirm = () => {
    if (selectedTime) {
      setBookingStep('confirm');
    }
  };

  const handleConfirmBooking = () => {
    toast.success('Booking Confirmed!', {
      description: `Your appointment with ${selectedStylist?.name} is scheduled for ${selectedDate.toLocaleDateString()} at ${selectedTime}`,
    });
    setShowBookingModal(false);
    resetBookingFlow();
  };

  const resetBookingFlow = () => {
    setSelectedStyle(null);
    setSelectedStylist(null);
    setSelectedDate(new Date());
    setSelectedTime('');
    setBookingStep('style');
  };

  const closeBookingModal = () => {
    setShowBookingModal(false);
    resetBookingFlow();
  };

  // Get available stylists for selected style
  const availableStylists = selectedStyle
    ? stylists.filter((stylist) =>
        selectedStyle.stylistIds.includes(stylist.id)
      )
    : [];

  const getBookingStepNumber = (step: BookingStep): number => {
    const steps = { style: 1, stylist: 2, time: 2, confirm: 3 };
    return steps[step];
  };

  if (currentView === 'business') {
    return (
      <>
        <Toaster position="top-center" />
        <BusinessDashboard />
      </>
    );
  }

  return (
    <>
      <Toaster position="top-center" />
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-40 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-7 h-7 text-accent" />
              <h3 className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">
                GlamourBook
              </h3>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => setCurrentView('client')}
                className={`transition-colors ${
                  currentView === 'client'
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Discover Styles
              </button>
              <button
                onClick={() => setCurrentView('business')}
                className={`transition-colors ${
                  currentView === 'business'
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                For Businesses
              </button>
              <div className="h-6 w-px bg-border" />
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-all">
                <User className="w-4 h-4" />
                Sign In
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-all"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2 border-t border-border animate-in slide-in-from-top-2">
              <button
                onClick={() => {
                  setCurrentView('client');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-secondary transition-all"
              >
                Discover Styles
              </button>
              <button
                onClick={() => {
                  setCurrentView('business');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-secondary transition-all"
              >
                For Businesses
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-all">
                <User className="w-4 h-4" />
                Sign In
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-b from-secondary/30 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-3xl">
            <h1 className="mb-4">
              Your Beauty, Your Choice
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Discover top-rated salons, stylists, nail artists, and makeup professionals. 
              Browse services, compare prices, and book appointments across hundreds of beauty businesses.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 px-4 py-3 bg-card rounded-xl border border-border shadow-sm">
                <div className="text-2xl">💇</div>
                <div>
                  <div className="text-sm">Hair Styling</div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-card rounded-xl border border-border shadow-sm">
                <div className="text-2xl">💅</div>
                <div>
                  <div className="text-sm">Nail Services</div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-card rounded-xl border border-border shadow-sm">
                <div className="text-2xl">💄</div>
                <div>
                  <div className="text-sm">Makeup Artistry</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <FilterBar onFilterChange={setFilters} />
        </div>

        {/* Stats Banner */}
        <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl p-4 border border-accent/20">
            <div className="text-2xl text-accent mb-1">{filteredStyles.length}</div>
            <div className="text-sm text-muted-foreground">Services Available</div>
          </div>
          <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl p-4 border border-accent/20">
            <div className="text-2xl text-accent mb-1">{stylists.length}+</div>
            <div className="text-sm text-muted-foreground">Verified Professionals</div>
          </div>
          <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl p-4 border border-accent/20">
            <div className="text-2xl text-accent mb-1">50+</div>
            <div className="text-sm text-muted-foreground">Partner Businesses</div>
          </div>
          <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl p-4 border border-accent/20">
            <div className="text-2xl text-accent mb-1">4.9★</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
        </div>

        {/* Style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredStyles.map((style) => (
            <StyleCard
              key={style.id}
              style={style}
              onBook={handleStyleBook}
            />
          ))}
        </div>

        {filteredStyles.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">
              No styles found. Try adjusting your filters.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-accent" />
                <h4>GlamourBook</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                The premier beauty marketplace connecting clients with top-rated professionals.
              </p>
            </div>
            <div>
              <h4 className="mb-4">For Clients</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button className="hover:text-foreground transition-colors">Browse Services</button></li>
                <li><button className="hover:text-foreground transition-colors">Find Professionals</button></li>
                <li><button className="hover:text-foreground transition-colors">My Bookings</button></li>
                <li><button className="hover:text-foreground transition-colors">Saved Styles</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">For Businesses</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button className="hover:text-foreground transition-colors">Join as Professional</button></li>
                <li><button className="hover:text-foreground transition-colors">Pricing Plans</button></li>
                <li><button className="hover:text-foreground transition-colors">Business Dashboard</button></li>
                <li><button className="hover:text-foreground transition-colors">Success Stories</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button className="hover:text-foreground transition-colors">Help Center</button></li>
                <li><button className="hover:text-foreground transition-colors">Contact Us</button></li>
                <li><button className="hover:text-foreground transition-colors">Terms of Service</button></li>
                <li><button className="hover:text-foreground transition-colors">Privacy Policy</button></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2024 GlamourBook. All rights reserved. Empowering beauty professionals worldwide.</p>
          </div>
        </div>
      </footer>

      {/* Style Detail Modal */}
      {showStyleDetail && selectedStyle && (
        <StyleDetail
          style={selectedStyle}
          onClose={() => setShowStyleDetail(false)}
          onBook={handleBookThisLook}
        />
      )}

      {/* Booking Modal */}
      {showBookingModal && selectedStyle && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm overflow-y-auto p-4">
          <div className="relative w-full max-w-4xl bg-card rounded-2xl shadow-2xl my-8">
            <button
              onClick={closeBookingModal}
              className="absolute top-4 right-4 z-10 p-2 bg-secondary hover:bg-secondary/80 rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <BookingStepper currentStep={getBookingStepNumber(bookingStep)} />

            <div className="p-8">
              {bookingStep === 'stylist' && (
                <div className="space-y-4">
                  <div className="mb-6">
                    <h2 className="mb-2">Select Your Stylist</h2>
                    <p className="text-muted-foreground">
                      Choose from available stylists who specialize in this style
                    </p>
                  </div>
                  {availableStylists.map((stylist) => (
                    <StylistCard
                      key={stylist.id}
                      stylist={stylist}
                      nextAvailable="Today"
                      onSelect={handleStylistSelect}
                    />
                  ))}
                </div>
              )}

              {bookingStep === 'time' && selectedStylist && (
                <div className="space-y-6">
                  <div className="mb-6">
                    <h2 className="mb-2">Choose Your Time</h2>
                    <p className="text-muted-foreground">
                      Select your preferred date and time with {selectedStylist.name}
                    </p>
                  </div>
                  <TimeSlotCalendar onSelectTime={handleTimeSelect} />
                  {selectedTime && (
                    <button
                      onClick={handleContinueToConfirm}
                      className="w-full py-4 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all shadow-md"
                    >
                      Continue to Confirmation
                    </button>
                  )}
                </div>
              )}

              {bookingStep === 'confirm' && selectedStylist && (
                <BookingConfirmation
                  style={selectedStyle}
                  stylist={selectedStylist}
                  date={selectedDate}
                  time={selectedTime}
                  onConfirm={handleConfirmBooking}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Business Onboarding Modal */}
      {showBusinessOnboarding && (
        <BusinessOnboarding
          onClose={() => setShowBusinessOnboarding(false)}
          onComplete={() => {
            setShowBusinessOnboarding(false);
            setCurrentView('business');
            toast.success('Welcome to GlamourBook!', {
              description: 'Your business account has been created successfully.',
            });
          }}
        />
      )}

      {/* Floating Action Button for Business Registration */}
      <button
        onClick={() => setShowBusinessOnboarding(true)}
        className="fixed bottom-8 right-8 z-30 flex items-center gap-3 px-6 py-4 bg-accent text-accent-foreground rounded-full shadow-2xl hover:shadow-accent/50 hover:scale-105 transition-all group"
      >
        <Building2 className="w-5 h-5" />
        <span className="hidden md:inline">Join as Business</span>
        <span className="md:hidden">Join</span>
      </button>
      </div>
    </>
  );
}

export default App;