// Pebble Tutors settings.
// Leave both values empty to run the website in DEMO mode (no real accounts or payments).
// To go live, paste the two values from Supabase: Project Settings -> API (or "API Keys").
// Both are safe to publish: the security rules in the database protect everyone's data.
window.PEBBLE_CONFIG = {
  supabaseUrl: "",   // e.g. "https://abcdefghijkl.supabase.co"
  supabaseKey: ""    // the "anon public" key, or the newer "publishable" key (starts sb_publishable_)
};
