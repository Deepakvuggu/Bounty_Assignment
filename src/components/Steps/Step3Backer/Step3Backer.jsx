import React from 'react';
import { useWizard } from '../../../context/WizardContext';

const inputClass =
  "mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition";

export default function Step3Backer() {
  const { state, dispatch } = useWizard();

  /** ------------------ Dispatch Helpers ------------------ **/
  const setField = (field, value) =>
    dispatch({ type: "SET_FIELD", field, value });

  const setBacker = (key, value) =>
    dispatch({ type: "SET_BACKER", value: { [key]: value } });

  return (
    <div className="space-y-6 bg-white p-6 rounded-xl shadow-sm border">

      {/* ------------------ Title ------------------ */}
      <h2 className="text-xl font-semibold text-gray-800">Backer Information</h2>

      {/* ------------------ Has Backer Toggle ------------------ */}
      <label className="flex items-center space-x-2 cursor-pointer">
        <input
          type="checkbox"
          checked={state.has_backer}
          onChange={(e) => setField("has_backer", e.target.checked)}
          className="h-4 w-4"
        />
        <span className="text-sm text-gray-700">Has Backer?</span>
      </label>

      {/* ------------------ Backer Fields ------------------ */}
      {state.has_backer && (
        <div className="space-y-5 bg-gray-50 p-4 rounded-lg border">

          {/* Backer Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Backer Name *
            </label>
            <input
              value={state.backer.name}
              onChange={(e) => setBacker("name", e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Backer Logo */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Backer Logo URL *
            </label>
            <input
              value={state.backer.logo}
              placeholder="https://example.com/logo.png"
              onChange={(e) => setBacker("logo", e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Backer Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Backer Message (optional)
            </label>
            <input
              value={state.backer.message}
              onChange={(e) => setBacker("message", e.target.value)}
              className={inputClass}
            />
          </div>

        </div>
      )}

      {/* ------------------ Terms & Conditions ------------------ */}
      <div className="pt-4 border-t">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={state.terms_accepted}
            onChange={(e) => setField("terms_accepted", e.target.checked)}
            className="h-4 w-4"
          />
          <span className="text-sm font-medium text-gray-700">
            I accept the Terms & Conditions *
          </span>
        </label>
      </div>
    </div>
  );
}
