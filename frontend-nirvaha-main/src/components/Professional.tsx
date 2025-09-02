import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Briefcase,
  GraduationCap,
  Award,
  CheckCircle,
  Phone,
} from "lucide-react";

// Animation variants for elements to fade up and slightly move
const fadeUp = {
  hidden: { opacity: 0, y: 50 }, // Start off-screen and invisible
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

// Stagger container for animating children with a delay
const container = {
  hidden: { opacity: 0 }, // Parent container starts invisible
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Apply a stagger delay to direct children of this container
    },
  },
};

const Professional = () => {
  const services = [
    {
      icon: Briefcase,
      title: "Corporate Wellness",
      description: "Comprehensive mental health programs for organizations",
      features: [
        "Employee wellness assessments",
        // "Stress management workshops", // removed as per request
        "Team building through mindfulness",
        // "Executive coaching programs", // removed as per request
      ],
      pricing: "Custom pricing based on company size",
    },
    {
      icon: Phone,
      title: "Teletherapy Services",
      description: "Professional therapy sessions with certified practitioners",
      features: [
        "Licensed therapist matching",
        "Secure video consultations",
        "Progress tracking and notes",
        "Insurance coverage support",
      ],
      pricing: "Starting at $120/session",
    },
    {
      icon: GraduationCap,
      title: "University Partnerships",
      description: "Mental health resources for educational institutions",
      features: [
        // "Student counseling services", // removed as per request
        "Faculty wellness programs",
        "Crisis intervention support",
        "Campus-wide wellness initiatives",
      ],
      pricing: "Institutional pricing available",
    },
  ];

  const certifications = [
    {
      title: "Nirvaha Wellness Practitioner",
      duration: "12 weeks",
      level: "Beginner to Advanced",
      description:
        "Comprehensive training in holistic wellness practices combining ancient wisdom with modern techniques.",
    },
    {
      title: "AI-Assisted Therapy Certification",
      duration: "8 weeks",
      level: "Professional",
      description:
        "Learn to integrate AI tools in therapeutic practice while maintaining human connection and ethics.",
    },
    {
      title: "Corporate Wellness Leadership",
      duration: "6 weeks",
      level: "Executive",
      description:
        "Design and implement organization-wide wellness programs that improve productivity and employee satisfaction.",
    },
  ];

  // InView hooks and animation controls for each major section
  const [headerRef, headerInView] = useInView({
    triggerOnce: false,
    threshold: 0.3,
  });
  const headerControls = useAnimation();
  useEffect(() => {
    headerControls.start(headerInView ? "visible" : "hidden");
  }, [headerInView, headerControls]);



  const [servicesRef, servicesInView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });
  const servicesControls = useAnimation();
  useEffect(() => {
    servicesControls.start(servicesInView ? "visible" : "hidden");
  }, [servicesInView, servicesControls]);

  const [certRef, certInView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });
  const certControls = useAnimation();
  useEffect(() => {
    certControls.start(certInView ? "visible" : "hidden");
  }, [certInView, certControls]);

  return (
    <section id="professional" className="py-20 bg-gray-50 page-spacing">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-16"
          variants={container} // Use container for staggering children (h2, p)
          initial="hidden"
          animate={headerControls}
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Professional
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              {" "}
              Services
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Comprehensive mental health solutions for organizations,
            institutions, and healthcare professionals.
          </motion.p>
        </motion.div>



        {/* Professional Services */}
        <motion.div
          ref={servicesRef}
          className="mb-16"
          initial="hidden"
          animate={servicesControls}
          variants={container} // Container for the services section elements
        >
          <motion.h3
            variants={fadeUp}
            className="text-2xl font-bold text-gray-900 mb-8 text-center"
          >
            Our Professional Solutions
          </motion.h3>

          <motion.div
            variants={container}
            className="grid lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg"
                variants={fadeUp} // Staggered by parent container
                custom={index}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.15)", // More pronounced shadow on hover
                }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  variants={fadeUp}
                  custom={index + 0.2}
                  className="w-12 h-12 bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6"
                >
                  <service.icon className="h-6 w-6 text-white" />
                </motion.div>

                <motion.h4
                  variants={fadeUp}
                  custom={index + 0.3}
                  className="text-xl font-semibold text-gray-900 mb-3"
                >
                  {service.title}
                </motion.h4>
                <motion.p
                  variants={fadeUp}
                  custom={index + 0.4}
                  className="text-gray-600 mb-6"
                >
                  {service.description}
                </motion.p>

                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      className="flex items-center space-x-3"
                      variants={fadeUp}
                      custom={index + 0.5 + featureIndex * 0.05} // More granular stagger for features
                      whileHover={{ x: 5, color: "#00B8D9" }} // Subtle slide and color change on feature hover
                      transition={{ duration: 0.2 }}
                    >
                      <CheckCircle className="h-5 w-5 text-teal-600 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  variants={fadeUp}
                  custom={index + 0.8}
                  className="border-t border-gray-200 pt-4"
                >
                  <div className="text-sm text-gray-600 mb-4">
                    {service.pricing}
                  </div>
                  <motion.button
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 text-white py-3 rounded-lg font-medium"
                  >
                    Learn More
                  </motion.button>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Certification Programs */}
        <motion.div
          ref={certRef}
          className="bg-white rounded-3xl p-8 lg:p-12 shadow-lg"
          initial="hidden"
          animate={certControls}
          variants={container} // Container for certifications section elements
        >
          <motion.div variants={fadeUp} className="text-center mb-12">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">
              Nirvaha Academy
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Advance your career with our comprehensive certification programs
              in holistic wellness and AI-assisted therapy.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            className="grid lg:grid-cols-3 gap-8 mb-12"
          >
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                className="border border-gray-200 rounded-xl p-6 hover:border-teal-300 transition-colors bg-white"
                variants={fadeUp} // Staggered by parent container
                custom={index}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  variants={fadeUp}
                  custom={index + 0.2}
                  className="text-center mb-4"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <GraduationCap className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {cert.title}
                  </h4>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  custom={index + 0.4}
                  className="space-y-2 mb-4 text-sm text-gray-600"
                >
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-medium">{cert.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Level:</span>
                    <span className="font-medium">{cert.level}</span>
                  </div>
                </motion.div>

                <motion.p
                  variants={fadeUp}
                  custom={index + 0.6}
                  className="text-gray-600 text-sm mb-6"
                >
                  {cert.description}
                </motion.p>

                <motion.button
                  variants={fadeUp}
                  custom={index + 0.8}
                  whileHover={{
                    scale: 1.02,
                    backgroundColor: "#065f46", // Dark emerald background on hover
                    color: "#FFFFFF",
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full border-2 border-emerald-600 text-emerald-600 py-2 rounded-lg font-medium transition-all duration-200"
                >
                  Enroll Now
                </motion.button>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center"
            variants={container} // Container for the last accreditation block
            initial="hidden"
            animate={certControls} // Use same controls as the cert section
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center space-x-4 bg-gradient-to-r from-emerald-50 to-cyan-50 px-6 py-3 rounded-full mb-6"
            >
              <Award className="h-5 w-5 text-emerald-600" />
              <span className="text-sm font-medium text-gray-700">
                Accredited by International Wellness Board
              </span>
            </motion.div>
            <motion.div variants={fadeUp} custom={0.1}>
              <motion.span
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
                className="inline-block bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg"
              >
                Coming Soon
              </motion.span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Professional;