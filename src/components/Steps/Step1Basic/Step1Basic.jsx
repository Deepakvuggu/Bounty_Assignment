import React from "react";
import { useWizard } from "../../../context/WizardContext";

import Toggle from "../../UI/Toggle";

const TYPE_OPTIONS = ["Content", "Design", "Development", "Marketing", "Other"];
const CORE_OPTIONS = ["Water", "Earth", "Social", "Energy"];

// Reusable styling
const inputClasses =
  "mt-1 block w-full border border-gray-300 rounded-md p-2.5 " +
  "focus:outline-none focus:ring-1 focus:ring-gray-600";

export default function Step1Basic() {
  const { state, dispatch } = useWizard();

  const updateField = (field, value) => {
    dispatch({ type: "SET_FIELD", field, value });
  };

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <header>
        <h2 className="text-xl font-semibold text-gray-800">Basic Details</h2>
        <p className="text-sm text-gray-500 mt-1">
          Fill in the required information about the bounty
        </p>
      </header>

      {/* Form Card */}
      <div className="bg-white border rounded-lg p-6 space-y-6">

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Bounty Title *
          </label>

          <input
            value={state.title}
            onChange={(e) => updateField("title", e.target.value)}
            maxLength={40}
            className={inputClasses}
            placeholder="Enter title"
          />

          <div className="text-xs text-gray-500 mt-1 text-right">
            {state.title.length}/40
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Bounty Description *
          </label>

          <textarea
            value={state.description}
            onChange={(e) => updateField("description", e.target.value)}
            rows={5}
            className={inputClasses}
            placeholder="Write a brief description..."
          />
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Bounty Type *
            </label>

            <select
              value={state.type}
              onChange={(e) => updateField("type", e.target.value)}
              className={inputClasses}
            >
              <option value="">Select Type</option>
              {TYPE_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          {/* Core */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Dominant Impact Core *
            </label>

            <select
              value={state.dominant_core}
              onChange={(e) => updateField("dominant_core", e.target.value)}
              className={inputClasses}
            >
              <option value="">Select Core</option>
              {CORE_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          {/* Mode – USING TOGGLE COMPONENT */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Bounty Mode
            </label>

            <div className="flex items-center space-x-6 mt-2">

              {/* Digital */}
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                <Toggle
                  checked={state.mode === "digital"}
                  onChange={(checked) =>
                    updateField("mode", checked ? "digital" : "physical")
                  }
                />
                Digital
              </label>

              {/* Physical */}
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                <Toggle
                  checked={state.mode === "physical"}
                  onChange={(checked) =>
                    updateField("mode", checked ? "physical" : "digital")
                  }
                />
                Physical
              </label>

            </div>
          </div>
        </div>

        {/* Location — Only when Physical */}
        {state.mode === "physical" && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Location *
            </label>

            <input
              value={state.location}
              onChange={(e) => updateField("location", e.target.value)}
              className={inputClasses}
              placeholder="Enter physical location"
            />
          </div>
        )}
      </div>
    </div>
  );
}
