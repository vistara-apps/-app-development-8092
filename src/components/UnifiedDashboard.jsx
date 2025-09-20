import React, { useState } from 'react'
import { 
  Users, 
  DollarSign, 
  MousePointer, 
  TrendingUp,
  Calendar,
  Download
} from 'lucide-react'
import MetricCard from './ui/MetricCard'
import Chart from './ui/Chart'
import Card from './ui/Card'
import Button from './ui/Button'
import DataTable from './ui/DataTable'

// Mock data
const metricsData = [
  { title: 'Total Revenue', value: '$24,580', change: '+12.5%', changeType: 'positive', icon: DollarSign },
  { title: 'Website Visitors', value: '8,247', change: '+8.2%', changeType: 'positive', icon: Users },
  { title: 'Conversion Rate', value: '3.24%', change: '+0.3%', changeType: 'positive', icon: MousePointer },
  { title: 'Customer LTV', value: '$1,840', change: '+15.7%', changeType: 'positive', icon: TrendingUp },
]

const trafficData = [
  { name: 'Jan', value: 4000, organic: 2400, paid: 1600 },
  { name: 'Feb', value: 3000, organic: 1398, paid: 1602 },
  { name: 'Mar', value: 5000, organic: 3800, paid: 1200 },
  { name: 'Apr', value: 4780, organic: 3908, paid: 872 },
  { name: 'May', value: 5890, organic: 4800, paid: 1090 },
  { name: 'Jun', value: 6390, organic: 3800, paid: 2590 },
]

const channelData = [
  { name: 'Organic Search', value: 45 },
  { name: 'Paid Ads', value: 25 },
  { name: 'Social Media', value: 15 },
  { name: 'Email', value: 10 },
  { name: 'Direct', value: 5 },
]

const revenueData = [
  { name: 'Jan', revenue: 12000, cost: 8000 },
  { name: 'Feb', revenue: 15000, cost: 9500 },
  { name: 'Mar', revenue: 18000, cost: 11000 },
  { name: 'Apr', revenue: 22000, cost: 13000 },
  { name: 'May', revenue: 25000, cost: 14500 },
  { name: 'Jun', revenue: 28000, cost: 16000 },
]

const campaignData = [
  { campaign: 'Google Ads - Brand', clicks: 1250, conversions: 85, cost: '$2,400', roas: '4.2x' },
  { campaign: 'Facebook - Lookalike', clicks: 892, conversions: 47, cost: '$1,800', roas: '3.1x' },
  { campaign: 'Instagram - Creative A', clicks: 634, conversions: 28, cost: '$1,200', roas: '2.8x' },
  { campaign: 'LinkedIn - B2B', clicks: 445, conversions: 22, cost: '$1,600', roas: '2.1x' },
]

const campaignColumns = [
  { header: 'Campaign', accessor: 'campaign' },
  { header: 'Clicks', accessor: 'clicks' },
  { header: 'Conversions', accessor: 'conversions' },
  { header: 'Cost', accessor: 'cost' },
  { 
    header: 'ROAS', 
    accessor: 'roas',
    render: (value) => (
      <span className={`font-medium ${parseFloat(value) >= 3 ? 'text-green-600' : 'text-yellow-600'}`}>
        {value}
      </span>
    )
  },
]

export default function UnifiedDashboard() {
  const [dateRange, setDateRange] = useState('last-30-days')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Dashboard</h1>
          <p className="mt-2 text-textSecondary">
            Overview of your growth metrics and performance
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
            <option value="last-year">Last year</option>
          </select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricsData.map((metric, index) => (
          <MetricCard
            key={index}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            changeType={metric.changeType}
            icon={metric.icon}
          />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Overview */}
        <Card title="Traffic Overview">
          <Chart
            variant="line"
            data={trafficData}
            lines={[
              { dataKey: 'organic', name: 'Organic' },
              { dataKey: 'paid', name: 'Paid' }
            ]}
          />
        </Card>

        {/* Channel Distribution */}
        <Card title="Traffic Sources">
          <Chart variant="pie" data={channelData} />
        </Card>

        {/* Revenue Trends */}
        <Card title="Revenue vs Cost">
          <Chart
            variant="bar"
            data={revenueData}
            bars={[
              { dataKey: 'revenue', name: 'Revenue' },
              { dataKey: 'cost', name: 'Cost' }
            ]}
          />
        </Card>

        {/* AI Recommendations */}
        <Card title="AI Recommendations" className="bg-gradient-to-br from-primary to-blue-600 text-white">
          <div className="space-y-4">
            <div className="p-4 bg-white bg-opacity-20 rounded-lg">
              <h4 className="font-semibold mb-2">🎯 Optimization Opportunity</h4>
              <p className="text-sm opacity-90">
                Your Google Ads campaign has 15% higher ROAS than Facebook. 
                Consider reallocating 20% of Facebook budget to Google Ads.
              </p>
            </div>
            <div className="p-4 bg-white bg-opacity-20 rounded-lg">
              <h4 className="font-semibold mb-2">📈 Growth Insight</h4>
              <p className="text-sm opacity-90">
                Organic traffic increased 8.2% this month. Double down on SEO 
                content that's driving this growth.
              </p>
            </div>
            <Button variant="secondary" className="w-full text-primary">
              View All Recommendations
            </Button>
          </div>
        </Card>
      </div>

      {/* Campaign Performance Table */}
      <Card title="Top Performing Campaigns">
        <DataTable columns={campaignColumns} data={campaignData} />
      </Card>
    </div>
  )
}