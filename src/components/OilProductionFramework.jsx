import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const OilProductionFramework = () => {
  const [activeTab, setActiveTab] = useState('current');

  // Top 10 Oil Producers 2024 (Million Barrels Per Day)
  const currentProducers = [
    { country: 'United States', production: 19.43, reserves: 68.85, region: 'North America' },
    { country: 'Russia', production: 10.96, reserves: 107.80, region: 'Europe/Asia' },
    { country: 'Saudi Arabia', production: 10.73, reserves: 267.19, region: 'Middle East' },
    { country: 'Canada', production: 5.58, reserves: 163.63, region: 'North America' },
    { country: 'Iraq', production: 4.52, reserves: 145.02, region: 'Middle East' },
    { country: 'China', production: 4.11, reserves: 26.02, region: 'Asia' },
    { country: 'UAE', production: 4.02, reserves: 107.00, region: 'Middle East' },
    { country: 'Iran', production: 3.82, reserves: 208.60, region: 'Middle East' },
    { country: 'Brazil', production: 3.11, reserves: 15.68, region: 'South America' },
    { country: 'Kuwait', production: 2.61, reserves: 101.50, region: 'Middle East' }
  ];

  // Historical production trends (approximated based on available data)
  const historicalData = [
    { year: '2005', US: 8.4, Russia: 9.5, Saudi: 11.1, Canada: 3.0, Iraq: 1.8, China: 3.6, UAE: 2.9, Iran: 4.2, Brazil: 2.0, Kuwait: 2.6 },
    { year: '2010', US: 9.7, Russia: 10.3, Saudi: 10.5, Canada: 3.3, Iraq: 2.4, China: 4.1, UAE: 2.8, Iran: 4.2, Brazil: 2.7, Kuwait: 2.5 },
    { year: '2015', US: 12.7, Russia: 11.0, Saudi: 11.9, Canada: 4.4, Iraq: 4.0, China: 4.3, UAE: 3.7, Iran: 3.2, Brazil: 3.0, Kuwait: 3.0 },
    { year: '2020', US: 16.5, Russia: 10.5, Saudi: 11.0, Canada: 5.1, Iraq: 4.1, China: 4.0, UAE: 3.8, Iran: 3.0, Brazil: 3.8, Kuwait: 2.7 },
    { year: '2023', US: 19.4, Russia: 10.8, Saudi: 11.1, Canada: 5.5, Iraq: 4.5, China: 4.1, UAE: 4.0, Iran: 3.8, Brazil: 3.1, Kuwait: 2.6 },
    { year: '2024', US: 19.4, Russia: 11.0, Saudi: 10.7, Canada: 5.6, Iraq: 4.5, China: 4.1, UAE: 4.0, Iran: 3.8, Brazil: 3.1, Kuwait: 2.6 }
  ];

  // Top 10 Countries by Oil Reserves (Billion Barrels)
  const topReserves = [
    { country: 'Venezuela', reserves: 303.22, production: 0.92, region: 'South America' },
    { country: 'Saudi Arabia', reserves: 267.19, production: 10.73, region: 'Middle East' },
    { country: 'Iran', reserves: 208.60, production: 3.82, region: 'Middle East' },
    { country: 'Canada', reserves: 163.63, production: 5.58, region: 'North America' },
    { country: 'Iraq', reserves: 145.02, production: 4.52, region: 'Middle East' },
    { country: 'Russia', reserves: 107.80, production: 10.96, region: 'Europe/Asia' },
    { country: 'UAE', reserves: 107.00, production: 4.02, region: 'Middle East' },
    { country: 'Kuwait', reserves: 101.50, production: 2.61, region: 'Middle East' },
    { country: 'United States', reserves: 68.85, production: 19.43, region: 'North America' },
    { country: 'Libya', reserves: 48.36, production: 1.20, region: 'Africa' }
  ];

  // Regional distribution for pie chart
  const regionalDistribution = [
    { name: 'Middle East', value: 42, color: '#FF6B6B' },
    { name: 'North America', value: 28, color: '#4ECDC4' },
    { name: 'Europe/Asia', value: 15, color: '#45B7D1' },
    { name: 'South America', value: 10, color: '#96CEB4' },
    { name: 'Africa', value: 5, color: '#FFEAA7' }
  ];

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-2xl p-8 mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Global Oil Production Framework</h1>
          <p className="text-blue-100 text-lg">PEA 311 Group 2 - 20-Year Analysis (2005-2025)</p>
          <p className="text-blue-200 mt-2">Top 10 Oil Producers & Countries Hosting Crude Oil Reserves</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['current', 'historical', 'reserves', 'regional'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-blue-50'
              }`}
            >
              {tab === 'current' && 'Current Production'}
              {tab === 'historical' && 'Historical Trends'}
              {tab === 'reserves' && 'Oil Reserves'}
              {tab === 'regional' && 'Regional Analysis'}
            </button>
          ))}
        </div>

        {/* Current Production Tab */}
        {activeTab === 'current' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Top 10 Oil Producers (2024)</h2>
              <p className="text-gray-600 mb-6">Daily production in million barrels per day (bpd)</p>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={currentProducers}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="country" angle={-45} textAnchor="end" height={100} />
                  <YAxis label={{ value: 'Million bpd', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="production" fill="#3B82F6" name="Daily Production (Million bpd)" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Key Insights - 2024 Production</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">🇺🇸 United States - Leader</h4>
                  <p className="text-gray-700 text-sm">19.43 million bpd - World's largest producer, driven by shale oil fracking technology since 2010</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">🌍 Global Production</h4>
                  <p className="text-gray-700 text-sm">Total world production: 81.8 million bpd (2023). Top 10 countries produce ~72% of global oil</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">⚡ OPEC+ Influence</h4>
                  <p className="text-gray-700 text-sm">OPEC+ members produce ~60% of world's petroleum, significantly influencing global prices</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-orange-900 mb-2">📈 Recent Trends</h4>
                  <p className="text-gray-700 text-sm">US, Brazil, Guyana, and Canada driving growth. OPEC+ cuts offsetting non-OPEC increases</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Historical Trends Tab */}
        {activeTab === 'historical' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">20-Year Production Trends (2005-2024)</h2>
              <p className="text-gray-600 mb-6">Evolution of daily oil production by country</p>
              <ResponsiveContainer width="100%" height={500}>
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis label={{ value: 'Million bpd', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="US" stroke="#3B82F6" strokeWidth={3} name="United States" />
                  <Line type="monotone" dataKey="Russia" stroke="#EF4444" strokeWidth={2} name="Russia" />
                  <Line type="monotone" dataKey="Saudi" stroke="#10B981" strokeWidth={2} name="Saudi Arabia" />
                  <Line type="monotone" dataKey="Canada" stroke="#F59E0B" strokeWidth={2} name="Canada" />
                  <Line type="monotone" dataKey="Iraq" stroke="#8B5CF6" strokeWidth={2} name="Iraq" />
                  <Line type="monotone" dataKey="China" stroke="#EC4899" strokeWidth={2} name="China" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Key Historical Milestones</h3>
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <h4 className="font-semibold text-gray-800">2010-2015: US Shale Revolution</h4>
                  <p className="text-gray-600 text-sm">US production surged from 9.7 to 12.7 million bpd due to hydraulic fracking technology</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <h4 className="font-semibold text-gray-800">2020: COVID-19 Impact</h4>
                  <p className="text-gray-600 text-sm">Global production declined as demand plummeted during pandemic lockdowns</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4 py-2">
                  <h4 className="font-semibold text-gray-800">2022-2024: Ukraine War & OPEC+ Cuts</h4>
                  <p className="text-gray-600 text-sm">Russia sanctions and OPEC+ production cuts (2.2 million bpd) reshaped global supply</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4 py-2">
                  <h4 className="font-semibold text-gray-800">2023: US Reaches Record High</h4>
                  <p className="text-gray-600 text-sm">US became net petroleum exporter, with production hitting all-time highs despite fewer rigs</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Oil Reserves Tab */}
        {activeTab === 'reserves' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Top 10 Countries by Proven Oil Reserves (2024)</h2>
              <p className="text-gray-600 mb-6">Total proven reserves in billion barrels</p>
              <ResponsiveContainer width="100%" height={450}>
                <BarChart data={topReserves} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" label={{ value: 'Billion Barrels', position: 'insideBottom', offset: -5 }} />
                  <YAxis dataKey="country" type="category" width={120} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="reserves" fill="#10B981" name="Proven Reserves (Billion Barrels)" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Reserve vs. Production Analysis</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left">Country</th>
                      <th className="px-4 py-3 text-right">Reserves (Billion BBL)</th>
                      <th className="px-4 py-3 text-right">Production (Million bpd)</th>
                      <th className="px-4 py-3 text-left">Key Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-semibold">Venezuela</td>
                      <td className="px-4 py-3 text-right">303.22</td>
                      <td className="px-4 py-3 text-right text-red-600">0.92</td>
                      <td className="px-4 py-3 text-xs">Largest reserves but limited production due to sanctions & infrastructure</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-semibold">Saudi Arabia</td>
                      <td className="px-4 py-3 text-right">267.19</td>
                      <td className="px-4 py-3 text-right text-green-600">10.73</td>
                      <td className="px-4 py-3 text-xs">OPEC leader, 17% of world reserves, low extraction costs</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-semibold">Iran</td>
                      <td className="px-4 py-3 text-right">208.60</td>
                      <td className="px-4 py-3 text-right text-yellow-600">3.82</td>
                      <td className="px-4 py-3 text-xs">Third largest reserves, constrained by sanctions</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-semibold">Canada</td>
                      <td className="px-4 py-3 text-right">163.63</td>
                      <td className="px-4 py-3 text-right text-green-600">5.58</td>
                      <td className="px-4 py-3 text-xs">Oil sands in Alberta, largest in Western Hemisphere</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-semibold">United States</td>
                      <td className="px-4 py-3 text-right">68.85</td>
                      <td className="px-4 py-3 text-right text-green-600">19.43</td>
                      <td className="px-4 py-3 text-xs">Highest production despite moderate reserves (shale technology)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border-l-4 border-orange-500">
              <h4 className="font-bold text-gray-800 mb-2">💡 Key Insight: Reserves ≠ Production</h4>
              <p className="text-gray-700">Countries with the largest reserves don't always produce the most oil. Technology (US shale), accessibility (Saudi Arabia), and political stability significantly impact production capacity.</p>
            </div>
          </div>
        )}

        {/* Regional Analysis Tab */}
        {activeTab === 'regional' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-xl p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Regional Production Distribution</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={regionalDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {regionalDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Regional Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                    <div className="w-4 h-4 bg-red-400 rounded"></div>
                    <div>
                      <p className="font-semibold text-gray-800">Middle East (42%)</p>
                      <p className="text-sm text-gray-600">Saudi Arabia, Iraq, UAE, Iran, Kuwait</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-teal-50 rounded-lg">
                    <div className="w-4 h-4 bg-teal-400 rounded"></div>
                    <div>
                      <p className="font-semibold text-gray-800">North America (28%)</p>
                      <p className="text-sm text-gray-600">USA, Canada</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <div className="w-4 h-4 bg-blue-400 rounded"></div>
                    <div>
                      <p className="font-semibold text-gray-800">Europe/Asia (15%)</p>
                      <p className="text-sm text-gray-600">Russia, China</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-4 h-4 bg-green-400 rounded"></div>
                    <div>
                      <p className="font-semibold text-gray-800">South America (10%)</p>
                      <p className="text-sm text-gray-600">Brazil, Venezuela</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                    <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                    <div>
                      <p className="font-semibold text-gray-800">Africa (5%)</p>
                      <p className="text-sm text-gray-600">Libya, Nigeria, Algeria</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Countries Hosting Crude Oil Reserves</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-gradient-to-br from-red-50 to-orange-50 rounded-lg">
                  <h4 className="font-bold text-red-900 mb-2">🌍 Middle East</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Saudi Arabia (267B BBL)</li>
                    <li>• Iran (209B BBL)</li>
                    <li>• Iraq (145B BBL)</li>
                    <li>• UAE (107B BBL)</li>
                    <li>• Kuwait (102B BBL)</li>
                    <li>• Qatar, Oman, Yemen</li>
                  </ul>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
                  <h4 className="font-bold text-blue-900 mb-2">🌎 Americas</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Venezuela (303B BBL)</li>
                    <li>• Canada (164B BBL)</li>
                    <li>• USA (69B BBL)</li>
                    <li>• Brazil (16B BBL)</li>
                    <li>• Mexico, Argentina</li>
                    <li>• Trinidad & Tobago</li>
                  </ul>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-teal-50 rounded-lg">
                  <h4 className="font-bold text-green-900 mb-2">🌏 Europe/Asia/Africa</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Russia (108B BBL)</li>
                    <li>• Libya (48B BBL)</li>
                    <li>• Nigeria (37B BBL)</li>
                    <li>• Kazakhstan (30B BBL)</li>
                    <li>• China (26B BBL)</li>
                    <li>• Algeria, Angola, Norway</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 bg-gray-800 rounded-lg p-6 text-gray-300">
          <h3 className="font-bold text-white mb-3">Summary & Conclusions</h3>
          <ul className="space-y-2 text-sm">
            <li>✓ <strong>Production Leaders:</strong> USA (19.4M bpd), Russia (11M), Saudi Arabia (10.7M) dominate global output</li>
            <li>✓ <strong>Reserve Leaders:</strong> Venezuela (303B BBL), Saudi Arabia (267B), Iran (209B) hold largest proven reserves</li>
            <li>✓ <strong>20-Year Trend:</strong> US production more than doubled (2005-2024) due to shale revolution; OPEC+ maintains market control</li>
            <li>✓ <strong>Key Factor:</strong> Technology and political stability matter more than reserves alone for production capacity</li>
            <li>✓ <strong>Global Context:</strong> World production ~82M bpd (2023), with OPEC+ controlling ~60% of supply</li>
            <li>✓ <strong>Future Outlook:</strong> Expected growth to 105M bpd by 2025, driven by US, Brazil, Guyana, and Canada</li>
          </ul>
          <p className="mt-4 text-xs text-gray-400">Sources: EIA, OPEC, Energy Institute Statistical Review (2024-2025), IEA Oil Market Reports</p>
        </div>
      </div>
    </div>
  );
};

export default OilProductionFramework;