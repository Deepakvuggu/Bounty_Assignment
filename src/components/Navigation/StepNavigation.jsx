import React, { useState } from "react";
import { useWizard } from "../../context/WizardContext";
import Button from "../UI/Button";

export default function StepNavigation({ step, setStep, validators, onSubmit }) {
  const { state } = useWizard();
  const [errors, setErrors] = useState({});

  // --- Navigation Handlers ---
  const handleNext = () => {
    const validationErrors = validators[step - 1]();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      alert(Object.values(validationErrors)[0]);
      return;
    }

    setErrors({});

    if (step < 3) {
      setStep(step + 1);
      return;
    }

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
          <Button variant="outline" onClick={handleBack}>
            Back
          </Button>
        )}
      </div>

      {/* Next / Submit Button */}
      <div>
        {step < 3 ? (
          <Button variant="primary" onClick={handleNext}>
            Next
          </Button>
        ) : (
          <Button
            variant="primary"
            className="bg-green-600 hover:bg-green-700"
            onClick={handleNext}
          >
            Create Bounty
          </Button>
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
