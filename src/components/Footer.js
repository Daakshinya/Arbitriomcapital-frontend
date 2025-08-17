import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-pink-500/10 rounded-full blur-xl animate-pulse delay-500"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">🏛️</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  AuctionPro
                </span>
                <div className="text-sm text-blue-300 font-medium">Premium Platform</div>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed max-w-md">
              The world's most advanced auction platform, powered by AI and designed for premium experiences. 
              Trusted by collectors and institutions worldwide.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {[
                { icon: '🐦', label: 'Twitter', href: '#' },
                { icon: '💼', label: 'LinkedIn', href: '#' },
                { icon: '📸', label: 'Instagram', href: '#' },
                { icon: '📺', label: 'YouTube', href: '#' }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all duration-300 group hover:scale-110"
                  aria-label={social.label}
                >
                  <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Platform Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4 relative">
              Platform
              <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              {[
                'Live Auctions',
                'Catalog Browser', 
                'Price Analytics',
                'Market Insights',
                'Mobile App'
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4 relative">
              Services
              <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              {[
                'Concierge Services',
                'Expert Appraisals',
                'Authentication',
                'Logistics Support',
                'Insurance'
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Contact */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 relative">
                Support
                <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full"></div>
              </h3>
              <ul className="space-y-3">
                {[
                  'Help Center',
                  'Contact Us',
                  'Terms of Service',
                  'Privacy Policy',
                  'API Documentation'
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-blue-300 uppercase tracking-wider">Contact Info</h4>
              <div className="space-y-2">
                {[
                  { icon: '📍', text: '123 Auction Street, NYC 10001' },
                  { icon: '📞', text: '+1 (555) 123-4567' },
                  { icon: '✉️', text: 'support@auctionpro.com' }
                ].map((contact, index) => (
                  <div key={index} className="flex items-center space-x-3 text-sm text-gray-300">
                    <span className="text-base">{contact.icon}</span>
                    <span>{contact.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Stay Updated</h3>
              <p className="text-gray-300 text-sm">Get the latest auction insights and exclusive offers</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-2 bg-white/10 border border-white/20 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
              />
              <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-r-lg font-medium transition-all duration-200 hover:scale-105 shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} AuctionPro. All rights reserved.
            </p>
            
            {/* Security Badges */}
            <div className="flex items-center space-x-4">
              {[
                { icon: '🔒', text: 'SSL Secured' },
                { icon: '🛡️', text: 'SOC 2 Compliant' },
                { icon: '✅', text: 'Verified Platform' }
              ].map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 backdrop-blur-sm"
                >
                  <span className="text-sm">{badge.icon}</span>
                  <span className="text-xs text-gray-300 font-medium">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;