import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Brain,
  Heart,
  Users,
  Play,
  BookOpen,
  Video,
  Headphones,
  Calendar,
  Star
} from "lucide-react";

const NirvahaOTT = () => {
  const ottContent = [
    {
      category: "Mental Wellness",
      icon: Brain,
      color: "from-emerald-500 to-teal-500",
      bgColor: "from-emerald-50 to-teal-50",
      borderColor: "border-emerald-200",
      content: [
        {
          title: "Mindfulness Mastery",
          type: "Video Series",
          duration: "45 min",
          rating: 4.9,
          description: "Complete guide to mindfulness practices and meditation techniques"
        },
        {
          title: "Stress Management Toolkit",
          type: "Interactive Course",
          duration: "2 hours",
          rating: 4.8,
          description: "Practical strategies for managing stress and building resilience"
        },
        {
          title: "Anxiety Relief Sessions",
          type: "Audio Series",
          duration: "30 min",
          rating: 4.9,
          description: "Guided sessions to help manage anxiety and panic attacks"
        }
      ]
    },
    {
      category: "Personal Wellness",
      icon: Heart,
      color: "from-teal-500 to-cyan-500",
      bgColor: "from-teal-50 to-cyan-50",
      borderColor: "border-teal-200",
      content: [
        {
          title: "Sleep Optimization",
          type: "Video Course",
          duration: "1.5 hours",
          rating: 4.7,
          description: "Science-based techniques for better sleep and rest"
        },
        {
          title: "Nutrition for Mental Health",
          type: "Interactive Guide",
          duration: "1 hour",
          rating: 4.8,
          description: "How nutrition affects your mental wellbeing"
        },
        {
          title: "Daily Wellness Routines",
          type: "Audio Collection",
          duration: "20 min",
          rating: 4.9,
          description: "Morning and evening routines for optimal wellness"
        }
      ]
    },
    {
      category: "Professional Development",
      icon: Users,
      color: "from-cyan-500 to-emerald-500",
      bgColor: "from-cyan-50 to-emerald-50",
      borderColor: "border-cyan-200",
      content: [
        {
          title: "Workplace Wellness",
          type: "Video Series",
          duration: "3 hours",
          rating: 4.8,
          description: "Building healthy work environments and managing work stress"
        },
        {
          title: "Leadership & Mental Health",
          type: "Interactive Course",
          duration: "2.5 hours",
          rating: 4.9,
          description: "Leading with empathy and supporting team mental health"
        },
        {
          title: "Burnout Prevention",
          type: "Audio Guide",
          duration: "40 min",
          rating: 4.7,
          description: "Recognizing and preventing professional burnout"
        }
      ]
    }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-teal-200/30 to-cyan-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-emerald-200/20 to-cyan-200/20 rounded-full blur-3xl"></div>
      </div>
      
      {/* Floating Spiritual Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-4 h-4 bg-emerald-300/25 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-32 w-6 h-6 bg-teal-300/20 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-1/3 w-3 h-3 bg-cyan-300/30 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-20 w-5 h-5 bg-emerald-200/20 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute bottom-20 right-1/4 w-4 h-4 bg-teal-200/25 rounded-full animate-bounce" style={{animationDelay: '1.5s'}}></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="w-3 h-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mr-3 animate-pulse"></div>
            <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 px-6 py-2 text-sm font-semibold shadow-lg">
              Nirvaha OTT
            </Badge>
            <div className="w-3 h-3 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full ml-3 animate-pulse"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-6 leading-tight">
            NIRVAHA OTT
          </h2>
          
          <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 via-emerald-800 to-teal-800 bg-clip-text text-transparent mb-6">
            Wellness Content Library
          </h3>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Access curated mental wellness and personal development content designed to support your journey
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {ottContent.map((category, categoryIndex) => (
            <Card key={categoryIndex} className={`shadow-2xl hover:shadow-3xl transition-all duration-500 group bg-gradient-to-br ${category.bgColor} border-2 ${category.borderColor} hover:scale-105 hover:-translate-y-2 relative overflow-hidden`}>
              {/* Decorative background pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/10 to-transparent rounded-full translate-y-12 -translate-x-12"></div>
              
              <CardHeader className="text-center pb-6 relative z-10">
                <div className={`w-20 h-20 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                  <category.icon className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-2xl font-black text-gray-800 group-hover:text-gray-900 transition-colors">
                  {category.category}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-6 relative z-10">
                {category.content.map((item, itemIndex) => (
                  <div key={itemIndex} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/95 hover:shadow-lg transition-all duration-300 group/item border border-white/50">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="font-bold text-gray-800 group-hover/item:text-gray-900 transition-colors text-lg leading-tight">
                        {item.title}
                      </h4>
                      <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-1 rounded-full">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-bold text-yellow-700">{item.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6 mb-4">
                      <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
                        {item.type.includes('Video') && <Video className="h-4 w-4 text-blue-500" />}
                        {item.type.includes('Audio') && <Headphones className="h-4 w-4 text-green-500" />}
                        {item.type.includes('Interactive') && <BookOpen className="h-4 w-4 text-purple-500" />}
                        <span className="text-sm font-medium text-gray-700">{item.type}</span>
                      </div>
                      <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">{item.duration}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">{item.description}</p>
                    
                    <Button 
                      size="lg" 
                      className={`w-full bg-gradient-to-r ${category.color} hover:opacity-90 text-white border-0 font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
                    >
                      <Play className="h-5 w-5 mr-2" />
                      Start Learning
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* OTT Features */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
              <Play className="h-10 w-10 text-white" />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors">On-Demand Access</h4>
            <p className="text-gray-600 text-lg leading-relaxed">Learn at your own pace with 24/7 access to all content</p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
              <BookOpen className="h-10 w-10 text-white" />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-teal-600 transition-colors">Expert-Curated</h4>
            <p className="text-gray-600 text-lg leading-relaxed">Content created by certified wellness professionals and therapists</p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
              <Headphones className="h-10 w-10 text-white" />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-cyan-600 transition-colors">Multi-Format</h4>
            <p className="text-gray-600 text-lg leading-relaxed">Videos, audio guides, and interactive courses for every learning style</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NirvahaOTT;
