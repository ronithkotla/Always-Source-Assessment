import { Button } from "@/components/ui/button";
import { CheckCircle, FileCheck, BarChart3, Users, Presentation, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

interface BenefitsSectionProps {
  onCtaClick: () => void;
}

export const BenefitsSection = ({ onCtaClick }: BenefitsSectionProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById("benefits-section");
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const benefits = [
    {
      text: "Comprehensive AI Assessment",
      icon: BarChart3,
      description: "360-degree evaluation of your organization's AI maturity level",
      detail: "Gap analysis • Risk evaluation • Technology audit",
      color: "from-blue-500 to-cyan-500"
    },
    {
      text: "Strategic Roadmap & Report", 
      icon: FileCheck,
      description: "Detailed implementation blueprint with prioritized action items",
      detail: "Timelines • Budget estimates • Success metrics",
      color: "from-emerald-500 to-teal-500"
    },
    {
      text: "Executive Leadership Presentation",
      icon: Presentation,
      description: "Board-ready presentation with ROI projections and strategic insights",
      detail: "C-suite focused • Investment justification • Market positioning",
      color: "from-violet-500 to-purple-500"
    },
    {
      text: "30-Day Team Transformation Program",
      icon: Users,
      description: "Hands-on AI literacy training designed for immediate application",
      detail: "Practical workshops • Tool training • Change management",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section 
      id="benefits-section"
      className="relative py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-200/30 to-cyan-200/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              Complete AI Transformation Package
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              What's Included in Your{" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
                AI Readiness Assessment
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive solution designed to accelerate your organization's AI adoption with measurable results
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index}
                  className={`group relative ${
                    isVisible ? 'animate-slide-in-left' : 'opacity-0'
                  }`}
                  style={{ 
                    animationDelay: `${index * 150}ms`,
                    animationFillMode: 'both'
                  }}
                >
                  {/* Main card */}
                  <div className="relative p-8 bg-white/80 backdrop-blur-sm rounded-3xl border border-white/50 transition-all duration-500 hover:bg-white/90 hover:scale-105 hover:z-10" style={{
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                    borderRadius: '1.5rem'
                  }}>
                    
                    {/* Gradient border effect */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${benefit.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} style={{borderRadius: '1.5rem'}}>
                      <div className="absolute inset-0.5 bg-white" style={{borderRadius: '1.375rem'}}></div>
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      {/* Header section */}
                      <div className="flex items-center gap-4 mb-6">
                        <div className={`w-14 h-14 bg-gradient-to-r ${benefit.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent className="w-7 h-7 text-white" />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1 group-hover:text-gray-800 transition-colors">
                            {benefit.text}
                          </h3>
                          <div className={`h-1 w-16 bg-gradient-to-r ${benefit.color} rounded-full group-hover:w-24 transition-all duration-300`}></div>
                        </div>
                        
                        <CheckCircle className={`w-8 h-8 text-emerald-500 group-hover:scale-125 transition-transform duration-300 opacity-0 group-hover:opacity-100`} />
                      </div>
                      
                      {/* Description */}
                      <p className="text-gray-700 text-base leading-relaxed mb-4 font-medium">
                        {benefit.description}
                      </p>
                      
                      {/* Detail tags */}
                      <div className="flex flex-wrap gap-2">
                        {benefit.detail.split(' • ').map((tag, tagIndex) => (
                          <span 
                            key={tagIndex}
                            className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full border border-gray-200 group-hover:bg-gray-50 transition-colors duration-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Decorative gradient overlay */}
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 -translate-y-8 translate-x-8`} style={{
                      borderRadius: '50%',
                      filter: 'blur(2rem)'
                    }}></div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Call to action section */}
          <div className={`text-center mt-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '800ms', animationFillMode: 'both' }}>
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 max-w-2xl mx-auto shadow-lg border border-white/50">
              <div className="mb-6">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  Ready to Lead the AI Revolution?
                </h3>
                <p className="text-gray-600 text-lg">
                  Join forward-thinking organizations already transforming their operations with AI
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold"
                  size="lg"
                  onClick={onCtaClick}
                >
                  Start Your AI Journey Today
                </Button>
                
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <div className="flex -space-x-1">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full border-2 border-white"></div>
                    <div className="w-6 h-6 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full border-2 border-white"></div>
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full border-2 border-white"></div>
                  </div>
                  <span>Trusted by 500+ companies</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};