// True when the site is built as plain static files (the Netlify build, see
// scripts/prerender.mjs). The Cloudflare build leaves VITE_STATIC_EXPORT unset
// and keeps its server features (cookie theme, SES contact form).
export const isStaticExport = import.meta.env.VITE_STATIC_EXPORT === 'true';
