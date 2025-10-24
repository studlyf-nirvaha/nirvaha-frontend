import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import axios from "axios";
import {
  CheckCircle,
  Mail,
  Phone,
  Send,
  Clock,
  Globe,
  Heart,
  Calendar,
} from "lucide-react";
import { BACKEND_CONFIG } from "../config/backend";

// Animation variants for elements to fade up and slightly move
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};


// Stagger container for animating children with a delay
const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const Contact = () => {
  
  // Contact form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // InView hooks for each section with triggerOnce set to false for repeated animations
  const [ref1, inView1] = useInView({ triggerOnce: false, threshold: 0.2 });

  // Animation controls for each section
  const controls1 = useAnimation();

  // Effect to trigger animations when sections come into view
  useEffect(() => {
    controls1.start(inView1 ? "visible" : "hidden");
  }, [inView1, controls1]);

  // Contact form handlers
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSubmitError(""); // Clear error when user starts typing
  };
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitError("");
    
    try {
      // Prepare the data for the backend
      const enquiryData = {
        type: 'contact',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message
      };

      // Send to backend
      const response = await axios.post<{ success: boolean; error?: string }>(`${BACKEND_CONFIG.API_BASE_URL}/api/enquiry`, enquiryData);
      
      if (response.data.success) {
        setIsSubmitted(true);
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        setSubmitError(response.data.error || 'Failed to submit enquiry. Please try again.');
      }
    } catch (error: any) {
      console.error('Error submitting enquiry:', error);
      setSubmitError(error.response?.data?.error || 'Failed to submit enquiry. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* ProfessionalPage content at the top */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-200 via-white to-cyan-200 px-4 py-12 pt-24 relative overflow-hidden">
        <motion.div
          ref={ref1}
          initial="hidden"
          animate={controls1}
          variants={staggerContainer} // Apply stagger to the main container
          className="w-full max-w-8xl bg-white/80 rounded-3xl shadow-2xl p-8 md:p-12 flex flex-col items-center relative overflow-hidden border border-emerald-100 z-10 backdrop-blur-xl"
        >
          {/* Section Header */}
          <motion.div variants={fadeUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Start Your Healing
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                {" "}
                Journey
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ready to transform your mental wellness? Get in touch with our
              team or start your personalized journey today.
            </p>
          </motion.div>
          {/* Contact Form */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              variants={fadeUp} // Apply fadeUp to the form div
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-lg border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Get Started Today
              </h3>
              {isSubmitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-green-600 mb-2">
                    Thank You!
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Your enquiry has been submitted successfully! We'll be in touch within 24 hours to begin your wellness journey.
                  </p>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                    <h3 className="font-semibold text-emerald-800 mb-2">What happens next?</h3>
                    <ul className="text-emerald-700 text-sm space-y-1">
                      <li>• Our wellness team will review your enquiry</li>
                      <li>• We'll contact you within 24 hours</li>
                      <li>• We'll discuss your wellness goals and create a personalized plan</li>
                      <li>• You'll receive guidance on next steps</li>
                    </ul>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div
                    variants={staggerContainer}
                    className="grid sm:grid-cols-2 gap-4"
                  >
                    <motion.div variants={fadeUp}>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                        placeholder="Your full name"
                      />
                    </motion.div>
                    <motion.div variants={fadeUp}>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                        placeholder="your@email.com"
                      />
                    </motion.div>
                  </motion.div>
                  <motion.div
                    variants={staggerContainer}
                    className="grid sm:grid-cols-2 gap-4"
                  >
                    <motion.div variants={fadeUp}>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                        placeholder="(555) 123-4567"
                      />
                    </motion.div>
                    <motion.div variants={fadeUp}>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        I'm Interested In *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Select an option</option>
                        <option value="personal">Personal Wellness</option>
                        <option value="therapy">Teletherapy Services</option>
                        <option value="corporate">Corporate Wellness</option>
                        <option value="certification">
                          Certification Programs
                        </option>
                        <option value="partnership">
                          Partnership Opportunities
                        </option>
                      </select>
                    </motion.div>
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Tell Us About Your Goals
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 resize-none"
                      placeholder="Share what you're hoping to achieve with your wellness journey..."
                    ></textarea>
                  </motion.div>
                  {/* Error Message */}
                  {submitError && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-50 border border-red-200 rounded-xl p-4"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">!</span>
                        </div>
                        <p className="text-red-700 font-medium">{submitError}</p>
                      </div>
                    </motion.div>
                  )}
                  
                  <motion.button
                    variants={fadeUp}
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: isLoading ? 1 : 1.05 }}
                    whileTap={{ scale: isLoading ? 1 : 0.95 }}
                    className={`w-full py-4 rounded-lg font-semibold hover:shadow-lg transform transition-all duration-200 flex items-center justify-center space-x-2 ${
                      isLoading 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 hover:scale-105'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Begin My Journey</span>
                        <Send className="h-5 w-5" />
                      </>
                    )}
                  </motion.button>
                  <motion.p
                    variants={fadeUp}
                    className="text-xs text-gray-600 mt-4"
                  >
                    By submitting this form, you agree to our privacy policy and
                    terms of service. Your information is protected and will
                    never be shared.
                  </motion.p>
                </form>
              )}
            </motion.div>
            {/* Contact Information */}
            <motion.div
              variants={fadeUp} // Apply fadeUp to the contact info div
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Multiple Ways to Connect
              </h3>
              {/* Contact Methods */}
              <motion.div variants={staggerContainer} className="space-y-6 mb-8">
                <motion.div
                  variants={fadeUp}
                  className="flex items-start space-x-4 p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-100"
                >
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Emergency Support
                    </h4>
                    <p className="text-gray-700 font-medium">7780754541</p>
                    <p className="text-sm text-red-600">
                      Available 24/7 for crisis situations
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  variants={fadeUp}
                  className="flex items-start space-x-4 p-4 bg-gradient-to-r from-emerald-50 to-cyan-50 rounded-xl border border-emerald-100"
                >
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      General Inquiries
                    </h4>
                    <p className="text-gray-700 font-medium">nirvaha6@gmail.com</p>
                    <p className="text-sm text-gray-600">
                      Response within 4 hours
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  variants={fadeUp}
                  className="flex items-start space-x-4 p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl border border-teal-100"
                >
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="h-5 w-5 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Global Headquarters
                    </h4>
                    <p className="text-gray-700">Hyderabad, India</p>
                    <p className="text-sm text-gray-600">
                      Serving 2+ countries worldwide
                    </p>
                  </div>
                </motion.div>
              </motion.div>
              {/* Quick Actions */}
              <motion.div variants={staggerContainer} className="space-y-4">
                <h4 className="font-semibold text-gray-900">Quick Actions</h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  <motion.button
                    variants={fadeUp}
                    className="p-4 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200 text-left"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span>Book Session</span>
                      <Calendar className="h-5 w-5" />
                    </div>
                    <p className="text-sm opacity-90">
                      Schedule with a therapist
                    </p>
                  </motion.button>
                  <motion.button
                    variants={fadeUp}
                    className="p-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200 text-left"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span>Join Waitlist</span>
                      <Clock className="h-5 w-5" />
                    </div>
                    <p className="text-sm opacity-90">
                      Early access to new features
                    </p>
                  </motion.button>
                </div>
              </motion.div>
              {/* Trust Indicators */}
              <motion.div
                variants={fadeUp}
                className="mt-8 p-6 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100"
              >
                <div className="flex items-center space-x-2 mb-4">
                  <Heart className="h-5 w-5 text-red-500" />
                  <span className="font-semibold text-gray-900">
                    Trusted by Thousands
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="font-bold text-gray-900">4.9/5</div>
                    <div className="text-xs text-gray-600">User Rating</div>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">10K+</div>
                    <div className="text-xs text-gray-600">Active Users</div>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">99.9%</div>
                    <div className="text-xs text-gray-600">Uptime</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Contact;