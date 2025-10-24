import React, { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import StageRole2 from "./stages/StageRole2";
import StageRole3 from "./stages/StageRole3";
import { useNavigate } from "react-router-dom";
import { Sparkles, Heart, Shield, User, Mail, Lock, ArrowLeft } from "lucide-react";

interface FormData {
  [key: string]: string;
}

const variants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 },
};

const CreateAccount: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<number>(1);
  // Remove role selection for registration, always register as 'user'
  const [formData, setFormData] = useState<FormData>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      // Always register as 'user'
      const dataToSend = { ...formData, role: "user" };
      await axios.post("https://nirvaha-backend.onrender.com/api/auth/register", dataToSend);
      alert("Account created successfully!");
      navigate("/");
    } catch (error: any) {
      alert(
        error?.response?.data?.error ||
          error?.response?.data?.message ||
          "Registration failed."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          {/* Left Side - Registration Form */}
          <div className="lg:w-1/2 flex items-center justify-center p-8">
            <div className="w-full max-w-md">
              {/* Logo and Title */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Sparkles className="h-8 w-8 text-emerald-500 animate-pulse" />
                  <span className="text-emerald-600 font-semibold tracking-wide">SACRED REGISTRATION</span>
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-emerald-800 to-teal-800 bg-clip-text text-transparent mb-2">
                  Create Account
                </h1>
                <p className="text-gray-600">Begin your spiritual journey</p>
              </div>

              {/* Progress Steps */}
              <div className="flex justify-between mb-8 w-full max-w-xs mx-auto">
                {["Details", "Password"].map((label, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div
                      className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 ${
                        step >= index + 1
                          ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <p className="text-xs mt-2 text-gray-700">{label}</p>
                  </div>
                ))}
              </div>

              {/* Registration Form */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    variants={variants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <StageRole2
                      formData={formData}
                      handleChange={handleChange}
                      nextStep={nextStep}
                      setFormData={setFormData}
                    />
                  </motion.div>
                )}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    variants={variants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <StageRole3
                      formData={formData}
                      handleChange={handleChange}
                      prevStep={prevStep}
                      handleSubmit={handleSubmit}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Back to Login Link */}
              <div className="text-center mt-8">
                <p className="text-gray-600">
                  Already have an account?{" "}
                  <button
                    onClick={() => navigate("/")}
                    className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
                  >
                    Sign In
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Beautiful Image Section */}
          <div className="lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800">
            {/* Decorative Elements */}
            <div className="absolute inset-0">
              <div className="absolute top-20 left-20 w-32 h-32 bg-emerald-300/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute top-40 right-32 w-24 h-24 bg-teal-300/25 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
              <div className="absolute bottom-32 left-1/3 w-28 h-28 bg-cyan-300/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
            </div>

            {/* Floating Spiritual Elements */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-32 left-16 w-3 h-3 bg-emerald-300/40 rounded-full animate-ping"></div>
              <div className="absolute top-48 right-24 w-4 h-4 bg-teal-300/30 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
              <div className="absolute bottom-40 left-1/3 w-2 h-2 bg-cyan-300/50 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
              <div className="absolute top-1/2 right-1/4 w-5 h-5 bg-emerald-200/25 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center items-center text-white p-8 lg:p-12 text-center h-full">
              <div className="mb-8">
                <User className="h-16 w-16 text-emerald-300 mx-auto mb-4 animate-pulse" />
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-white via-emerald-100 to-teal-200 bg-clip-text text-transparent">
                  Join Our Sacred Community
                </h2>
                <p className="text-lg lg:text-xl text-emerald-100 max-w-md">
                  Start your journey to inner peace and spiritual wellness with thousands of like-minded souls
                </p>
              </div>

              {/* Feature Cards */}
              <div className="grid grid-cols-2 gap-4 max-w-md">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <Mail className="h-6 w-6 lg:h-8 lg:w-8 text-emerald-300 mx-auto mb-2" />
                  <h3 className="font-semibold text-sm mb-1">Easy Setup</h3>
                  <p className="text-xs text-emerald-100">Quick registration process</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <Lock className="h-6 w-6 lg:h-8 lg:w-8 text-teal-300 mx-auto mb-2" />
                  <h3 className="font-semibold text-sm mb-1">Secure</h3>
                  <p className="text-xs text-teal-100">Your data is protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
