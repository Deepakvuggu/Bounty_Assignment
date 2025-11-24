import React, { useState } from "react";
import { useWizard } from "../../context/WizardContext";

export default function StepNavigation({ step, setStep, validators, onSubmit }) {
  const { state } = useWizard();
  const [errors, setErrors] = useState({});

  // --- Navigation Handlers ---
  const handleNext = () => {
    const validationErrors = validators[step - 1]();

    // If errors exist → stop & show alert
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      alert(Object.values(validationErrors)[0]); // show first error
      return;
    }

    setErrors({});

    // Move to next step
    if (step < 3) {
      setStep(step + 1);
      return;
    }

    // Final step → Submit
    const payload = buildPayload(state);
    setTimeout(() => {
      onSubmit && onSubmit(payload);
    }, 900);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="flex justify-between items-center mt-6">
      {/* Back Button */}
      <div>
        {step > 1 && (
          <button
            onClick={handleBack}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
          >
            Back
          </button>
        )}
      </div>

      {/* Next / Submit Button */}
      <div>
        {step < 3 ? (
          <button
            onClick={handleNext}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            Create Bounty
          </button>
        )}
      </div>
    </div>
  );
}

// --- Payload Builder ---
function buildPayload(state) {
  return {
    title: state.title,
    description: state.description,
    projectTitle: state.projectTitle,
    type: state.type,
    dominant_core: state.dominant_core,
    mode: state.mode,

    ...(state.mode === "physical" && { location: state.location }),

    reward: {
      currency: state.reward.currency,
      amount: Number(state.reward.amount),
      winners: Number(state.reward.winners),
    },

    timeline: {
      expiration_date: state.timeline.expiration_date,
      estimated_completion: state.timeline.estimated_completion,
    },

    hasImpactCertificate: Boolean(state.hasImpactCertificate),
    ...(state.hasImpactCertificate && {
      impactBriefMessage: state.impactBriefMessage,
    }),

    has_backer: Boolean(state.has_backer),
    ...(state.has_backer && { backer: state.backer }),

    terms_accepted: Boolean(state.terms_accepted),
  };
}
