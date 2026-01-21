import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface Step {
  id: string;
  title: string;
  description?: string;
}

export interface StepperProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export function Stepper({ steps, currentStep, className }: StepperProps) {
  // Short labels for mobile - kept from original design to preserve layout
  const mobileLabels: Record<string, string> = {
    Welcome: 'Start',
    'Select Assets': 'Assets',
    'Activate Plan': 'Activate',
    'Register Identity': 'Register',
  };

  return (
    <nav aria-label="Progress" className={cn('mb-6 sm:mb-8', className)}>
      <ol className="flex items-start justify-between relative px-2 sm:px-0 w-full list-none m-0 p-0">
        {/* Progress line background */}
        <div
          className="absolute top-4 sm:top-5 left-6 right-6 sm:left-5 sm:right-5 h-0.5 bg-slate-700"
          aria-hidden="true"
        />
        {/* Progress line fill */}
        <div
          className="absolute top-4 sm:top-5 left-6 sm:left-5 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
          style={{
            width: `calc(${(currentStep / (steps.length - 1)) * 100}% - 24px)`,
          }}
          aria-hidden="true"
        />
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <li
              key={step.id}
              className="relative flex flex-col items-center z-10 flex-1"
            >
              <div
                className="group flex flex-col items-center"
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span className="sr-only">
                  {isCompleted
                    ? 'Completed: '
                    : isCurrent
                      ? 'Current: '
                      : 'Upcoming: '}
                  {step.title}
                </span>

                <div
                  className={cn(
                    'w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-300',
                    isCompleted
                      ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/30'
                      : isCurrent
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/30 ring-2 sm:ring-4 ring-cyan-500/20'
                        : 'bg-slate-700 text-slate-400',
                  )}
                  aria-hidden="true"
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                <span
                  className={cn(
                    'mt-1.5 sm:mt-2 text-[10px] sm:text-xs font-medium text-center leading-tight max-w-[60px] sm:max-w-none transition-colors duration-300',
                    index <= currentStep ? 'text-white' : 'text-slate-500',
                  )}
                  aria-hidden="true"
                >
                  <span className="sm:hidden">
                    {mobileLabels[step.title] || step.title}
                  </span>
                  <span className="hidden sm:inline">{step.title}</span>
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
