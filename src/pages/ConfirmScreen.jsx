import React from 'react'

export default function ConfirmScreen({ payload, onContinue, onBack }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white p-6 rounded shadow">
        <h1 className="text-xl font-bold mb-4">Confirm Submission</h1>
        <p className="mb-4">We simulated a server request and prepared your payload. Review below and continue to the result page</p>

        <pre className="bg-gray-100 p-4 rounded text-sm max-h-96 overflow-auto">{JSON.stringify(payload, null, 2)}</pre>

        <div className="flex justify-between mt-4">
          <button onClick={onBack} className="px-4 py-2 bg-gray-200 rounded">Back to Edit</button>
          <button onClick={onContinue} className="px-4 py-2 bg-green-600 text-white rounded">Continue to Result</button>
        </div>
      </div>
    </div>
  )
}
