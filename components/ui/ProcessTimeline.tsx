'use client';

interface ProcessStep {
  step: number;
  title: string;
  description: string;
  duration: string;
  icon: string;
}

interface ProcessTimelineProps {
  steps: ProcessStep[];
  theme?: 'dark' | 'light';
}

export default function ProcessTimeline({ steps, theme = 'dark' }: ProcessTimelineProps) {
  const isDark = theme === 'dark';
  const bgClass = isDark ? 'bg-black/20 backdrop-blur-md' : 'bg-white';
  const borderClass = isDark ? 'border-white/10' : 'border-gray-200';
  const textClass = isDark ? 'text-white' : 'text-natural-charcoal-800';
  const textSecondaryClass = isDark ? 'text-white/80' : 'text-natural-charcoal-600';
  const accentClass = isDark ? 'bg-amber-500' : 'bg-natural-sage-500';
  const accentTextClass = isDark ? 'text-amber-400' : 'text-natural-sage-600';

  return (
    <div className="relative">
      {steps.map((step, index) => (
        <div key={step.step} className="relative">
          {/* Connecting Line */}
          {index < steps.length - 1 && (
            <div className={`absolute left-6 top-16 w-0.5 h-full ${isDark ? 'bg-white/20' : 'bg-gray-300'}`}></div>
          )}
          
          {/* Step Card */}
          <div className="flex gap-6 mb-8">
            {/* Step Number */}
            <div className="flex-shrink-0">
              <div className={`w-12 h-12 rounded-full ${accentClass} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                {step.step}
              </div>
            </div>
            
            {/* Step Content */}
            <div className={`flex-1 ${bgClass} border ${borderClass} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{step.icon}</span>
                  <h4 className={`text-xl font-bold ${textClass}`}>
                    {step.title}
                  </h4>
                </div>
                <span className={`text-sm font-semibold ${accentTextClass} px-3 py-1 rounded-full ${isDark ? 'bg-white/10' : 'bg-gray-100'}`}>
                  {step.duration}
                </span>
              </div>
              <p className={`${textSecondaryClass} leading-relaxed`}>
                {step.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
