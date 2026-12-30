# IA TECH CENTER portfolio — setup

## 1. Copy the files
Extract this folder and copy its `src` contents into your Vite project's `src` folder, replacing the generated `App.jsx`, `main.jsx`, and `index.css`. Keep the `components` and `sections` folders.

## 2. Install the PDF dependency
Run from your project root:
```bash
npm install jspdf
npm install lucide-react
```

## 3. Update the contact details
Open `src/sections/Contact.jsx` and set:
```js
const WHATSAPP_NUMBER = "233XXXXXXXXX"; // country code + number, digits only
const BUSINESS_EMAIL = "you@example.com";
```
Use your real WhatsApp number and email. Do not leave example details on the live site.

## 4. Run the site
```bash
npm run dev
```

## 5. Personal photo
The profile graphic currently uses an IA monogram, not a real photo. To use your own photo, add it under `public/images/profile.jpg` and update `Hero.jsx` to render an `<img src="/images/profile.jpg" ... />` in place of the monogram.

## Proposal PDF
The proposal form generates a PDF in the visitor's browser. It does not email the proposal or store form details on a server. The "Send enquiry" button opens WhatsApp with a pre-filled message; configure the number in `Contact.jsx` if you want that link to go to your business directly. Update `Proposals.jsx` to use the same configured number if needed.

## Important
Project gallery images are styled mockups. Replace them with genuine screenshots or video thumbnails as you publish more work. The generated PDF is an initial project brief, not a binding quotation, contract, or final priced proposal.
