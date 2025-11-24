import React from 'react';
import { useWizard } from '../../../context/WizardContext';

const CURRENCIES = ['USD', 'EUR', 'INR', 'GBP'];

const inputClass =
  "mt-1 block w-full border border-gray-300 rounded-md p-2.5 focus:outline-none focus:ring-1 focus:ring-gray-600";

export default function Step2Rewards() {
  const { state, dispatch } = useWizard();

  /** ------------------ Handlers ------------------ **/
  const setReward = (key, value) =>
    dispatch({ type: 'SET_REWARD', value: { [key]: value } });

  const setTimeline = (key, value) =>
    dispatch({ type: 'SET_TIMELINE', value: { [key]: value } });

  const setEstimated = (key, value) =>
    dispatch({ type: 'SET_ESTIMATED', value: { [key]: Number(value) } });

  const setField = (field, value) =>
    dispatch({ type: 'SET_FIELD', field, value });

  return (
    <div className="space-y-6">
      {/* ------------------ Section Header ------------------ */}
      <header>
        <h2 className="text-xl font-semibold text-gray-800">Rewards & Timeline</h2>
        <p className="text-sm text-gray-500 mt-1">
          Set the reward details and specify the submission timeline
        </p>
      </header>

      {/* ------------------ Form Wrapper ------------------ */}
      <div className="bg-white border rounded-lg p-6 space-y-6">

        {/* ------------------ Reward Details ------------------ */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Currency */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Currency</label>
            <select
              value={state.reward.currency}
              onChange={(e) => setReward("currency", e.target.value)}
              className={inputClass}
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Reward Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Total Reward Amount *
            </label>
            <input
              type="number"
              value={state.reward.amount}
              onChange={(e) => setReward("amount", e.target.value)}
              className={inputClass}
              placeholder="Enter amount"
            />
          </div>

          {/* Winners */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Number of Winners *
            </label>
            <input
              type="number"
              min={1}
              value={state.reward.winners}
              onChange={(e) => setReward("winners", e.target.value)}
              className={inputClass}
              placeholder="Number of winners"
            />
          </div>
        </section>

        {/* ------------------ Expiration Date ------------------ */}
        <section>
          <label className="block text-sm font-medium text-gray-700">Expiration Date *</label>
          <input
            type="date"
            value={state.timeline.expiration_date}
            onChange={(e) => setTimeline("expiration_date", e.target.value)}
            className={inputClass}
          />
        </section>

        {/* ------------------ Estimated Completion ------------------ */}
        <section>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Estimated Completion Time
          </label>

          <div className="grid grid-cols-3 gap-4">
            {/* Days */}
            <div>
              <label className="block text-xs text-gray-600">Days</label>
              <input
                type="number"
                min={0}
                value={state.timeline.estimated_completion.days}
                onChange={(e) => setEstimated("days", e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Hours */}
            <div>
              <label className="block text-xs text-gray-600">Hours</label>
              <input
                type="number"
                min={0}
                max={23}
                value={state.timeline.estimated_completion.hours}
                onChange={(e) => setEstimated("hours", e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Minutes */}
            <div>
              <label className="block text-xs text-gray-600">Minutes</label>
              <input
                type="number"
                min={0}
                max={59}
                value={state.timeline.estimated_completion.minutes}
                onChange={(e) => setEstimated("minutes", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* ------------------ Impact Certificate ------------------ */}
        <section className="pt-4 border-t">
          <label className="inline-flex items-center text-sm text-gray-700">
            <input
              type="checkbox"
              checked={state.hasImpactCertificate}
              onChange={(e) => setField("hasImpactCertificate", e.target.checked)}
              className="accent-gray-700"
            />
            <span className="ml-2 font-medium">Has Impact Certificate?</span>
          </label>

          {state.hasImpactCertificate && (
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700">
                Impact Brief *
              </label>
              <input
                placeholder="Write a short impact brief"
                value={state.impactBriefMessage}
                onChange={(e) => setField("impactBriefMessage", e.target.value)}
                className={inputClass}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
