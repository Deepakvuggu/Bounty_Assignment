import React from 'react'

export default function ResultPage({ payload, onRestart }) {
  return (
    <div className="min-h-screen flex items-start justify-center p-6">
      <div className="max-w-4xl w-full bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">Bounty Created-Payload</h1>
          <button onClick={onRestart} className="px-3 py-2 bg-gray-200 rounded">Create Another</button>
        </div>

        <pre className="bg-gray-900 text-green-200 p-4 rounded text-sm overflow-auto" style={{maxHeight: '70vh'}}>{JSON.stringify(payload, null, 2)}</pre>
      </div>
    </div>
  )
}
