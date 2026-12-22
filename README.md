# LoyalKit

LoyalKit mockup (`index.html` + JS files) and the website scan API (`api/`) in one Vercel project.

## Deploy
1. Push this folder to the GitHub repo connected to the Vercel project `loyalkit-mockup`; Vercel redeploys automatically.
2. Storage → Create → Blob, then Connect to project (adds `BLOB_READ_WRITE_TOKEN`).
3. Open `/api/health` — `"storage": true` means image saving works.
