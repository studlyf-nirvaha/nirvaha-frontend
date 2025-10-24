import { Mail, Phone, Globe, Facebook, Twitter, Instagram, Linkedin, Lock } from 'lucide-react';

const Footer = () => {
    // Create icon components to avoid TypeScript issues
    const LockIcon = Lock as any;
    const PhoneIcon = Phone as any;
    const MailIcon = Mail as any;
    const GlobeIcon = Globe as any;
    const footerSections = [
        {
            title: 'Company',
            links: [
                'About Us',
                'Our Mission',
                'Careers',
                'Press Kit',
                'Contact'
            ]
        },
        {
            title: 'Legal',
            links: [
                'Privacy Policy',
                'Terms of Service',
                // 'HIPAA Compliance',
                'Cookie Policy',
                'Accessibility'
            ]
        }
    ];

    return (
        <footer className="bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-900 text-white pt-12 sm:pt-16 pb-6 sm:pb-8 relative overflow-hidden">
            {/* Sacred Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-10 left-10 w-4 h-4 bg-emerald-300/20 rounded-full animate-pulse"></div>
                <div className="absolute top-20 right-20 w-6 h-6 bg-teal-300/15 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
                <div className="absolute bottom-20 left-1/3 w-3 h-3 bg-cyan-300/25 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
            </div>
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Main Footer Content */}
                <div className="grid lg:grid-cols-5 gap-6 sm:gap-8 mb-8 sm:mb-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        {/* Logo */}
                        <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                            <img
                                src="/logo.png"
                                alt="Nirvaha Logo"
                                className="h-20 w-20 sm:h-24 sm:w-24 lg:h-32 lg:w-32 object-contain rounded-xl drop-shadow-lg glow-emerald"
                                decoding="async"
                                loading="eager"
                            />
                        </div>
                        
                        <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                            Harmony of Mind – Blending Ancient Wisdom with Modern Science for Complete Mental Wellness.
                            Join thousands on their journey to inner peace and emotional healing.
                        </p>

                        {/* Trust Badges */}
                        <div className="flex items-center space-x-4 mb-4 sm:mb-6">
                            <div className="flex items-center space-x-2 bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 backdrop-blur-sm px-2 sm:px-3 py-1.5 sm:py-2 rounded-full border border-emerald-500/30">
                                <LockIcon className="h-3 w-3 sm:h-4 sm:w-4 text-emerald-400" />
                                <span className="text-xs text-emerald-100">End-to-End Encrypted</span>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex space-x-3 sm:space-x-4">
                                {[
                                { icon: Facebook as any, href: '#', color: 'hover:text-blue-400 hover:glow-emerald' },
                                { icon: Twitter as any, href: '#', color: 'hover:text-cyan-300 hover:glow-cyan' },
                                { icon: Instagram as any, href: '#', color: 'hover:text-pink-400 hover:glow-emerald' },
                                { icon: Linkedin as any, href: '#', color: 'hover:text-emerald-400 hover:glow-emerald' }
                            ].map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className={`w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-slate-800/80 to-emerald-900/80 backdrop-blur-sm rounded-xl flex items-center justify-center transition-all duration-300 border border-emerald-500/20 hover:border-emerald-400/40 ${social.color}`}
                                >
                                    <social.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Footer Links */}
                    {footerSections.map((section, index) => (
                        <div key={index}>
                            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">{section.title}</h3>
                            <ul className="space-y-2 sm:space-y-3">
                                {section.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <a
                                            href="#"
                                            className="text-gray-300 hover:text-emerald-300 transition-colors duration-300 text-xs sm:text-sm"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Contact Bar */}
                <div className="bg-gradient-to-r from-emerald-600/20 via-teal-600/20 to-cyan-600/20 backdrop-blur-lg rounded-3xl p-4 sm:p-6 mb-6 sm:mb-8 border border-emerald-500/30 shadow-xl">
                    <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-red-500/20 to-red-600/30 rounded-xl flex items-center justify-center border border-red-500/30">
                                <PhoneIcon className="h-4 w-4 sm:h-5 sm:w-5 text-red-400" />
                            </div>
                            <div>
                                <div className="font-semibold text-white text-sm sm:text-base">Emergency Support</div>
                                <div className="text-red-400 font-medium text-sm sm:text-base">7780754541</div>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500/20 to-emerald-600/30 rounded-xl flex items-center justify-center border border-emerald-500/30">
                                <MailIcon className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-400" />
                            </div>
                            <div>
                                <div className="font-semibold text-white text-sm sm:text-base">General Support</div>
                                <div className="text-emerald-400 text-sm sm:text-base">nirvaha6@gmail.com</div>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-cyan-500/20 to-cyan-600/30 rounded-xl flex items-center justify-center border border-cyan-500/30">
                                <GlobeIcon className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-400" />
                            </div>
                            <div>
                                <div className="font-semibold text-white text-sm sm:text-base">Global Reach</div>
                                <div className="text-cyan-400 text-sm sm:text-base">2+ Countries</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-emerald-500/20 pt-6 sm:pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-3 sm:space-y-4 md:space-y-0">
                        <div className="flex items-center space-x-6 text-xs sm:text-sm text-gray-400 text-center md:text-left">
                            <span>© 2024 Nirvaha Wellness LLP. All rights reserved.</span>
                        </div>

                        <div className="flex items-center space-x-4 sm:space-x-6 text-xs sm:text-sm">
                            <a href="#" className="text-gray-400 hover:text-emerald-300 transition-colors duration-300">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-gray-400 hover:text-emerald-300 transition-colors duration-300">
                                Terms of Service
                            </a>
                            <a href="#" className="text-gray-400 hover:text-emerald-300 transition-colors duration-300">
                                Accessibility
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;