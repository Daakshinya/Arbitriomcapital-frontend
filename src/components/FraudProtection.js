import React, { useState, useEffect } from 'react';

const FraudProtection = () => {
  const [activeMetric, setActiveMetric] = useState(null);
  const [animatedValues, setAnimatedValues] = useState({});
  const [pulseActive, setPulseActive] = useState(false);

  useEffect(() => {
    // Animate metrics on mount
    const animateMetric = (targetValue, key, isPercentage = false, isTime = false) => {
      let current = 0;
      const target = isPercentage ? parseFloat(targetValue) : (isTime ? 2.5 : parseInt(targetValue) || 0);
      const increment = target / 50;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        
        let displayValue = Math.floor(current);
        if (isPercentage) displayValue = displayValue.toFixed(1) + '%';
        else if (isTime) displayValue = current.toFixed(1) + 's';
        else if (key === 'support') displayValue = '24/7';
        else if (key === 'uptime') displayValue = current.toFixed(1) + '%';
        else if (key === 'threats') displayValue = Math.floor(current) + '+';
        
        setAnimatedValues(prev => ({ ...prev, [key]: displayValue }));
      }, 50);
    };

    setTimeout(() => {
      animateMetric('98', 'detection', true);
      animateMetric('2.5', 'response', false, true);
      animateMetric('100', 'threats');
      animateMetric('0', 'false');
      animateMetric('24/7', 'support');
      animateMetric('99.9', 'uptime', true);
    }, 500);

    // Pulse effect for critical threats
    const pulseInterval = setInterval(() => {
      setPulseActive(prev => !prev);
    }, 2000);

    return () => clearInterval(pulseInterval);
  }, []);

  const threats = [
    {
      emoji: '🛡️',
      label: 'Security Status:',
      status: 'Low Risk',
      className: 'threat-low',
      description: 'All systems operating normally'
    },
    {
      emoji: '⚠️',
      label: 'Threat Level:',
      status: 'Medium Risk',
      className: 'threat-medium',
      description: 'Minor anomalies detected'
    },
    {
      emoji: '🚨',
      label: 'Critical Threat:',
      status: 'High Risk',
      className: 'threat-high',
      description: 'Immediate action required'
    }
  ];

  const metrics = [
    { 
      value: animatedValues.detection || '0%', 
      label: 'Threat Detection Rate',
      icon: '🎯',
      color: 'from-green-400 to-emerald-500'
    },
    { 
      value: animatedValues.response || '0s', 
      label: 'Average Response Time',
      icon: '⚡',
      color: 'from-blue-400 to-cyan-500'
    },
    { 
      value: animatedValues.threats || '0+', 
      label: 'Active Threats Monitored',
      icon: '👁️',
      color: 'from-purple-400 to-violet-500'
    },
    { 
      value: animatedValues.false || '0', 
      label: 'False Positives',
      icon: '✅',
      color: 'from-green-400 to-lime-500'
    },
    { 
      value: animatedValues.support || '24/7', 
      label: 'Support Availability',
      icon: '🔄',
      color: 'from-orange-400 to-red-500'
    },
    { 
      value: animatedValues.uptime || '0%', 
      label: 'System Uptime',
      icon: '🚀',
      color: 'from-indigo-400 to-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      {/* Animated background grid */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Floating security particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-slate-800/80 via-slate-700/80 to-slate-800/80 backdrop-blur-xl rounded-3xl p-8 mb-8 border border-slate-600/30 shadow-2xl shadow-blue-500/10">
          <div className="flex items-center space-x-6 mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-4xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                🔒
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-20 blur-xl animate-pulse" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent mb-2">
                Advanced Fraud Protection
              </h1>
              <p className="text-xl text-slate-300 font-light">
                AI-powered real-time threat detection & response system
              </p>
            </div>
          </div>

          {/* Real-time status indicator */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 font-semibold">System Active</span>
            <div className="text-slate-400">•</div>
            <span className="text-slate-300">Last scan: 2 seconds ago</span>
          </div>
        </div>

        {/* Threat Level Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {threats.map((threat, index) => (
            <div
              key={index}
              className="group relative overflow-hidden"
            >
              <div className={`
                bg-gradient-to-br backdrop-blur-xl rounded-2xl p-6 border transition-all duration-500 hover:scale-105 cursor-pointer
                ${threat.className === 'threat-low' ? 'from-green-500/10 to-emerald-500/10 border-green-500/30 hover:border-green-400/50' : ''}
                ${threat.className === 'threat-medium' ? 'from-yellow-500/10 to-orange-500/10 border-yellow-500/30 hover:border-yellow-400/50' : ''}
                ${threat.className === 'threat-high' ? `from-red-500/10 to-pink-500/10 border-red-500/30 hover:border-red-400/50 ${pulseActive ? 'animate-pulse' : ''}` : ''}
              `}>
                {/* Threat icon with animation */}
                <div className="text-5xl mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                  {threat.emoji}
                </div>
                
                <div className="space-y-2">
                  <div className="text-slate-300 font-medium">{threat.label}</div>
                  <div className={`
                    text-2xl font-bold transition-colors duration-300
                    ${threat.className === 'threat-low' ? 'text-green-400 group-hover:text-green-300' : ''}
                    ${threat.className === 'threat-medium' ? 'text-yellow-400 group-hover:text-yellow-300' : ''}
                    ${threat.className === 'threat-high' ? 'text-red-400 group-hover:text-red-300' : ''}
                  `}>
                    {threat.status}
                  </div>
                  <div className="text-slate-400 text-sm">{threat.description}</div>
                </div>

                {/* Glow effect */}
                <div className={`
                  absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500
                  ${threat.className === 'threat-low' ? 'bg-gradient-to-r from-green-400 to-emerald-400' : ''}
                  ${threat.className === 'threat-medium' ? 'bg-gradient-to-r from-yellow-400 to-orange-400' : ''}
                  ${threat.className === 'threat-high' ? 'bg-gradient-to-r from-red-400 to-pink-400' : ''}
                `} />

                {/* Scan line effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-50 group-hover:animate-pulse" />
              </div>
            </div>
          ))}
        </div>

        {/* Security Metrics Grid */}
        <div className="bg-gradient-to-br from-slate-800/50 via-slate-700/50 to-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-600/30 shadow-2xl">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Security Metrics Dashboard
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="group relative"
                onMouseEnter={() => setActiveMetric(index)}
                onMouseLeave={() => setActiveMetric(null)}
              >
                <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-600/30 hover:border-slate-500/50 transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer relative overflow-hidden">
                  {/* Animated background */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${metric.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
                  
                  {/* Metric content */}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`text-2xl p-2 rounded-lg bg-gradient-to-r ${metric.color} transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                        {metric.icon}
                      </div>
                      {activeMetric === index && (
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping" />
                      )}
                    </div>
                    
                    <div className="text-4xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 group-hover:bg-clip-text transition-all duration-300">
                      {metric.value}
                    </div>
                    
                    <div className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 font-medium">
                      {metric.label}
                    </div>
                  </div>

                  {/* Progress bar effect */}
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent w-0 group-hover:w-full transition-all duration-700" />
                  
                  {/* Ripple effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100">
                    <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-white/5 rounded-full group-hover:w-96 group-hover:h-96 transition-all duration-700 ease-out transform -translate-x-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Security Status Bar */}
          <div className="mt-8 p-6 bg-gradient-to-r from-green-500/10 via-blue-500/10 to-purple-500/10 rounded-2xl border border-green-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 font-bold text-lg">All Systems Secure</span>
              </div>
              <div className="text-slate-300">
                Next scan in: <span className="text-white font-mono">00:15</span>
              </div>
            </div>
            
            {/* Animated progress bar */}
            <div className="mt-4 w-full bg-slate-700 rounded-full h-2 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-pulse" style={{ width: '85%' }} />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scan-line {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes data-flow {
          0% { opacity: 0; transform: translateY(20px); }
          50% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-20px); }
        }
        
        .scan-line {
          animation: scan-line 2s ease-in-out infinite;
        }
        
        .data-flow {
          animation: data-flow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default FraudProtection;