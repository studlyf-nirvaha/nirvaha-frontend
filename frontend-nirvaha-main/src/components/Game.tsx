import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { HeartPulse, Sparkles } from "lucide-react"; // example icons

const Game: React.FC = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2 });

  const handlePlayGames = () => {
    navigate("/game");
  };

  return (
    <section
      id="gamification"
      className="py-20 bg-gradient-to-br from-emerald-50 via-teal-50 to-white"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -100, rotate: -5 }}
            animate={
              isInView
                ? { opacity: 1, x: 0, rotate: 0 }
                : { opacity: 0, x: -100, rotate: -5 }
            }
            transition={{
              duration: 0.8,
              type: "spring",
              stiffness: 120,
              damping: 10,
            }}
          >
            {/* Icons with theme colors */}
            <div className="flex justify-center gap-6 mb-6">
              <HeartPulse className="w-12 h-12 text-emerald-600" />
              <Sparkles className="w-12 h-12 text-teal-500" />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Interactive Experiences
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
              Immerse yourself in two unique digital experiences designed to
              engage your senses and creativity. From mesmerizing animations to
              artistic expression, discover new ways to connect with technology.
            </p>

            <motion.button
              onClick={handlePlayGames}
              className="px-6 py-3 text-lg font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-lg"
              whileHover={{ scale: 1.1, rotate: 2 }}
              whileTap={{ scale: 0.95, rotate: -2 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              Play Games
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Game;
