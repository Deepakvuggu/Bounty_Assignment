export function validateStep1(state) {
  const errors = {}
  if (!state.title || !state.title.trim()) errors.title = 'Title is required'
  if (state.title && state.title.length > 40) errors.title = 'Title must be at most 40 characters'
  if (!state.description || !state.description.trim()) errors.description = 'Description is required'
  if (!state.type) errors.type = 'Bounty type is required'
  if (!state.dominant_core) errors.dominant_core = 'Dominant Impact Core is required'
  if (state.mode === 'physical' && (!state.location || !state.location.trim())) errors.location = 'Location is required for physical bounty'
  return errors
}

export function validateStep2(state) {
  const errors = {}
  const amount = Number(state.reward.amount)
  if (!state.reward.currency) errors.currency = 'Currency required'
  if (!(amount > 0)) errors.amount = 'Amount must be greater than 0'
  if (!(Number(state.reward.winners) >= 1)) errors.winners = 'Winners must be at least 1'
  if (!state.timeline.expiration_date) errors.expiration_date = 'Expiration date required'
  if (state.hasImpactCertificate && (!state.impactBriefMessage || !state.impactBriefMessage.trim())) errors.impactBriefMessage = 'Impact brief is required'
  return errors
}

export function validateStep3(state) {
  const errors = {}
  if (state.has_backer) {
    if (!state.backer.name || !state.backer.name.trim()) errors.backer_name = 'Backer name required'
    if (!state.backer.logo || !state.backer.logo.trim()) errors.backer_logo = 'Backer logo required'
  }
  if (!state.terms_accepted) errors.terms = 'You must accept terms'
  return errors
}
