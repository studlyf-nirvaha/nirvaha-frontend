import { useEffect, useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './ui/accordion';

const FAQ = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const faqs = [
    {
      question: "What is Nirvaha?",
      answer: "Nirvaha is a sacred mental wellness platform that connects you with compassionate healers, supportive spiritual communities, and ancient wisdom-based practices. We provide a divine, inclusive space for your spiritual journey with personalized matching through our Harmony Profile system.",
      spiritualElement: "🕉️"
    },
    {
      question: "Which spiritual goals does Nirvaha offer solutions for?",
      answer: "Nirvaha addresses a wide range of spiritual and mental health concerns including anxiety, depression, stress management, relationship healing, trauma recovery, self-love cultivation, emotional regulation, grief processing, and soul growth. Our diverse team of healers specializes in various sacred approaches to meet your unique spiritual needs.",
      spiritualElement: "🌸"
    },
    {
      question: "Why should I join a Nirvaha community?",
      answer: "Our sacred communities provide divine peer support, shared spiritual experiences, and a sense of belonging to something greater. You can connect with kindred spirits facing similar challenges, share your journey anonymously if preferred, receive divine encouragement, and access real-time spiritual support. It's a judgment-free space where you can both give and receive love on your wellness journey.",
      spiritualElement: "✨"
    },
    {
      question: "Are the approaches and techniques backed by ancient wisdom?",
      answer: "Yes, all our therapeutic approaches and mind training techniques are rooted in ancient wisdom and scientifically validated. Our licensed healers use proven methodologies such as Mindfulness-Based Stress Reduction (MBSR), Cognitive Behavioral Therapy (CBT), Dialectical Behavior Therapy (DBT), and other research-supported interventions combined with spiritual practices.",
      spiritualElement: "🌟"
    },
    {
      question: "How does AI-powered therapy work with spiritual healing?",
      answer: "Our AI system combines advanced emotional intelligence with ancient spiritual wisdom to provide personalized guidance. It learns from your spiritual journey patterns and offers insights rooted in both modern psychology and timeless wisdom traditions, creating a unique blend of technology and spirituality.",
      spiritualElement: "🤖"
    },
    {
      question: "Is my spiritual journey kept private and secure?",
      answer: "Absolutely. We maintain the highest standards of privacy and confidentiality for your spiritual journey. All conversations, healing sessions, and community interactions are protected with end-to-end encryption, and you can choose to remain anonymous in our sacred communities.",
      spiritualElement: "🔒"
    }
  ];

  return (
    <section className="relative bg-gradient-to-br from-gray-50 via-emerald-50/20 to-teal-50/20 py-12 sm:py-16 lg:py-32 overflow-hidden">
      {/* Floating Spiritual Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-6 h-6 bg-emerald-300/20 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-32 w-4 h-4 bg-teal-300/30 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-1/3 w-5 h-5 bg-cyan-300/25 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-20 w-3 h-3 bg-emerald-200/40 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-500 animate-pulse" />
            <span className="text-emerald-600 font-semibold tracking-wide text-sm sm:text-base">SACRED WISDOM</span>
            <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-500 animate-pulse" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-emerald-800 to-teal-800 bg-clip-text text-transparent leading-tight px-4">
            Divine Guidance
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 px-4">
            Sacred answers to help you understand your spiritual journey with Nirvaha.
          </p>
        </div>

        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index + 1}`}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-500 group"
                style={{
                  animationDelay: `${index * 150}ms`,
                  animation: isVisible ? 'fadeInUp 0.6s ease-out forwards' : 'none'
                }}
              >
                <AccordionTrigger className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 text-left transition-all duration-300 focus:outline-none group hover:no-underline [&[data-state=open]]:no-underline">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="text-xl sm:text-2xl opacity-60 group-hover:opacity-80 transition-opacity flex-shrink-0">
                      {faq.spiritualElement}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 pr-2 sm:pr-4">
                      {faq.question}
                    </h3>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6">
                  <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className={`text-center mt-12 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="h-6 w-6 text-emerald-500" />
            <p className="text-gray-600 text-lg">
              Still seeking divine guidance? We're here to support your journey.
            </p>
            <Heart className="h-6 w-6 text-emerald-500" />
          </div>
          <button className="bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 hover:from-emerald-500 hover:via-teal-600 hover:to-cyan-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all hover:shadow-xl hover:scale-105 flex items-center gap-3 mx-auto">
            <Sparkles className="h-5 w-5" />
            Connect with Sacred Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
