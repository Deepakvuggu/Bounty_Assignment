import React, { createContext, useContext, useReducer } from 'react';
import { initialState } from './initialState';

/** ----------------------------------------------------------
 * Wizard Context
 * Provides global form state for the Add Bounty wizard
 * ---------------------------------------------------------- */
const WizardContext = createContext();

/** ----------------------------------------------------------
 * Helper: Updates a nested field cleanly
 ----------------------------------------------------------- */
const updateNested = (state, key, value) => ({
  ...state,
  [key]: { ...state[key], ...value },
});

/** ----------------------------------------------------------
 * Reducer
 ----------------------------------------------------------- */
function reducer(state, action) {
  switch (action.type) {

    /** ---------- Generic field setters ---------- */
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };

    case 'SET_NESTED':
      return updateNested(state, action.field, action.value);

    /** ---------- Reward fields ---------- */
    case 'SET_REWARD':
      return updateNested(state, "reward", action.value);

    /** ---------- Timeline fields ---------- */
    case 'SET_TIMELINE':
      return updateNested(state, "timeline", action.value);

    case 'SET_ESTIMATED':
      return {
        ...state,
        timeline: {
          ...state.timeline,
          estimated_completion: {
            ...state.timeline.estimated_completion,
            ...action.value,
          },
        },
      };

    /** ---------- SDG toggle ---------- */
    case 'TOGGLE_SDG': {
      const sdg = action.value;
      const exists = state.sdgs.includes(sdg);

      return {
        ...state,
        sdgs: exists
          ? state.sdgs.filter((s) => s !== sdg)
          : [...state.sdgs, sdg],
      };
    }

    /** ---------- Backer info ---------- */
    case 'SET_BACKER':
      return updateNested(state, "backer", action.value);

    /** ---------- Reset ---------- */
    case 'RESET':
      return initialState;

    /** ---------- Default ---------- */
    default:
      return state;
  }
}

/** ----------------------------------------------------------
 * Provider
 ----------------------------------------------------------- */
export function WizardProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <WizardContext.Provider value={{ state, dispatch }}>
      {children}
    </WizardContext.Provider>
  );
}

/** ----------------------------------------------------------
 * Hook
 ----------------------------------------------------------- */
export const useWizard = () => useContext(WizardContext);
