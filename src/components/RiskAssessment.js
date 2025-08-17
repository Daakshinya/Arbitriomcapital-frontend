import React, { useState } from 'react'
import { Shield, TrendingUp, AlertTriangle, BarChart3, Activity, Target } from 'lucide-react'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

const riskData = [
  { name: 'Market Risk', value: 7.2, trend: 'up', change: '+0.3' },
  { name: 'Liquidity Risk', value: 4.8, trend: 'down', change: '-0.2' },
  { name: 'Credit Risk', value: 2.1, trend: 'stable', change: '0.0' },
  { name: 'Operational Risk', value: 5.5, trend: 'up', change: '+0.5' },
  { name: 'Regulatory Risk', value: 3.8, trend: 'down', change: '-0.1' },
]

const timeSeriesData = [
  { month: 'Jan', market: 6.8, liquidity: 5.2, credit: 2.3, operational: 5.0, regulatory: 4.0 },
  { month: 'Feb', market: 7.0, liquidity: 5.0, credit: 2.2, operational: 5.2, regulatory: 3.9 },
  { month: 'Mar', market: 6.9, liquidity: 4.9, credit: 2.1, operational: 5.3, regulatory: 3.8 },
  { month: 'Apr', market: 7.1, liquidity: 4.8, credit: 2.0, operational: 5.4, regulatory: 3.8 },
  { month: 'May', market: 7.2, liquidity: 4.8, credit: 2.1, operational: 5.5, regulatory: 3.8 },
]

const radarData = [
  { subject: 'Market', A: 7.2, fullMark: 10 },
  { subject: 'Liquidity', A: 4.8, fullMark: 10 },
  { subject: 'Credit', A: 2.1, fullMark: 10 },
  { subject: 'Operational', A: 5.5, fullMark: 10 },
  { subject: 'Regulatory', A: 3.8, fullMark: 10 },
]

const pieColors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6']

