# Khushi & Abhishek — Digital Wedding Invitation

A modern, responsive, photo-rich Indian wedding invitation website built from scratch with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Designed to feel like a luxury digital wedding card on mobile, tablet, and desktop.

---

## Features

- **Physical Card Opening Cover**: Full-screen invitation cover with floral corner ornaments, couple monogram, wedding date, and an animated **"Open Invitation"** reveal.
- **Photo-Rich Layout**: Hero couple portrait, Bride & Groom introduction cards, Story timeline photos, and an 8-photo responsive Masonry Gallery with full-screen Lightbox (`Prev` / `Next`, keyboard `Esc` and arrow support).
- **Live Countdown Timer**: Automatically counts down Days, Hours, Minutes, and Seconds to the configured wedding date and displays a graceful celebration message afterward.
- **Wedding Celebrations & Venue**: Dedicated cards for Haldi, Mehendi, Sangeet, Wedding, and Reception plus a Wedding Venue spotlight with direct Google Maps links.
- **RSVP & Instant WhatsApp Confirmation**: Responsive RSVP form (works out-of-the-box on the frontend or connects optionally to free Formspree / Web3Forms) alongside a one-tap **RSVP via WhatsApp** button.
- **Floating Music Control**: Play/Pause and Mute/Unmute controls that safely handle missing audio files without breaking the page.
- **Accessible & Fast**: Respects `prefers-reduced-motion`, lazy-loads gallery images, includes Open Graph tags for crisp WhatsApp link previews, and requires zero paid services.

---

## 1. How to Install

Make sure [Node.js](https://nodejs.org/) (v18 or newer) is installed, then run:

```bash
npm install
```

---

## 2. How to Run Locally

Start the development server:

```bash
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 3. How to Add Your Own Photos

All website photos live inside `public/images/`. Simply replace these files with your own photographs using the **exact same filenames** (no code changes required):

- `public/images/couple-hero.jpg` — Main Hero & Open Graph sharing portrait
- `public/images/bride.jpg` — Bride portrait
- `public/images/groom.jpg` — Groom portrait
- `public/images/photo-01.jpg` to `public/images/photo-08.jpg` — Gallery & Our Story photos

> **Tip:** Compress large camera/phone photos (e.g., to ~1200–1600px wide under 400KB) so the invitation loads almost instantaneously over mobile data.

To add more than 8 gallery photos, place `photo-09.jpg`, `photo-10.jpg`, etc. in `public/images/` and append entries to `galleryImages` inside `src/config/weddingConfig.js`.

---

## 4. How to Change Wedding Details

Every editable detail is stored in **one file**:

```
src/config/weddingConfig.js
```

Inside `weddingConfig.js`, you can update:
- **Couple names, bios & parent names** (`couple`)
- **Wedding date, time, location, message & hashtag** (`wedding`)
- **Primary venue & Google Maps URL** (`venue`)
- **Haldi, Mehendi, Sangeet, Wedding & Reception details** (`events`)
- **Our Story timeline milestones** (`story`)
- **Gallery photos & captions** (`galleryImages`)
- **WhatsApp number & optional free RSVP form endpoint** (`rsvp`)

### Optional Free Email Notifications for RSVP
By default, the RSVP form confirms immediately on the frontend (and guests can also tap **RSVP via WhatsApp**). To receive form submissions in your email for free:
1. Create a free form on [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).
2. Paste your form endpoint URL into `rsvp.formEndpoint` inside `src/config/weddingConfig.js`.

Also remember to update the `<title>` and `<meta>` Open Graph tags in `index.html` if you change the couple names or date so WhatsApp link previews match.

---

## 5. How to Change Background Music

1. Place an MP3 track at:
   ```
   public/music/wedding-music.mp3
   ```
2. Update the track title or autoplay preference in `src/config/weddingConfig.js` under `music`.
3. If `wedding-music.mp3` is not present, the website still runs cleanly with zero errors.

---

## 6. How to Change Colors

Open `src/styles/index.css` and adjust the palette variables inside `@theme`:

```css
@theme {
  --color-ivory: #FAF7F2;
  --color-cream: #F3ECE1;
  --color-champagne: #E8DCCB;
  --color-gold: #B89352;
  --color-gold-light: #D4B982;
  --color-gold-dark: #8E6E35;
  --color-sage: #6E7B68;
  --color-espresso: #3A2E28;
  --color-taupe: #6D5D53;
}
```

---

## 7. How to Deploy Free on Netlify

1. Push this project to a GitHub repository.
2. Log in to [Netlify](https://www.netlify.com/) (free plan) and click **Add new site → Import an existing project**.
3. Connect GitHub and select your repository.
4. Netlify automatically detects `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**. Your invitation will be live in about a minute with free HTTPS.

---

## 8. How to Deploy Free on Vercel

1. Push this project to GitHub.
2. Log in to [Vercel](https://vercel.com/) (free Hobby plan) and click **Add New → Project**.
3. Import your GitHub repository (Vercel auto-detects Vite + `vercel.json`).
4. Click **Deploy**.

---

## Project Structure

```
├── index.html
├── netlify.toml
├── vercel.json
├── package.json
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   ├── couple-hero.jpg
│   │   ├── bride.jpg
│   │   ├── groom.jpg
│   │   └── photo-01.jpg ... photo-08.jpg
│   └── music/
│       └── README.txt
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── config/
    │   └── weddingConfig.js
    ├── pages/
    │   └── Home.jsx
    ├── styles/
    │   └── index.css
    └── components/
        ├── CoupleSection.jsx
        ├── Countdown.jsx
        ├── Events.jsx
        ├── Footer.jsx
        ├── Gallery.jsx
        ├── Hero.jsx
        ├── MusicControl.jsx
        ├── Navbar.jsx
        ├── OpeningScreen.jsx
        ├── Ornaments.jsx
        ├── RSVP.jsx
        ├── Story.jsx
        ├── Venue.jsx
        └── WeddingMessage.jsx
```
