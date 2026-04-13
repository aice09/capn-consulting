# CAPN IT Consulting Website

Simple **Vite + React + Bootstrap 5** landing page for **CAPN IT Consulting**.

## Included
- Separate sections for **Individuals** and **SMB / Manufacturing**
- Service pricing
- Monthly support packages
- ROI section
- Simple architecture block
- Inquiry form UI
- Download buttons for proposal and contract PDFs

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to Vercel
1. Push this folder to a GitHub repository
2. Import the repo into Vercel
3. Vercel will detect Vite automatically
4. Deploy

## Files to update before going live
Edit `src/App.jsx` and replace:
- email
- phone
- Facebook / Messenger
- location

## PDF downloads
These are referenced as:
- `/proposal.pdf`
- `/contract.pdf`

They are already placed in the `public/` folder.