const RiskAssessment = () => {
  const [activeTab, setActiveTab] = useState('overview')
  
  const getRiskLevel = (value) => {
    if (value >= 7) return { level: 'High', color: 'text-red-600', bg: 'bg-red-50 border-red-200' }
    if (value >= 4) return { level: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-50 border-yellow-200' }
    return { level: 'Low', color: 'text-green-600', bg: 'bg-green-50 border-green-200' }
  }

  const totalRisk = riskData.reduce((sum, item) => sum + item.value, 0) / riskData.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="p-4 bg-gradient-to-tr from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg">
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-1">Risk Assessment Dashboard</h1>
                <p className="text-gray-600">Comprehensive risk analysis with OpenFAIR methodology</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className={`text-2xl font-bold ${getRiskLevel(totalRisk).color}`}>
                  {totalRisk.toFixed(1)}
                </div>
                <div className="text-sm text-gray-500">Overall Risk</div>
              </div>
              <div className={`px-4 py-2 rounded-full border-2 ${getRiskLevel(totalRisk).bg}`}>
                <span className={`font-semibold ${getRiskLevel(totalRisk).color}`}>
                  {getRiskLevel(totalRisk).level} Risk
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'trends', label: 'Trends', icon: TrendingUp },
              { id: 'matrix', label: 'Matrix', icon: Target },
              { id: 'analysis', label: 'Analysis', icon: Activity }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Risk Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {riskData.map((item, index) => {
                const riskInfo = getRiskLevel(item.value)
                return (
                  <div key={index} className={`bg-white rounded-xl p-6 shadow-lg border-2 ${riskInfo.bg} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className={`text-3xl font-bold ${riskInfo.color}`}>
                        {item.value.toFixed(1)}
                      </div>
                      <div className={`flex items-center space-x-1 text-sm ${
                        item.trend === 'up' ? 'text-red-500' : item.trend === 'down' ? 'text-green-500' : 'text-gray-500'
                      }`}>
                        <TrendingUp className={`w-4 h-4 ${item.trend === 'down' ? 'rotate-180' : item.trend === 'stable' ? 'rotate-90' : ''}`} />
                        <span>{item.change}</span>
                      </div>
                    </div>
                    <div className="text-gray-700 font-medium mb-2">{item.name}</div>
                    <div className={`text-xs px-2 py-1 rounded-full inline-block ${riskInfo.bg} ${riskInfo.color} font-medium`}>
                      {riskInfo.level} Risk
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Charts Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Bar Chart */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <BarChart3 className="w-6 h-6 text-blue-500" />
                  <h3 className="text-xl font-semibold text-gray-800">Risk Scores Comparison</h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={riskData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={80} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '8px',
                        fontSize: '14px'
                      }} 
                    />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      {riskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={pieColors[index]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Pie Chart */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <BarChart3 className="w-6 h-6 text-orange-500" />
                  <h3 className="text-xl font-semibold text-gray-800">Risk Distribution</h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={riskData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {riskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={pieColors[index]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '8px',
                        fontSize: '14px'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Trends Tab */}
        {activeTab === 'trends' && (
          <div className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Line Chart */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <TrendingUp className="w-6 h-6 text-green-500" />
                  <h3 className="text-xl font-semibold text-gray-800">Risk Trends Over Time</h3>
                </div>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={timeSeriesData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '8px',
                        fontSize: '14px'
                      }} 
                    />
                    <Line type="monotone" dataKey="market" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="liquidity" stroke="#f97316" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="credit" stroke="#eab308" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="operational" stroke="#22c55e" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="regulatory" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Area Chart */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <Activity className="w-6 h-6 text-purple-500" />
                  <h3 className="text-xl font-semibold text-gray-800">Cumulative Risk Impact</h3>
                </div>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={timeSeriesData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '8px',
                        fontSize: '14px'
                      }} 
                    />
                    <Area type="monotone" dataKey="market" stackId="1" stroke="#ef4444" fill="#ef444450" />
                    <Area type="monotone" dataKey="liquidity" stackId="1" stroke="#f97316" fill="#f9731650" />
                    <Area type="monotone" dataKey="credit" stackId="1" stroke="#eab308" fill="#eab30850" />
                    <Area type="monotone" dataKey="operational" stackId="1" stroke="#22c55e" fill="#22c55e50" />
                    <Area type="monotone" dataKey="regulatory" stackId="1" stroke="#3b82f6" fill="#3b82f650" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Matrix Tab */}
        {activeTab === 'matrix' && (
          <div className="space-y-8">
            {/* Risk Matrix */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-8">
                <Target className="w-6 h-6 text-indigo-500" />
                <h3 className="text-xl font-semibold text-gray-800">Risk Assessment Matrix</h3>
              </div>
              <div className="flex justify-center">
                <div className="grid grid-cols-6 gap-2 max-w-2xl">
                  <div></div>
                  {['Very Low', 'Low', 'Medium', 'High', 'Very High'].map((label, index) => (
                    <div key={index} className="text-center text-sm font-medium text-gray-600 p-2">
                      {label}
                    </div>
                  ))}
                  {['Very High', 'High', 'Medium', 'Low', 'Very Low'].map((rowLabel, rowIndex) => (
                    <React.Fragment key={rowIndex}>
                      <div className="text-center text-sm font-medium text-gray-600 p-2 flex items-center justify-center">
                        {rowLabel}
                      </div>
                      {Array.from({ length: 5 }, (_, colIndex) => {
                        const riskLevel = rowIndex + colIndex
                        let bgColor = 'bg-green-200 text-green-800'
                        let riskText = 'Low'
                        
                        if (riskLevel >= 6) {
                          bgColor = 'bg-red-200 text-red-800'
                          riskText = 'High'
                        } else if (riskLevel >= 3) {
                          bgColor = 'bg-yellow-200 text-yellow-800'
                          riskText = 'Med'
                        }
                        
                        return (
                          <div
                            key={colIndex}
                            className={`p-3 rounded-lg text-center text-sm font-medium transition-all hover:scale-105 cursor-pointer ${bgColor}`}
                          >
                            {riskText}
                          </div>
                        )
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Radar Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <Activity className="w-6 h-6 text-cyan-500" />
                <h3 className="text-xl font-semibold text-gray-800">Risk Profile Radar</h3>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 10]} tick={{ fontSize: 10 }} />
                  <Radar
                    name="Risk Score"
                    dataKey="A"
                    stroke="#3b82f6"
                    fill="#3b82f650"
                    strokeWidth={3}
                    dot={{ r: 6, fill: '#3b82f6' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb', 
                      borderRadius: '8px',
                      fontSize: '14px'
                    }} 
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Analysis Tab */}
        {activeTab === 'analysis' && (
          <div className="space-y-8">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Risk Alerts */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                  <h3 className="text-xl font-semibold text-gray-800">Risk Alerts</h3>
                </div>
                <div className="space-y-4">
                  {riskData.filter(item => item.value >= 6).map((item, index) => (
                    <div key={index} className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="font-medium text-red-800">{item.name}</div>
                        <div className="text-red-600 font-bold">{item.value}</div>
                      </div>
                      <div className="text-sm text-red-600 mt-1">High risk threshold exceeded</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Summary */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <BarChart3 className="w-6 h-6 text-blue-500" />
                  <h3 className="text-xl font-semibold text-gray-800">Risk Summary</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Risks Assessed</span>
                    <span className="font-bold text-gray-800">{riskData.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">High Risk Count</span>
                    <span className="font-bold text-red-600">{riskData.filter(item => item.value >= 7).length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Medium Risk Count</span>
                    <span className="font-bold text-yellow-600">{riskData.filter(item => item.value >= 4 && item.value < 7).length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Low Risk Count</span>
                    <span className="font-bold text-green-600">{riskData.filter(item => item.value < 4).length}</span>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <Target className="w-6 h-6 text-green-500" />
                  <h3 className="text-xl font-semibold text-gray-800">Recommendations</h3>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-sm text-blue-800">Focus on Market Risk mitigation strategies</div>
                  </div>
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="text-sm text-yellow-800">Monitor Operational Risk trends</div>
                  </div>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="text-sm text-green-800">Credit Risk levels are acceptable</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RiskAssessment