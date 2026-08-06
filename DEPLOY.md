# Deploy OpenClawd (GitHub -> Vercel)

1. Naya GitHub repo banao, yeh saari files upload/push kar do.
2. Vercel -> Add New Project -> repo import karo.
3. Vercel settings:
   - Framework Preset: Other
   - Install Command: npm install
   - Build Command: npm run build
   - Output Directory: khaali chhod do (Nitro ka vercel preset khud .vercel/output banata hai)
   - Node version: 20 ya 22
4. Deploy dabao. Bas.

Koi environment variable ki zaroorat nahi hai — site fully static-ish SSR hai, no database, no API keys.

Custom domain: Vercel -> Project -> Settings -> Domains.
Permalinks relative hain (/about, /privacy-policy, /slug), to domain kuch bhi ho, links kaam karenge.
