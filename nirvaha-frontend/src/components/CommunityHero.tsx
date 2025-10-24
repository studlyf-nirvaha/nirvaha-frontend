import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Heart, Shield, MessageCircle, Zap } from "lucide-react";
import Particles from "./Particles";

const CommunityHero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleBeginJourney = () => {
    navigate("/login");
  };

  return (
    <section className="relative overflow-visible bg-black py-24 sm:py-32 lg:py-40">
      <div className="absolute inset-0 h-full w-full pointer-events-auto z-0">
  <Particles
    particleColors={['#ffffff', '#ffffff']}
    particleCount={400}
    particleSpread={5}
    speed={0.13}
    particleBaseSize={100}
    moveParticlesOnHover={true}
    particleHoverFactor={6}
    alphaParticles={true}
    disableRotation={true}
    className="w-full h-full"
  />
   </div>
      {/* Sacred Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-16 left-10 w-6 h-6 bg-emerald-400/20 rounded-full animate-sacred-pulse"></div>
        <div className="absolute bottom-20 right-16 w-8 h-8 bg-teal-300/25 rounded-full animate-spiritual-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/3 w-4 h-4 bg-cyan-400/30 rounded-full animate-sacred-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/3 right-1/4 w-5 h-5 bg-emerald-300/20 rounded-full animate-ping" style={{animationDelay: '3s'}}></div>
        <div className="absolute bottom-1/3 left-1/5 w-3 h-3 bg-teal-400/25 rounded-full animate-bounce" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute top-1/4 left-1/2 w-2 h-2 bg-cyan-300/30 rounded-full animate-quantum-float" style={{animationDelay: '2.5s'}}></div>
        <div className="absolute bottom-1/4 right-1/3 w-4 h-4 bg-emerald-200/20 rounded-full animate-cosmic-drift" style={{animationDelay: '3.5s'}}></div>
      </div>

      {/* Quantum Field Background */}
      <div className="absolute inset-0 quantum-field opacity-30"></div>

      {/* Subtle glow overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      {/* Content container */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <div
            className={`text-white transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="h-6 w-6 text-emerald-300 animate-pulse" />
              <span className="text-emerald-300 font-semibold tracking-wide text-sm">
                SPIRITUAL WELLNESS
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight bg-gradient-to-r from-emerald-50 via-emerald-100 to-teal-200 bg-clip-text text-transparent drop-shadow-[0_2px_6px_rgba(16,185,129,0.2)]">
              Find Peace with AI-Guided Spiritual Healing
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-emerald-100/90 max-w-xl">
              Experience the harmony of ancient mindfulness and modern AI. 
              Nirvaha empowers your mental wellness journey — balancing mind, body, and soul.
            </p>

            {/* Sacred Features */}
            <div className="mt-10 space-y-4">
               <div className="flex items-start gap-4 glass-ethereal rounded-3xl p-6 hover:bg-white/15 transition-all duration-500 group spiritual-aura">
                 <div className="p-3 bg-gradient-to-br from-emerald-500/30 to-emerald-600/40 rounded-2xl flex-shrink-0 group-hover:glow-emerald transition-all duration-300 divine-radiance">
                   <Heart className="h-6 w-6 text-emerald-300" />
                 </div>
                 <p className="text-slate-100 text-base sm:text-lg leading-relaxed">
                   Open your heart. Share emotions freely within a supportive, compassionate AI-guided community.
                 </p>
               </div>

               <div className="flex items-start gap-4 glass-ethereal rounded-3xl p-6 hover:bg-white/15 transition-all duration-500 group spiritual-aura">
                 <div className="p-3 bg-gradient-to-br from-teal-500/30 to-teal-600/40 rounded-2xl flex-shrink-0 group-hover:glow-cyan transition-all duration-300 divine-radiance">
                   <Shield className="h-6 w-6 text-teal-300" />
                 </div>
                 <p className="text-slate-100 text-base sm:text-lg leading-relaxed">
                   Receive intuitive guidance and emotional balance through AI spiritual therapy and mentorship.
                 </p>
               </div>
            </div>

            {/* Sacred Action Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button className="btn-sacred inline-flex items-center justify-center gap-2 text-white px-8 py-4 text-lg">
                <MessageCircle size={22} />
                <span>Join Our Community</span>
              </button>
              <button
                onClick={handleBeginJourney}
                className="btn-spiritual inline-flex items-center justify-center gap-2 text-emerald-700 px-8 py-4 text-lg"
              >
                <Zap size={22} />
                <span>Begin Your Journey</span>
              </button>
            </div>
          </div>

          {/* Image + Mandala */}
          <div
  className={`relative flex justify-center transition-all duration-1000 delay-200 ${
    isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
  }`}
>
  {/* Sacred Glowing Mandala Background */}
  <div className="absolute inset-0 flex justify-center items-center">
    <div className="relative w-[30rem] sm:w-[36rem] lg:w-[42rem] opacity-90 animate-sacred-glow">
      <img
        src="/bgman1.png"
        alt="Sacred Glowing Mandala Background"
        className="w-full h-full object-contain"
      />
    </div>
  </div>

  {/* Sacred Meditation image */}
  <img
    src="/meditation.png"
    alt="Sacred Spiritual Meditation"
    className="relative w-[26rem] sm:w-[32rem] lg:w-[38rem] object-contain drop-shadow-[0_0_40px_rgba(16,185,129,0.3)]"
  />
</div>

        </div>
      </div>
    </section>
  );
};

export default CommunityHero;
