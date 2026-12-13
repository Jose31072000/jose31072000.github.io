// Client config for the static preview. The anon/publishable key is public by
// design; Row Level Security allows INSERT and not SELECT. Never put a service
// role key here.
//
// SIGNUPS_TABLE keeps the earlier name. The product is HolAi; the table was
// created as contestaya_signups and already exists. Do not rename it here
// unless the database table is renamed too.
//
// DEMO_PHONE_DISPLAY / DEMO_PHONE_TEL: the demo number and its tel: target.
// STRIPE_PAYMENT_LINK: leave "" until a real Payment Link exists. An empty
// string keeps the pricing control disabled. An http(s) URL turns it into a link.
window.CONTESTAYA_CONFIG = {
  SUPABASE_URL: "https://fcdazcraittxldugzhyd.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_m8YPNIgm9W77qtNK2qMgfA_gN_rHFM_",
  STRIPE_PAYMENT_LINK: "",
  SIGNUPS_TABLE: "contestaya_signups",
  // Demo phone number in "Escucha la demo". Leave both "" to show "Próximamente".
  DEMO_PHONE_DISPLAY: "(512) 566-1373",
  DEMO_PHONE_TEL: "+15125661373"
};
