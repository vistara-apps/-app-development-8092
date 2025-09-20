import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function MetricCard({ 
  title, 
  value, 
  change, 
  changeType = 'positive',
  icon: Icon,
  className = ''
}) {
  const isPositive = changeType === 'positive'
  
  return (
    <div className={`bg-surface rounded-lg shadow-card p-6 ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-textSecondary">{title}</p>
          <p className="text-2xl font-bold text-textPrimary mt-2">{value}</p>
          {change && (
            <div className={`flex items-center mt-2 ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-4 h-4 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 mr-1" />
              )}
              <span className="text-sm font-medium">{change}</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        )}
      </div>
    </div>
  )
}