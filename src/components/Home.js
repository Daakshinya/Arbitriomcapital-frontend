import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeCard, setActiveCard] = useState(null);
  const [counters, setCounters] = useState({ users: 0, volume: 0, uptime: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Animate counters on mount
    const animateCounter = (target, key, suffix = '') => {
      let current = 0;
      const increment = target / 100;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setCounters(prev => ({ ...prev, [key]: Math.floor(current) + suffix }));
      }, 20);
    };

    setTimeout(() => {
      animateCounter(1000000, 'users', '+');
      animateCounter(25, 'volume', 'B');
      animateCounter(999, 'uptime', '%');
    }, 500);
  }, []);

  const features = [
    {
      link: '/currency',
      icon: '💱',
      title: 'Multi-Currency Support',
      description: 'Real-time conversion with 140+ currencies',
      color: 'from-blue-500 to-purple-600',
      hoverColor: 'from-blue-400 to-purple-500'
    },
    {
      link: '/documents',
      icon: '📄',
      title: 'Smart Document Management',
      description: 'AI-powered OCR and automated classification',
      color: 'from-green-500 to-teal-600',
      hoverColor: 'from-green-400 to-teal-500'
    },
    {
      link: '/risk',
      icon: '🛡️',
      title: 'Risk Assessment Matrix',
      description: 'Quantifiable risk analysis with OpenFAIR',
      color: 'from-red-500 to-pink-600',
      hoverColor: 'from-red-400 to-pink-500'
    },
    {
      link: '/concierge',
      icon: '🎩',
      title: 'Premium Concierge Services',
      description: 'Expert assistance and white-glove service',
      color: 'from-yellow-500 to-orange-600',
      hoverColor: 'from-yellow-400 to-orange-500'
    },
    {
      link: '/security',
      icon: '🔒',
      title: 'Advanced Fraud Protection',
      description: 'AI-powered real-time threat detection',
      color: 'from-indigo-500 to-purple-600',
      hoverColor: 'from-indigo-400 to-purple-500'
    },
    {
      link: '/calendar',
      icon: '📅',
      title: 'Smart Auction Scheduling',
      description: 'AI-optimized calendar management',
      color: 'from-cyan-500 to-blue-600',
      hoverColor: 'from-cyan-400 to-blue-500'
    },
    {
      link: '/recommendations',
      icon: '🤖',
      title: 'AI-Powered Recommendations',
      description: 'Personalized insights and predictive analytics',
      color: 'from-purple-500 to-indigo-600',
      hoverColor: 'from-purple-400 to-indigo-500'
    }
  ];

  const benefits = [
    { icon: '⚡', title: 'Lightning Fast', description: 'Process transactions in milliseconds with our optimized infrastructure' },
    { icon: '🔐', title: 'Bank-Grade Security', description: 'Enterprise-level security with multi-layer fraud protection' },
    { icon: '🌍', title: 'Global Reach', description: 'Support for 140+ currencies and worldwide auction participation' },
    { icon: '🤖', title: 'AI-Powered', description: 'Machine learning algorithms for smart recommendations and insights' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated background particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Mouse follower effect */}
      <div
        className="fixed w-64 h-64 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none transition-all duration-300 ease-out z-0"
        style={{
          left: mousePosition.x - 128,
          top: mousePosition.y - 128,
        }}
      />

      {/* Hero Section */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
            🚀 ArbitriomCapital
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Next-Generation UI/UX Components for Premium ArbitriomCapital Platform
          </p>
          
          {/* Hero stats with counter animation */}
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            <div className="stat-card bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="text-4xl font-bold text-blue-400 mb-2">{counters.users}</div>
              <div className="text-gray-300">Active Users</div>
            </div>
            <div className="stat-card bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="text-4xl font-bold text-green-400 mb-2">${counters.volume}</div>
              <div className="text-gray-300">Transaction Volume</div>
            </div>
            <div className="stat-card bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="text-4xl font-bold text-purple-400 mb-2">99.{counters.uptime}</div>
              <div className="text-gray-300">Uptime</div>
            </div>
          </div>
        </div>

        {/* Features Showcase */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Explore Our Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link
                to={feature.link}
                key={index}
                className="group relative"
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="feature-card bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer relative overflow-hidden">
                  {/* Animated background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${activeCard === index ? feature.hoverColor : feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl`} />
                  
                  {/* Glowing border effect */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.color} p-[1px]`}>
                      <div className="w-full h-full bg-slate-900/90 rounded-2xl" />
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className={`text-4xl mb-4 p-3 rounded-xl bg-gradient-to-r ${feature.color} w-fit transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 mb-4">
                      {feature.description}
                    </p>
                    <div className="text-2xl text-white transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300">
                      →
                    </div>
                  </div>
                  
                  {/* Ripple effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100">
                    <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-white/10 rounded-full group-hover:w-96 group-hover:h-96 transition-all duration-700 ease-out transform -translate-x-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Why Choose AuctionPro?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group benefit-card bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 cursor-pointer relative overflow-hidden"
              >
                {/* Floating animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                
                <div className="relative z-10">
                  <div className="text-5xl mb-6 transform group-hover:scale-125 group-hover:-rotate-12 transition-all duration-500 inline-block">
                    {benefit.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
                
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <button className="group relative inline-flex items-center justify-center px-12 py-4 text-xl font-bold text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-full hover:from-blue-400 hover:to-purple-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 transform active:scale-95">
            <span className="relative z-10">Start Your Journey</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" />
            <div className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">✨</div>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes gradient-x {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .stat-card {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .stat-card:nth-child(2) {
          animation-delay: 0.2s;
        }
        
        .stat-card:nth-child(3) {
          animation-delay: 0.4s;
        }
        
        .feature-card {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .benefit-card {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .benefit-card:nth-child(2) {
          animation-delay: 0.1s;
        }
        
        .benefit-card:nth-child(3) {
          animation-delay: 0.2s;
        }
        
        .benefit-card:nth-child(4) {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  );
};

export default Home;