'use client';

import { useState } from 'react';

interface FAQItem {
  q: string;
  a: string;
}

interface FAQCategory {
  category: string;
  questions: FAQItem[];
}

interface FAQProps {
  faqs: FAQCategory[];
  theme?: 'dark' | 'light';
}

export default function FAQ({ faqs, theme = 'dark' }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggleQuestion = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === key ? null : key);
  };

  const isDark = theme === 'dark';
  const bgClass = isDark ? 'bg-black/20 backdrop-blur-md' : 'bg-white';
  const borderClass = isDark ? 'border-white/10' : 'border-gray-200';
  const textClass = isDark ? 'text-white' : 'text-natural-charcoal-800';
  const textSecondaryClass = isDark ? 'text-white/80' : 'text-natural-charcoal-600';
  const hoverClass = isDark ? 'hover:bg-black/30' : 'hover:bg-gray-50';

  return (
    <div className="space-y-8">
      {faqs.map((category, catIndex) => (
        <div key={catIndex}>
          <h3 className={`text-2xl font-bold ${textClass} mb-6`}>
            {category.category}
          </h3>
          <div className="space-y-4">
            {category.questions.map((faq, qIndex) => {
              const key = `${catIndex}-${qIndex}`;
              const isOpen = openIndex === key;
              
              return (
                <div
                  key={qIndex}
                  className={`${bgClass} border ${borderClass} rounded-2xl overflow-hidden transition-all`}
                >
                  <button
                    onClick={() => toggleQuestion(catIndex, qIndex)}
                    className={`w-full px-6 py-4 flex items-center justify-between ${hoverClass} transition-colors`}
                  >
                    <span className={`font-semibold ${textClass} text-left`}>
                      {faq.q}
                    </span>
                    <i
                      className={`ri-arrow-${isOpen ? 'up' : 'down'}-s-line text-xl ${
                        isDark ? 'text-amber-400' : 'text-natural-sage-600'
                      } transition-transform`}
                    ></i>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className={`px-6 pb-4 ${textSecondaryClass} leading-relaxed`}>
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
