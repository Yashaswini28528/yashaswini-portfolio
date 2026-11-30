# Yashaswini S: AI Engineer Portfolio

React + TypeScript + Vite. Plain CSS (dark/light theme), Lucide icons, EmailJS contact form.

## Run locally
```bash
npm install
cp .env.example .env.local   # then fill in the EmailJS values (see below)
npm run dev                  # http://localhost:5173
npm run build                # type-check + production build
```
Requires Node 18+.

## Where to edit things
| What | Where |
|---|---|
| Name, headline, intro, email, LinkedIn, GitHub, resume date | `src/config/site.ts` (replace the `TODO` placeholders) |
| About paragraphs | `src/config/about.ts` |
| Skills | `src/data/skills.ts` |
| Experience | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Learning journey | `src/data/learning.ts` |
| Education | `src/data/education.ts` |
| Certifications | `src/data/certifications.ts` (empty = empty state) |
| Testimonials | `src/data/testimonials.ts` (empty = section hidden) |
| **Profile photo** | drop an image into `src/assets/profile/` (delete it to go back to the placeholder) |
| **Resume PDF** | drop one PDF into `src/assets/resume/` (replace the file to update; update `resumeLastUpdated` in `site.ts`) |

No resume or photo is included. Until you add them, the resume buttons are hidden and the photo shows a placeholder.

## Add a project
1. Open `src/data/projects.ts`, copy an existing object, give it a unique `id`.
2. Set `status` to `'Completed'`, `'In Progress'` or `'Coming Soon'`.
3. Put images in `src/assets/projects/<id>/` and list them as `'projects/<id>/shot.png'` in `screenshots` (or `architectureImage`).
4. Leave `github` / `demo` empty until the links are real; empty links are hidden.

**Before publishing**, review the AI Incident Investigation Assistant entry (tech, features, architecture steps) and delete whatever you have not actually implemented.

## Contact form (EmailJS, no server needed)
The form sends through EmailJS. Your destination inbox lives in EmailJS, not in code. EmailJS's public key is designed to be exposed in browsers; never put a private key in this repo.

1. Create a free account at https://www.emailjs.com.
2. **Email Services** → Add service (Gmail, Outlook, etc.) → note the **Service ID**.
3. **Email Templates** → Create template. Set **To email** to your inbox and **Reply-To** to `{{reply_to}}`. Use these variables in subject/body:
   `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}` → note the **Template ID**.
4. **Account → General** → copy your **Public Key**.
5. Put the three values in `.env.local` locally, and in Vercel (below):
   ```
   VITE_EMAILJS_SERVICE_ID=...
   VITE_EMAILJS_TEMPLATE_ID=...
   VITE_EMAILJS_PUBLIC_KEY=...
   ```
6. In EmailJS, restrict allowed domains to your Vercel domain and enable its spam protections.

If these values are missing, the form shows an honest "not configured" error and does not pretend to send. The form also has a hidden honeypot field to catch basic bots.

## Upload to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
(Create the empty repo on github.com first. `.env.local` is git-ignored.)

## Deploy on Vercel
1. Sign in at https://vercel.com with GitHub → **Add New → Project** → import the repo.
2. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
3. **Environment Variables**: add the three `VITE_EMAILJS_*` values.
4. Deploy. Then send yourself a test message from the live site.
5. Add your live URL to EmailJS allowed domains.

Because values are baked in at build time, redeploy after changing environment variables.
