import { useState } from 'react';
import { X, Check, Sparkles, MapPin, Mail, Phone, Building2, Upload, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';

interface BusinessOnboardingProps {
  onClose: () => void;
  onComplete: () => void;
}

interface OnboardingData {
  businessType: 'Salon' | 'Independent' | 'Startup' | '';
  serviceCategories: ('Hair' | 'Nails' | 'Makeup')[];
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  subscriptionPlan: 'Basic' | 'Pro' | 'Enterprise' | '';
}

const steps = [
  { number: 1, title: 'Business Type' },
  { number: 2, title: 'Services' },
  { number: 3, title: 'Information' },
  { number: 4, title: 'Subscription' },
  { number: 5, title: 'Complete' },
];

const subscriptionPlans = [
  {
    id: 'Basic',
    name: 'Basic',
    price: '$29',
    period: 'per month',
    features: [
      'List up to 10 services',
      'Basic calendar management',
      'Client booking notifications',
      'Monthly analytics report',
    ],
  },
  {
    id: 'Pro',
    name: 'Pro',
    price: '$79',
    period: 'per month',
    features: [
      'Unlimited service listings',
      'Advanced calendar & scheduling',
      'Priority customer support',
      'Featured placement in search',
      'Weekly analytics reports',
      'Custom branding options',
    ],
    popular: true,
  },
  {
    id: 'Enterprise',
    name: 'Enterprise',
    price: '$199',
    period: 'per month',
    features: [
      'Everything in Pro',
      'Multi-location support',
      'Team member accounts',
      'API access',
      'Dedicated account manager',
      'Custom integrations',
      'White-label options',
    ],
  },
];

export function BusinessOnboarding({ onClose, onComplete }: BusinessOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<OnboardingData>({
    businessType: '',
    serviceCategories: [],
    businessName: '',
    ownerName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    subscriptionPlan: '',
  });

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    onComplete();
  };

  const toggleServiceCategory = (category: 'Hair' | 'Nails' | 'Makeup') => {
    setFormData(prev => ({
      ...prev,
      serviceCategories: prev.serviceCategories.includes(category)
        ? prev.serviceCategories.filter(c => c !== category)
        : [...prev.serviceCategories, category]
    }));
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.businessType !== '';
      case 2:
        return formData.serviceCategories.length > 0;
      case 3:
        return formData.businessName && formData.ownerName && formData.email && formData.phone;
      case 4:
        return formData.subscriptionPlan !== '';
      default:
        return true;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-4xl bg-card rounded-2xl shadow-2xl my-8"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 bg-secondary hover:bg-secondary/80 rounded-full transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="border-b border-border px-8 py-6">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-accent" />
            <h2>Join GlamourBook</h2>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      currentStep > step.number
                        ? 'bg-accent text-accent-foreground'
                        : currentStep === step.number
                        ? 'bg-accent text-accent-foreground ring-4 ring-accent/20'
                        : 'bg-secondary text-muted-foreground'
                    }`}
                  >
                    {currentStep > step.number ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <span>{step.number}</span>
                    )}
                  </div>
                  <div className="mt-2 text-sm hidden md:block text-center">
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 rounded transition-all ${
                      currentStep > step.number ? 'bg-accent' : 'bg-secondary'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 min-h-[400px]">
          {/* Step 1: Business Type */}
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h3 className="mb-2">What type of business are you?</h3>
                <p className="text-muted-foreground">
                  Select the option that best describes your business
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => setFormData({ ...formData, businessType: 'Salon' })}
                  className={`p-6 rounded-xl border-2 transition-all text-left ${
                    formData.businessType === 'Salon'
                      ? 'border-accent bg-accent/5'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <Building2 className="w-8 h-8 mb-3 text-accent" />
                  <h4 className="mb-2">Salon/Spa</h4>
                  <p className="text-sm text-muted-foreground">
                    Established business with multiple staff members
                  </p>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, businessType: 'Independent' })}
                  className={`p-6 rounded-xl border-2 transition-all text-left ${
                    formData.businessType === 'Independent'
                      ? 'border-accent bg-accent/5'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <Sparkles className="w-8 h-8 mb-3 text-accent" />
                  <h4 className="mb-2">Independent</h4>
                  <p className="text-sm text-muted-foreground">
                    Solo professional working independently
                  </p>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, businessType: 'Startup' })}
                  className={`p-6 rounded-xl border-2 transition-all text-left ${
                    formData.businessType === 'Startup'
                      ? 'border-accent bg-accent/5'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <Building2 className="w-8 h-8 mb-3 text-accent" />
                  <h4 className="mb-2">New Business</h4>
                  <p className="text-sm text-muted-foreground">
                    Recently launched or growing business
                  </p>
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Service Categories */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h3 className="mb-2">What services do you offer?</h3>
                <p className="text-muted-foreground">
                  Select all categories that apply (you can add specific services later)
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => toggleServiceCategory('Hair')}
                  className={`p-6 rounded-xl border-2 transition-all text-left ${
                    formData.serviceCategories.includes('Hair')
                      ? 'border-accent bg-accent/5'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-4xl">💇</div>
                    {formData.serviceCategories.includes('Hair') && (
                      <Check className="w-6 h-6 text-accent" />
                    )}
                  </div>
                  <h4 className="mb-2">Hair Services</h4>
                  <p className="text-sm text-muted-foreground">
                    Cuts, color, styling, treatments
                  </p>
                </button>

                <button
                  onClick={() => toggleServiceCategory('Nails')}
                  className={`p-6 rounded-xl border-2 transition-all text-left ${
                    formData.serviceCategories.includes('Nails')
                      ? 'border-accent bg-accent/5'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-4xl">💅</div>
                    {formData.serviceCategories.includes('Nails') && (
                      <Check className="w-6 h-6 text-accent" />
                    )}
                  </div>
                  <h4 className="mb-2">Nail Services</h4>
                  <p className="text-sm text-muted-foreground">
                    Manicures, pedicures, nail art
                  </p>
                </button>

                <button
                  onClick={() => toggleServiceCategory('Makeup')}
                  className={`p-6 rounded-xl border-2 transition-all text-left ${
                    formData.serviceCategories.includes('Makeup')
                      ? 'border-accent bg-accent/5'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-4xl">💄</div>
                    {formData.serviceCategories.includes('Makeup') && (
                      <Check className="w-6 h-6 text-accent" />
                    )}
                  </div>
                  <h4 className="mb-2">Makeup Services</h4>
                  <p className="text-sm text-muted-foreground">
                    Bridal, special events, editorial
                  </p>
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Business Information */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h3 className="mb-2">Tell us about your business</h3>
                <p className="text-muted-foreground">
                  This information will be visible to clients
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm">Business Name *</label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    placeholder="Glamour Beauty Salon"
                    className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm">Owner/Contact Name *</label>
                  <input
                    type="text"
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    placeholder="Jane Smith"
                    className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="contact@yoursalon.com"
                      className="w-full pl-11 pr-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                      className="w-full pl-11 pr-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm">Street Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="123 Main Street"
                      className="w-full pl-11 pr-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="New York"
                    className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm">State</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      placeholder="NY"
                      className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm">ZIP Code</label>
                    <input
                      type="text"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      placeholder="10001"
                      className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Subscription Plan */}
          {currentStep === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h3 className="mb-2">Choose your subscription plan</h3>
                <p className="text-muted-foreground">
                  Select the plan that best fits your business needs. You can upgrade or downgrade anytime.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {subscriptionPlans.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setFormData({ ...formData, subscriptionPlan: plan.id as any })}
                    className={`relative p-6 rounded-xl border-2 transition-all text-left ${
                      formData.subscriptionPlan === plan.id
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent text-accent-foreground text-xs rounded-full">
                        Most Popular
                      </div>
                    )}
                    <div className="mb-4">
                      <h4 className="mb-1">{plan.name}</h4>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl text-accent">{plan.price}</span>
                        <span className="text-sm text-muted-foreground">{plan.period}</span>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>

              <div className="bg-secondary/50 rounded-lg p-4 border border-border">
                <div className="flex gap-3">
                  <CreditCard className="w-5 h-5 text-accent flex-shrink-0" />
                  <div className="text-sm text-muted-foreground">
                    <strong className="text-foreground">14-day free trial included.</strong> No credit card required to start. 
                    You'll only be charged after your trial ends.
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 5: Complete */}
          {currentStep === 5 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/10 rounded-full mb-6">
                <Check className="w-10 h-10 text-accent" />
              </div>
              <h2 className="mb-3">Welcome to GlamourBook!</h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Your account has been created successfully. You can now set up your profile, 
                add services, and start accepting bookings.
              </p>
              <div className="space-y-4">
                <button
                  onClick={handleComplete}
                  className="px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all shadow-md"
                >
                  Go to Dashboard
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Footer Navigation */}
        {currentStep < 5 && (
          <div className="border-t border-border px-8 py-6 flex items-center justify-between">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="px-6 py-2 rounded-lg border border-border hover:bg-secondary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="px-6 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentStep === 4 ? 'Complete Setup' : 'Continue'}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
