import React, { useState } from 'react'
import { Plus, Check, X, Settings, ExternalLink } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const integrations = [
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    description: 'Website traffic and user behavior analytics',
    status: 'connected',
    icon: '📊',
    category: 'Analytics',
    lastSync: '2 minutes ago'
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    description: 'Advertising campaign performance and costs',
    status: 'connected',
    icon: '🎯',
    category: 'Advertising',
    lastSync: '5 minutes ago'
  },
  {
    id: 'facebook-ads',
    name: 'Meta Ads',
    description: 'Facebook and Instagram advertising data',
    status: 'connected',
    icon: '📱',
    category: 'Advertising',
    lastSync: '1 hour ago'
  },
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Payment processing and revenue data',
    status: 'connected',
    icon: '💳',
    category: 'Payment',
    lastSync: '3 minutes ago'
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'CRM and marketing automation platform',
    status: 'available',
    icon: '🔗',
    category: 'CRM',
    lastSync: null
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    description: 'Customer relationship management data',
    status: 'available',
    icon: '☁️',
    category: 'CRM',
    lastSync: null
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    description: 'Email marketing campaign performance',
    status: 'available',
    icon: '📧',
    category: 'Email',
    lastSync: null
  },
  {
    id: 'linkedin-ads',
    name: 'LinkedIn Ads',
    description: 'Professional network advertising campaigns',
    status: 'available',
    icon: '💼',
    category: 'Advertising',
    lastSync: null
  }
]

const categories = ['All', 'Analytics', 'Advertising', 'Payment', 'CRM', 'Email']

export default function Integrations() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredIntegrations = integrations.filter(integration => {
    const matchesCategory = selectedCategory === 'All' || integration.category === selectedCategory
    const matchesSearch = integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const connectedCount = integrations.filter(i => i.status === 'connected').length

  const handleConnect = (integrationId) => {
    // Mock connection logic
    console.log('Connecting to:', integrationId)
    // In real app, this would trigger OAuth flow
  }

  const handleDisconnect = (integrationId) => {
    // Mock disconnection logic
    console.log('Disconnecting from:', integrationId)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Integrations</h1>
          <p className="mt-2 text-textSecondary">
            Connect your data sources to unify your growth metrics
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">{connectedCount}/8</p>
            <p className="text-sm text-textSecondary">Connected</p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search integrations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-textSecondary hover:text-textPrimary hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Integration Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration) => (
          <Card key={integration.id} className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <span className="text-3xl mr-3">{integration.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold text-textPrimary">{integration.name}</h3>
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-textSecondary rounded-full">
                    {integration.category}
                  </span>
                </div>
              </div>
              {integration.status === 'connected' && (
                <div className="flex items-center text-green-600">
                  <Check className="w-5 h-5" />
                </div>
              )}
            </div>

            <p className="text-textSecondary mb-4 text-sm">
              {integration.description}
            </p>

            {integration.status === 'connected' && (
              <div className="mb-4 p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-800">
                  <strong>Connected</strong> • Last sync: {integration.lastSync}
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2">
              {integration.status === 'connected' ? (
                <>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                  <Button 
                    variant="secondary" 
                    size="sm"
                    onClick={() => handleDisconnect(integration.id)}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Disconnect
                  </Button>
                </>
              ) : (
                <Button 
                  variant="primary" 
                  size="sm" 
                  className="w-full"
                  onClick={() => handleConnect(integration.id)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Connect
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Help Section */}
      <Card title="Need Help?">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">📚 Setup Guides</h4>
            <p className="text-sm text-blue-800 mb-3">
              Step-by-step instructions for connecting each platform
            </p>
            <Button variant="outline" size="sm">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Documentation
            </Button>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">💬 Support</h4>
            <p className="text-sm text-purple-800 mb-3">
              Get help with integration issues or custom setups
            </p>
            <Button variant="outline" size="sm">
              Contact Support
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}