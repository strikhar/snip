# snip site
Static page + one function. Deploy: `vercel --prod` (or import the repo in Vercel).
- Set env `BUTTONDOWN_API_KEY` (Buttondown free plan is fine). Signup endpoint: `POST /api/subscribe {"email","source":"app"}`.
- Enable Web Analytics in the Vercel project (Analytics tab). Events: `download_click`, `signup`.
- Download button: edit `window.SNIP_CONFIG.dmg` at the top of index.html to the real GitHub Release .dmg URL. Installs = release asset download count.
- Styling lives in the single <style> block; fonts via Google Fonts.
