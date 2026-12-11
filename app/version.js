/*
  Climb ACT content version. Bump CONTENT_VERSION whenever app/data.js or
  app/starter-data.js changes so the service worker cache name changes with them.
*/
var CONTENT_VERSION = "2026.12.12.1";
if (typeof self !== "undefined") self.CONTENT_VERSION = CONTENT_VERSION;
if (typeof window !== "undefined") window.CONTENT_VERSION = CONTENT_VERSION;
