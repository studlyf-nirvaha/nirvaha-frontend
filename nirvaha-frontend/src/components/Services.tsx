import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Music, Palette, Zap, Sparkles, Heart, Shield, Leaf, Moon, Sun } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Services: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  if (!user) return null;

  const services = [
    {
      icon: Brain,
      title: "Interactive AI Guidance",
      description:
        "Divine wisdom meets modern therapy - your spiritual companion for emotional healing",
      features: [
        "Intuitive mood detection",
        "Personalized support alerts",
        "Enlightened guidance",
      ],
      color: "from-emerald-500 via-teal-500 to-cyan-500",
      spiritualElement: "🧘‍♀️",
    },
    {
      icon: Palette,
      title: "Creative Soul Expression",
      description:
        "Channel your emotions through mindful creative practices and spiritual art",
      features: ["Therapeutic haiku writing", "Meditative calligraphy", "Soul storytelling"], 
      color: "from-teal-500 via-emerald-600 to-cyan-500",
      spiritualElement: "🎨",
    },
    {
      icon: Music,
      title: "Healing Frequencies",
      description:
        "Ancient sound healing meets modern science for deep spiritual restoration",
      features: ["432Hz harmonic tones", "Guided meditation", "Restorative sleep enhancement"],
      color: "from-cyan-400 via-teal-500 to-emerald-600",
      spiritualElement: "🎵",
    },
    {
      icon: Zap,
      title: "Energy Awakening",
      description: "Ancient energy practices for modern spiritual awakening and balance",
      features: ["Flowing energy work", "Conscious breathing", "Chakra alignment"],
      color: "from-emerald-400 via-teal-500 to-cyan-500",
      spiritualElement: "⚡",
    },
  ];

  const featuresList = [
    { icon: "💬", title: "ZenChat", desc: "Interactive AI companion for spiritual healing and emotional support.", path: "/zenchat", spiritualElement: "✨" },
    { icon: "🧘‍♂️", title: "Guided Meditation", desc: "Mindful meditation sessions for spiritual awakening and inner peace.", path: "/guided-meditation", spiritualElement: "🕉️" },
    { icon: "🎵", title: "Sound Healing", desc: "Ancient healing frequencies and therapeutic soundscapes for spiritual restoration.", path: "/sound-healing", spiritualElement: "🎶" },
    { icon: "🛒", title: "Wellness Marketplace", desc: "Discover spiritual wellness products and holistic services.", path: "/marketplace", spiritualElement: "🛍️" },
    { icon: "💬", title: "Discussion Rooms", desc: "Join mindful community circles for spiritual discussions and support.", path: "/discussion-rooms", spiritualElement: "💭" },
    { icon: "🎉", title: "Wellness Events", desc: "Participate in spiritual workshops and transformative gatherings.", path: "/events", spiritualElement: "🌟" },
    { icon: "🧑‍💼", title: "Personalized Sessions", desc: "Book one-on-one spiritual guidance sessions tailored to your journey.", path: "/sessions", spiritualElement: "👤" },
  ];

  const handleServiceClick = (e: React.MouseEvent, path?: string) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
    } else if (path) {
      navigate(path);
    }
  };

  return (
    <section id="services" className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50/30 to-cyan-50/30 py-20 lg:py-32">
      {/* Floating Spiritual Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-4 h-4 bg-emerald-300/25 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-teal-300/20 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-cyan-300/30 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-1/3 w-5 h-5 bg-emerald-200/20 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute bottom-20 right-10 w-4 h-4 bg-teal-200/25 rounded-full animate-bounce" style={{animationDelay: '1.5s'}}></div>
      </div>

      {/* Mystical Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/4 to-transparent transform -skew-y-1"></div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="h-8 w-8 text-emerald-500 animate-pulse" />
            <span className="text-emerald-600 font-semibold tracking-wide">DIVINE SERVICES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Interactive Wellness{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Experience the perfect blend of ancient spiritual wisdom and modern healing technology, 
            tailored to your transformative journey of growth.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 14,
                mass: 0.5,
                delay: index * 0.1
              }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.97 }}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-emerald-200/50 border border-white/20 transition-all duration-300 text-left hover:bg-white/90"
              onClick={(e) => handleServiceClick(e)}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl">{service.spiritualElement}</div>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center space-x-2 text-sm"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.button>
          ))}
        </div>

        {/* Features List */}
        <div className="mt-16">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Heart className="h-6 w-6 text-emerald-500" />
              <span className="text-emerald-600 font-semibold tracking-wide">DIVINE FEATURES</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              Explore Your Spiritual Journey
            </h3>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresList.map((feature, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.15 },
                }}
                whileTap={{ scale: 0.97 }}
                className="relative p-[1px] rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 shadow-lg hover:shadow-emerald-300/40 transition-shadow duration-150"
                onClick={(e) => handleServiceClick(e, feature.path)}
              >
                <div className="bg-white/90 backdrop-blur-lg rounded-2xl p-6 flex flex-col items-center h-full hover:bg-white/95 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 text-white text-3xl shadow-lg transition-transform duration-150 group-hover:scale-110">
                      {feature.icon}
                    </div>
                    <div className="text-2xl">{feature.spiritualElement}</div>
                  </div>
                  <h4 className="font-semibold text-slate-900 text-lg mb-2 text-center">
                    {feature.title}
                  </h4>
                  <p className="text-slate-600 text-center text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
