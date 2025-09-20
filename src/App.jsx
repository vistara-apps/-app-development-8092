import React, { useState } from 'react'
import AppShell from './components/AppShell'
import UnifiedDashboard from './components/UnifiedDashboard'
import Attribution from './components/Attribution'
import Forecasting from './components/Forecasting'
import Integrations from './components/Integrations'
import Settings from './components/Settings'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <UnifiedDashboard />
      case 'attribution':
        return <Attribution />
      case 'forecasting':
        return <Forecasting />
      case 'integrations':
        return <Integrations />
      case 'settings':
        return <Settings />
      default:
        return <UnifiedDashboard />
    }
  }

  return (
    <AppShell activeView={activeView} setActiveView={setActiveView}>
      {renderContent()}
    </AppShell>
  )
}

export default App