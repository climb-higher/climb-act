/*
  Climb ACT feature flags. Flip one of these to turn a change off without a revert.
  School builds keep SCALED_SCORE false. QUARANTINE true holds known-bad items and
  the quadratic generator out of every practice route.
*/
window.CLIMB_FLAGS = window.CLIMB_FLAGS || {
  FULL_SIM_V2: true,
  SCALED_SCORE: false,
  FRIENDS: false,
  QUARANTINE: true,
  STUDY_GUIDE_V2: true,
  // Previous, flag, and the review grid are not built. Leave this off.
  TEST_NAV: false,
  // Ask before a shared browser keeps the last guest's climb.
  GUEST_DEVICE: true,
  // Keyboard access, focus, and spoken feedback.
  A11Y_V2: true,
  // Report a question and export that list from this device.
  ITEM_REPORT: true,
  // Remember which passage units and stem patterns a skill has used.
  BREADTH_TRACK: true,
  // A short climb draws several skills and skips a near-duplicate stem.
  QUICK_MIX: true
};
