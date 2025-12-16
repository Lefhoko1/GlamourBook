import { Check } from 'lucide-react';

interface BookingStepperProps {
  currentStep: number;
}

const steps = [
  { number: 1, label: 'Style' },
  { number: 2, label: 'Stylist & Time' },
  { number: 3, label: 'Confirm' },
];

export function BookingStepper({ currentStep }: BookingStepperProps) {
  return (
    <div className="w-full py-6 px-4 bg-secondary/30">
      <div className="max-w-2xl mx-auto">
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
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {currentStep > step.number ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span>{step.number}</span>
                  )}
                </div>
                <span
                  className={`mt-2 text-sm transition-all ${
                    currentStep >= step.number
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-4 -mt-8">
                  <div
                    className={`h-full transition-all ${
                      currentStep > step.number ? 'bg-accent' : 'bg-muted'
                    }`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
