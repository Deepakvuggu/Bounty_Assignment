import React, { useState } from 'react'
import Wizard from './pages/Wizard'
import ConfirmScreen from './pages/ConfirmScreen'
import ResultPage from './pages/ResultPage'
import { WizardProvider } from './context/WizardContext'

export default function App() {
  const [view, setView] = useState('wizard') // 'wizard' | 'confirm' | 'result'
  const [finalPayload, setFinalPayload] = useState(null)

  return (
    <WizardProvider>
      <div className="min-h-screen">
        {view === 'wizard' && <Wizard onSubmit={(payload) => { setFinalPayload(payload); setView('confirm'); }} />}
        {view === 'confirm' && <ConfirmScreen payload={finalPayload} onContinue={() => setView('result')} onBack={() => setView('wizard')} />}
        {view === 'result' && <ResultPage payload={finalPayload} onRestart={() => { setFinalPayload(null); setView('wizard'); }} />}
      </div>
    </WizardProvider>
  )
}
