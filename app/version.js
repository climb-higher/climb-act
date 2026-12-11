/*
  Climb ACT content version. Bump CONTENT_VERSION when a file in the service
  worker asset list changes so the cache name changes with it.
*/
var CONTENT_VERSION = "2026.12.12.10";
if (typeof self !== "undefined") self.CONTENT_VERSION = CONTENT_VERSION;
if (typeof window !== "undefined") window.CONTENT_VERSION = CONTENT_VERSION;
