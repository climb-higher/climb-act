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
  TEST_NAV: true
};
