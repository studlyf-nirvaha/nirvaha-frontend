import React, { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { Calendar, CheckCircle, Users, UserCheck, MessageCircle, Heart, Star, Clock, Shield, Phone, Mail, MapPin, ExternalLink, ArrowRight, Zap, User, BookOpen, MessageSquare } from 'lucide-react';

// User profile data (you can replace this with your actual information)
const userProfile = {
  name: 'Your Name',
  specialization: 'Mental Health Companion & Peer Support',
  experience: '5+ years',
  rating: 4.9,
  availability: 'Mon-Sun, Flexible Hours',
  image: '👨‍💼',
  description: 'Certified mental health advocate and peer support specialist with expertise in anxiety, depression, stress management, and emotional wellness. Passionate about helping others find inner peace and build resilience.',
  verified: true,
  interests: ['Anxiety Support', 'Depression Help', 'Stress Management', 'Mindfulness', 'Emotional Wellness', 'Peer Support'],
  qualifications: ['Mental Health First Aid', 'Peer Support Certification', 'Crisis Intervention Training'],
  languages: ['English', 'Hindi', 'Regional Languages'],
  sessionTypes: ['One-on-One Support', 'Group Sessions', 'Crisis Support', 'Wellness Coaching']
};

const PersonalizedSessions = () => {
  const [verifiedCompanions, setVerifiedCompanions] = useState<any[]>([]);
  const [collaboratingDoctors, setCollaboratingDoctors] = useState<any[]>([]);
  useEffect(() => {
    axios.get('http://localhost:5000/api/companions')
      .then(res => setVerifiedCompanions(res.data))
      .catch(() => setVerifiedCompanions([]));
    axios.get('http://localhost:5000/api/doctors')
      .then(res => setCollaboratingDoctors(res.data))
      .catch(() => setCollaboratingDoctors([]));
  }, []);
  const [selectedMode, setSelectedMode] = useState<'therapy' | 'companion'>('companion');
  const [selectedCompanion, setSelectedCompanion] = useState<number | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showExpertsOnly, setShowExpertsOnly] = useState(false);

  const handleWhatsAppRedirect = (doctor: any) => {
    const message = `Hello Dr. ${doctor.name}! I'm interested in booking a consultation session with you. I found your profile on Nirvaha and would like to discuss my mental health concerns. Could you please provide more information about your consultation process and available time slots? Thank you!`;
    
    const whatsappUrl = `https://wa.me/${doctor.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleExploreCompanions = () => {
    setShowExpertsOnly(true);
  };

  const handleBackToMain = () => {
    setShowExpertsOnly(false);
  };

  // If showing experts only, render just that section
  if (showExpertsOnly) {
    return (
      <section className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-100 px-4 py-12 pt-24">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <div className="mb-8">
            <button
              onClick={handleBackToMain}
              className="flex items-center gap-2 text-teal-600 hover:text-teal-700 font-semibold transition-colors"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
              Back to Main Menu
            </button>
          </div>

          {/* Verified Companions Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-teal-100">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Verified Peer Companions</h2>
              <p className="text-gray-600">Connect directly with verified peer companions via WhatsApp for support</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {verifiedCompanions.map((companion) => (
                <div key={companion._id || companion.id} className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-6 border border-teal-200 hover:shadow-lg transition-all duration-300">
                  {/* Companion Header */}
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-3">{companion.image}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{companion.name}</h3>
                    <p className="text-teal-600 font-semibold text-sm mb-2">{companion.specialization || companion.gender}</p>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium text-yellow-700">{companion.rating || ''}</span>
                    </div>
                  </div>

                  {/* Companion Details */}
                  <div className="space-y-3 mb-6">
                    {companion.location && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 text-teal-400" />
                        <span>{companion.location}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-teal-400" />
                      <span>{companion.availability}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <BookOpen className="w-4 h-4 text-teal-400" />
                      <span>Experience: {companion.experience}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-6 leading-relaxed">{companion.description}</p>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    {companion.whatsapp && (
                      <a
                        href={`https://wa.me/${companion.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:from-teal-600 hover:to-emerald-700 transition-all duration-200 flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Chat on WhatsApp
                      </a>
                    )}
                    <div className="flex gap-2">
                      <button className="flex-1 bg-teal-100 text-teal-700 py-2 rounded-lg font-medium hover:bg-teal-200 transition-colors flex items-center justify-center gap-2">
                        <Phone className="w-4 h-4" />
                        Call
                      </button>
                      <button className="flex-1 bg-emerald-100 text-emerald-700 py-2 rounded-lg font-medium hover:bg-emerald-200 transition-colors flex items-center justify-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Main component view
  return (
    <section className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-100 px-4 py-12 pt-24">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Personalized Mental Health Sessions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose between professional therapy sessions or peer companion support. 
            Get personalized care tailored to your mental health journey.
          </p>
        </div>

        {/* Mode Selection Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Therapy Sessions - Coming Soon */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-teal-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-r from-orange-400 to-red-500 text-white px-4 py-2 rounded-bl-2xl text-sm font-semibold">
              Coming Soon
            </div>
            
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserCheck className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Professional Therapy Sessions</h3>
              <p className="text-gray-600">One-on-one sessions with certified mental health professionals</p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="w-5 h-5 text-teal-500" />
                <span>Licensed psychologists and therapists</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="w-5 h-5 text-teal-500" />
                <span>Evidence-based treatment approaches</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="w-5 h-5 text-teal-500" />
                <span>Personalized treatment plans</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="w-5 h-5 text-teal-500" />
                <span>Secure and confidential sessions</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-gray-600 mb-3">We're working hard to bring you the best therapy experience</p>
              <button 
                disabled
                className="bg-gray-300 text-gray-500 px-6 py-3 rounded-xl font-semibold cursor-not-allowed"
              >
                Coming Soon
              </button>
            </div>
          </div>

          {/* Companion Mode - Active */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-teal-100">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Peer Companion Support</h3>
              <p className="text-gray-600">Connect with verified peer companions for emotional support</p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="w-5 h-5 text-teal-500" />
                <span>Verified peer companions</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="w-5 h-5 text-teal-500" />
                <span>Flexible scheduling</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="w-5 h-5 text-teal-500" />
                <span>Shared experiences and empathy</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="w-5 h-5 text-teal-500" />
                <span>Affordable peer support</span>
              </div>
            </div>

            <button 
              onClick={handleExploreCompanions}
              className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-3 rounded-xl font-semibold text-lg shadow-lg hover:from-teal-600 hover:to-emerald-700 transition-all duration-200"
            >
              Explore Companions
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-teal-600 to-emerald-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Mental Health Journey?</h3>
            <p className="text-teal-100 mb-6 max-w-2xl mx-auto">
              Whether you choose peer support or professional therapy, we're here to help you find the right path to mental wellness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleExploreCompanions}
                className="bg-white text-teal-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2"
              >
                <Users className="w-5 h-5" />
                Find a Companion
              </button>
              <button className="bg-teal-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-teal-600 transition-colors flex items-center gap-2">
                <ExternalLink className="w-5 h-5" />
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalizedSessions; 