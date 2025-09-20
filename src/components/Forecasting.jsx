import React, { useState } from 'react'
import { Calendar, TrendingUp, Target, Settings } from 'lucide-react'
import Card from './ui/Card'
import Chart from './ui/Chart'
import Button from './ui/Button'
import MetricCard from './ui/MetricCard'

// Mock forecasting data
const forecastData = [
  { name: 'Jan', actual: 12000, predicted: null, lower: null, upper: null },
  { name: 'Feb', actual: 15000, predicted: null, lower: null, upper: null },
  { name: 'Mar', actual: 18000, predicted: null, lower: null, upper: null },
  { name: 'Apr', actual: 22000, predicted: null, lower: null, upper: null },
  { name: 'May', actual: 25000, predicted: null, lower: null, upper: null },
  { name: 'Jun', actual: 28000, predicted: null, lower: null, upper: null },
  { name: 'Jul', actual: null, predicted: 31500, lower: 28500, upper: 34500 },
  { name: 'Aug', actual: null, predicted: 34200, lower: 30800, upper: 37600 },
  { name: 'Sep', actual: null, predicted: 37100, lower: 33200, upper: 41000 },
  { name: 'Oct', actual: null, predicted: 40300, lower: 35900, upper: 44700 },
  { name: 'Nov', actual: null, predicted: 43800, lower: 38800, upper: 48800 },
  { name: 'Dec', actual: null, predicted: 47500, lower: 41900, upper: 53100 },
]

const trafficForecast = [
  { name: 'Jul', predicted: 12500, lower: 11800, upper: 13200 },
  { name: 'Aug', predicted: 13200, lower: 12400, upper: 14000 },
  { name: 'Sep', predicted: 14100, lower: 13200, upper: 15000 },
  { name: 'Oct', predicted: 15300, lower: 14200, upper: 16400 },
  { name: 'Nov', predicted: 16800, lower: 15500, upper: 18100 },
  { name: 'Dec', predicted: 18500, lower: 17000, upper: 20000 },
]

const scenarios = [
  { name: 'Conservative', revenue: '$385K', growth: '12%', probability: '90%' },
  { name: 'Most Likely', revenue: '$428K', growth: '18%', probability: '65%' },
  { name: 'Optimistic', revenue: '$485K', growth: '25%', probability: '25%' },
]

export default function Forecasting() {
  const [selectedMetric, setSelectedMetric] = useState('revenue')
  const [forecastPeriod, setForecastPeriod] = useState('6-months')
  const [selectedScenario, setSelectedScenario] = useState('most-likely')

  const metrics = {
    revenue: 'Revenue',
    traffic: 'Website Traffic',
    conversions: 'Conversions',
    customers: 'New Customers'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Performance Forecasting</h1>
          <p className="mt-2 text-textSecondary">
            Predict future growth and plan your strategy
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
          <select
            value={forecastPeriod}
            onChange={(e) => setForecastPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="3-months">Next 3 months</option>
            <option value="6-months">Next 6 months</option>
            <option value="12-months">Next 12 months</option>
          </select>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Configure
          </Button>
        </div>
      </div>

      {/* Forecast Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="6-Month Revenue Forecast"
          value="$428K"
          change="+18% projected growth"
          changeType="positive"
          icon={TrendingUp}
        />
        <MetricCard
          title="Confidence Level"
          value="85%"
          change="High accuracy"
          changeType="positive"
          icon={Target}
        />
        <MetricCard
          title="Expected ROI"
          value="3.2x"
          change="+0.4x vs current"
          changeType="positive"
        />
        <MetricCard
          title="Model Accuracy"
          value="92.3%"
          change="Based on 12 months data"
          changeType="positive"
        />
      </div>

      {/* Main Forecast Chart */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-lg font-semibold text-textPrimary">Revenue Forecast</h3>
          <div className="mt-3 sm:mt-0 flex rounded-lg bg-gray-100 p-1">
            {Object.entries(metrics).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setSelectedMetric(key)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  selectedMetric === key
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        
        <Chart
          variant="line"
          data={forecastData}
          lines={[
            { dataKey: 'actual', name: 'Actual' },
            { dataKey: 'predicted', name: 'Predicted' },
            { dataKey: 'lower', name: 'Lower Bound' },
            { dataKey: 'upper', name: 'Upper Bound' }
          ]}
        />
      </Card>

      {/* Scenario Planning */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Scenario Analysis">
          <div className="space-y-4">
            {scenarios.map((scenario, index) => (
              <div
                key={index}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                  selectedScenario === scenario.name.toLowerCase().replace(' ', '-')
                    ? 'border-primary bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedScenario(scenario.name.toLowerCase().replace(' ', '-'))}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-textPrimary">{scenario.name}</h4>
                    <p className="text-2xl font-bold text-textPrimary mt-1">{scenario.revenue}</p>
                    <p className="text-sm text-textSecondary">Growth: {scenario.growth}</p>
                  </div>
                  <span className="text-sm font-medium text-primary bg-primary bg-opacity-10 px-2 py-1 rounded">
                    {scenario.probability}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Key Growth Drivers">
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">🚀 Organic Traffic</h4>
              <p className="text-sm text-green-800 mb-2">
                Expected to grow 25% based on current SEO momentum
              </p>
              <div className="w-full bg-green-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">📈 Conversion Rate</h4>
              <p className="text-sm text-blue-800 mb-2">
                Optimization efforts should improve CR by 15%
              </p>
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-semibold text-yellow-900 mb-2">💰 Ad Spend ROI</h4>
              <p className="text-sm text-yellow-800 mb-2">
                Better attribution may unlock 20% budget efficiency
              </p>
              <div className="w-full bg-yellow-200 rounded-full h-2">
                <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '50%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Forecast Insights */}
      <Card title="AI-Powered Insights">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">🎯 Model Insights</h4>
            <p className="text-sm text-purple-800">
              Your seasonal patterns show 35% higher conversion rates in Q4. 
              Plan inventory and ad spend accordingly for maximum impact.
            </p>
          </div>
          <div className="p-4 bg-indigo-50 rounded-lg">
            <h4 className="font-semibold text-indigo-900 mb-2">📊 Confidence Factors</h4>
            <p className="text-sm text-indigo-800">
              High confidence in traffic forecasts (92%) due to stable SEO growth. 
              Revenue predictions have 85% confidence based on conversion trends.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}