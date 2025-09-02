import React, { useEffect, useState } from "react";
import { ArrowRight, Play, Star, Award, CheckCircle, Users } from "lucide-react";
import { motion, AnimatePresence, Easing } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

import AnimatedWords from "./AnimatedWords";
const fadeIn = (direction: "left" | "right" | "up" = "up", delay = 0) => {
  const distance = 80;
  return {
    hidden: {
      opacity: 0,
      x: direction === "left" ? -distance : direction === "right" ? distance : 0,
      y: direction === "up" ? distance : 0,
    },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.8, delay, ease: [0.42, 0, 0.58, 1] as Easing },
    },
  };
};

const Hero: React.FC = () => {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setShouldAnimate(true), 5600);
    return () => clearTimeout(timer);
  }, []);

  const handleJourneyClick = () => {
    if (!user) navigate("/login");
    else navigate("/personalized-sessions");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-emerald-50 pt-0">
      {/* Floating gradient blobs */}
      <motion.div
        className="hidden sm:block absolute top-20 left-10 w-24 h-24 bg-gradient-to-br from-teal-200 to-transparent rounded-full opacity-50"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="hidden sm:block absolute bottom-32 right-16 w-32 h-32 bg-gradient-to-br from-emerald-200 to-transparent rounded-full opacity-40"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={fadeIn("left", 0.2)}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            {/* Trust Badge */}
            <motion.div
              variants={fadeIn("up", 0.3)}
              className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 mb-6 shadow-sm"
            >
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="text-sm font-medium text-slate-700">Trusted by 1,000+ Users</span>
              <Award className="h-4 w-4 text-emerald-600" />
            </motion.div>


            {/* Heading */}
            <div className="mb-2 mt-2">
              <div className="flex flex-row gap-x-2 justify-start min-h-[3.5rem] md:min-h-[4.5rem]">
                <span className="text-4xl lg:text-6xl font-bold text-slate-900 whitespace-nowrap flex items-baseline">Harmony of</span>
                <span className="ml-2 flex items-baseline" style={{ lineHeight: 1 }}><AnimatedWords /></span>
              </div>
            </div>

            {/* Subtitle */}
            <motion.p
              variants={fadeIn("up", 0.4)}
              className="text-lg text-slate-600 mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Blending Ancient Wisdom with Modern Science for Complete Mental Wellness
            </motion.p>

            {/* Features */}
            <motion.div
              variants={fadeIn("up", 0.5)}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"
            >
              {[
                "AI-Powered Emotional Healing",
                "Ancient Wisdom Integration",
                "Real-time Mood Detection",
                "24/7 Emergency Support",
              ].map((feature, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                  <span className="text-slate-700 font-medium">{feature}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeIn("up", 0.6)}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <button
                onClick={handleJourneyClick}
                className="group bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Start Your Healing Journey</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group bg-white text-slate-700 px-8 py-4 rounded-full font-semibold border-2 border-slate-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300 flex items-center space-x-2">
                <Play className="h-5 w-5 text-emerald-600" />
                <span>Watch Demo</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Visual: Infinite Image Scrolling Animation */}
          <motion.div
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            className="relative flex items-center justify-center w-full h-full"
          >
            <style>{`
          @keyframes scroll-right {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .infinite-scroll { animation: scroll-right 20s linear infinite; }
          .scroll-container {
            mask: linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%);
            -webkit-mask: linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%);
          }
          .image-item { transition: transform 0.3s ease, filter 0.3s ease; }
          .image-item:hover { transform: scale(1.05); filter: brightness(1.1); }
        `}</style>
            <div className="w-full flex items-center justify-center py-8">
              <div className="scroll-container w-full max-w-2xl md:max-w-3xl lg:max-w-4xl">
                <div className="infinite-scroll flex gap-6 w-max">
                  {[
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0-kBDVIdLwto-2n__hP6fP6i_M06c9cTLkmR_kr6fAEQ0KrvRzQgNW3h8onPQ_4X-n1M&usqp=CAU", // meditating woman (vector)
                    "https://thumbs.dreamstime.com/z/watercolor-meditation-mindfulness-lifestyle-concept-art-spiritual-awareness-mental-soul-health-self-care-healthy-habit-relief-272517331.jpg", // watercolor meditation
                    "https://www.mindful.org/content/uploads/This-is-why-we-practice-mindfulness-meditation.jpg", // colorful mind spiral
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThPbmVw6W66-Gc8cok-ixz-gyJLaBxJDEa5KBkpKP21wYA975-JVz7dFbyEGyFjLST9O0&usqp=CAU", // chakra silhouette
                  ].map((image, index) => (
                    <div
                      key={index}
                      className="image-item flex-shrink-0 w-40 h-40 md:w-56 md:h-56 lg:w-72 lg:h-72 rounded-xl overflow-hidden shadow-2xl"
                    >
                      <img
                        src={image}
                        alt={`Gallery image ${(index % 8) + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

  );
};

export default Hero;
