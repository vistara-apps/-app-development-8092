import React, { useState } from 'react'
import { Calendar, Filter, TrendingUp, DollarSign } from 'lucide-react'
import Card from './ui/Card'
import Chart from './ui/Chart'
import DataTable from './ui/DataTable'
import Button from './ui/Button'
import MetricCard from './ui/MetricCard'

// Mock attribution data
const attributionData = [
  { name: 'Google Ads', firstTouch: 25, lastTouch: 35, multiTouch: 30, revenue: 15400 },
  { name: 'Facebook Ads', firstTouch: 20, lastTouch: 15, multiTouch: 18, revenue: 8200 },
  { name: 'Organic Search', firstTouch: 30, lastTouch: 25, multiTouch: 28, revenue: 12100 },
  { name: 'Email', firstTouch: 15, lastTouch: 20, multiTouch: 18, revenue: 6800 },
  { name: 'Direct', firstTouch: 10, lastTouch: 5, multiTouch: 6, revenue: 3500 },
]

const journeyData = [
  { touchpoint: 'Organic Search', position: 1, conversions: 120, revenue: '$12,400' },
  { touchpoint: 'Google Ads', position: 2, conversions: 95, revenue: '$9,800' },
  { touchpoint: 'Email', position: 3, conversions: 78, revenue: '$6,200' },
  { touchpoint: 'Facebook Ads', position: 4, conversions: 45, revenue: '$4,100' },
]

const modelComparison = [
  { model: 'First Touch', revenue: 28500, percentage: 100 },
  { model: 'Last Touch', revenue: 31200, percentage: 109 },
  { model: 'Linear', revenue: 29800, percentage: 105 },
  { model: 'Time Decay', revenue: 30600, percentage: 107 },
  { model: 'Position Based', revenue: 32100, percentage: 113 },
]

const journeyColumns = [
  { header: 'Touchpoint', accessor: 'touchpoint' },
  { header: 'Position', accessor: 'position' },
  { header: 'Conversions', accessor: 'conversions' },
  { header: 'Revenue', accessor: 'revenue' },
]

export default function Attribution() {
  const [selectedModel, setSelectedModel] = useState('multiTouch')
  const [dateRange, setDateRange] = useState('last-30-days')

  const modelLabels = {
    firstTouch: 'First Touch',
    lastTouch: 'Last Touch',
    multiTouch: 'Multi-Touch'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Attribution Analysis</h1>
          <p className="mt-2 text-textSecondary">
            Understand which channels drive real revenue impact
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="last-7-days">Last 7 days</option>
            <option value="last-30-days">Last 30 days</option>
            <option value="last-90-days">Last 90 days</option>
          </select>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      {/* Attribution Model Selector */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-lg font-semibold text-textPrimary">Attribution Model</h3>
          <div className="mt-3 sm:mt-0 flex rounded-lg bg-gray-100 p-1">
            {Object.entries(modelLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setSelectedModel(key)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  selectedModel === key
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
          variant="bar"
          data={attributionData}
          bars={[{ dataKey: selectedModel, name: modelLabels[selectedModel] }]}
        />
      </Card>

      {/* Attribution Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Attributed Revenue"
          value="$46,000"
          change="+18.2%"
          changeType="positive"
          icon={DollarSign}
        />
        <MetricCard
          title="Top Performing Channel"
          value="Google Ads"
          change="35% of revenue"
          changeType="positive"
          icon={TrendingUp}
        />
        <MetricCard
          title="Avg. Touches to Conversion"
          value="3.2"
          change="-0.2 from last month"
          changeType="positive"
        />
        <MetricCard
          title="Attribution Accuracy"
          value="94.5%"
          change="+2.1%"
          changeType="positive"
        />
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Journey */}
        <Card title="Customer Journey Analysis">
          <DataTable columns={journeyColumns} data={journeyData} />
        </Card>

        {/* Model Comparison */}
        <Card title="Attribution Model Comparison">
          <div className="space-y-4">
            {modelComparison.map((model, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-textPrimary">{model.model}</p>
                  <p className="text-sm text-textSecondary">${model.revenue.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <span className={`text-sm font-medium ${
                    model.percentage >= 110 ? 'text-green-600' : 
                    model.percentage >= 105 ? 'text-yellow-600' : 'text-gray-600'
                  }`}>
                    {model.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Insights Panel */}
      <Card title="Attribution Insights">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">🎯 Key Finding</h4>
            <p className="text-sm text-blue-800">
              Multi-touch attribution shows Google Ads contributes to 30% of conversions, 
              but position-based model suggests it's undervalued in last-touch analysis.
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2">💡 Recommendation</h4>
            <p className="text-sm text-green-800">
              Organic search appears in 85% of customer journeys as first or second touch. 
              Increase SEO investment to maximize this high-intent traffic source.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}