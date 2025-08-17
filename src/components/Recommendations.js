import React, { useState, useEffect } from 'react';

const Recommendations = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [confidenceAnimation, setConfidenceAnimation] = useState({});
  const [aiThinking, setAiThinking] = useState(false);
  const [filter, setFilter] = useState('all');

  const [recommendations] = useState([
    {
      icon: '🔍',
      title: 'Market Trend Analysis',
      reason: 'Based on recent auction data and market conditions',
      confidence: 92,
      category: 'analysis',
      priority: 'high',
      insights: ['Market volatility up 15%', 'Strong demand in luxury sector', 'Peak activity on weekends'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '📈',
      title: 'Price Prediction for Upcoming Auctions',
      reason: 'Forecasting based on historical price trends',
      confidence: 88,
      category: 'prediction',
      priority: 'high',
      insights: ['Expected 12% price increase', 'High-value items trending', 'Seasonal demand spike'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: '💡',
      title: 'Asset Valuation Insights',
      reason: 'AI-driven valuation based on asset characteristics',
      confidence: 85,
      category: 'analysis',
      priority: 'medium',
      insights: ['Rare items overvalued', 'Vintage collections underpriced', 'Material quality key factor'],
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: '📊',
      title: 'Risk Assessment Summary',
      reason: 'Quantitative risk analysis for auction participants',
      confidence: 80,
      category: 'risk',
      priority: 'medium',
      insights: ['Low default risk', 'Payment delays decreased', 'Fraud attempts minimal'],
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: '📅',
      title: 'Optimal Auction Timing',
      reason: 'AI-optimized scheduling for maximum participation',
      confidence: 85,
      category: 'optimization',
      priority: 'low',
      insights: ['Tuesday evenings peak', 'Avoid holiday periods', 'Multi-timezone consideration'],
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: '🔒',
      title: 'Fraud Detection Alerts',
      reason: 'Real-time alerts for suspicious activities',
      confidence: 90,
      category: 'security',
      priority: 'high',
      insights: ['3 suspicious accounts flagged', '99.2% accuracy rate', 'Zero false positives today'],
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: '🎩',
      title: 'Concierge Service Recommendations',
      reason: 'Personalized services based on auction needs',
      confidence: 87,
      category: 'service',
      priority: 'medium',
      insights: ['VIP clients prefer evening calls', 'Art authentication in demand', 'Logistics support needed'],
      color: 'from-pink-500 to-rose-500'
    }
  ]);

  useEffect(() => {
    // Animate confidence bars on mount
    const timer = setTimeout(() => {
      recommendations.forEach((rec, index) => {
        setTimeout(() => {
          setConfidenceAnimation(prev => ({
            ...prev,
            [index]: rec.confidence
          }));
        }, index * 200);
      });
    }, 500);

    // AI thinking animation
    const thinkingInterval = setInterval(() => {
      setAiThinking(prev => !prev);
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearInterval(thinkingInterval);
    };
  }, [recommendations]);

  const filteredRecommendations = filter === 'all' 
    ? recommendations 
    : recommendations.filter(rec => rec.category === filter);

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'text-red-400 bg-red-500/20';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20';
      case 'low': return 'text-green-400 bg-green-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const categories = ['all', 'analysis', 'prediction', 'risk', 'optimization', 'security', 'service'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      {/* AI Neural Network Background */}
      <div className="fixed inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 1000">
          {[...Array(50)].map((_, i) => (
            <g key={i}>
              <circle
                cx={Math.random() * 1000}
                cy={Math.random() * 1000}
                r="2"
                fill="white"
                opacity="0.5"
              >
                <animate
                  attributeName="opacity"
                  values="0.5;1;0.5"
                  dur={`${2 + Math.random() * 3}s`}
                  repeatCount="indefinite"
                />
              </circle>
              {i < 25 && (
                <line
                  x1={Math.random() * 1000}
                  y1={Math.random() * 1000}
                  x2={Math.random() * 1000}
                  y2={Math.random() * 1000}
                  stroke="white"
                  strokeWidth="0.5"
                  opacity="0.2"
                >
                  <animate
                    attributeName="opacity"
                    values="0.2;0.5;0.2"
                    dur={`${3 + Math.random() * 2}s`}
                    repeatCount="indefinite"
                  />
                </line>
              )}
            </g>
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="relative inline-block mb-6">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center text-5xl transform hover:rotate-12 transition-transform duration-500 mx-auto">
              🤖
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl opacity-20 blur-xl animate-pulse" />
            {aiThinking && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-ping" />
              </div>
            )}
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-4">
            AI-Powered Recommendations
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Personalized insights and predictive analytics powered by advanced machine learning
          </p>
          
          {/* AI Status Indicator */}
          <div className="mt-6 inline-flex items-center space-x-3 bg-white/5 backdrop-blur-md rounded-full px-6 py-3 border border-white/10">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 font-semibold">AI Engine Active</span>
            <div className="text-slate-400">•</div>
            <span className="text-slate-300">Processing real-time data</span>
          </div>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 hover:scale-105 ${
                filter === category
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20 border border-white/10'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecommendations.map((rec, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer relative overflow-hidden">
                
                {/* Priority Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${getPriorityColor(rec.priority)}`}>
                  {rec.priority.toUpperCase()}
                </div>

                {/* Animated background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-r ${rec.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
                
                {/* Icon with glow effect */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${rec.color} rounded-2xl flex items-center justify-center text-3xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
                    {rec.icon}
                  </div>
                  <div className={`absolute -inset-2 bg-gradient-to-r ${rec.color} rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`} />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 group-hover:bg-clip-text transition-all duration-300">
                    {rec.title}
                  </h3>
                  <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 mb-4 leading-relaxed">
                    {rec.reason}
                  </p>

                  {/* Confidence Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-400">Confidence</span>
                      <span className="text-sm font-bold text-white">{rec.confidence}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${rec.color} transition-all duration-1000 ease-out rounded-full relative`}
                        style={{ width: `${confidenceAnimation[index] || 0}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* Insights Preview */}
                  {activeCard === index && (
                    <div className="animate-fadeIn">
                      <div className="text-sm font-semibold text-slate-300 mb-2">Key Insights:</div>
                      <div className="space-y-1">
                        {rec.insights.map((insight, i) => (
                          <div key={i} className="flex items-center space-x-2 text-xs text-slate-400">
                            <div className="w-1 h-1 bg-blue-400 rounded-full" />
                            <span>{insight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Scanning line effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-50 group-hover:animate-pulse" />
                
                {/* Ripple effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
                  <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-white/5 rounded-full group-hover:w-96 group-hover:h-96 transition-all duration-700 ease-out transform -translate-x-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Processing Status */}
        <div className="mt-12 bg-gradient-to-r from-slate-800/80 via-slate-700/80 to-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-600/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full animate-ping" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 blur animate-pulse" />
              </div>
              <div>
                <div className="text-white font-bold">AI Analysis Complete</div>
                <div className="text-slate-400 text-sm">Next update in 5 minutes</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-400">{filteredRecommendations.length}</div>
              <div className="text-slate-400 text-sm">Recommendations</div>
            </div>
          </div>
          
          {/* Processing bar */}
          <div className="mt-4 w-full bg-slate-700 rounded-full h-2">
            <div className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full animate-pulse" style={{ width: '100%' }} />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Recommendations;