# 🌸💖 Faar's Pink Lily Garden

A romantic, animated pink lily birthday surprise website made with love by Rami for Faar.

## ✨ Features

- **8 Beautiful Sections:**
  - 🌷 Landing Page with floating petals and blooming pink lilies
  - 🌸 Pink Lily Comparison - grace, nurturing, motherly love
  - 🎬 Memory Videos with floral frames
  - 📸 Polaroid-style Photo Gallery
  - 💌 Emotional Letter Generator
  - 🌼 Birthday Wishes Garden
  - ♾️ Forever Besties Section with pink lily arch
  - 🎁 Surprise Popup with confetti & heart explosion

- **Premium Animations:**
  - Floating petals & sparkles
  - Blooming flowers
  - Heartbeat effects
  - Glowing effects
  - Smooth scroll animations
  - Typing effects

- **🎨 Dreamy Aesthetic:**
  - Blush pink, soft coral, lavender color palette
  - Pink lily theme throughout
  - Glassmorphism effects
  - Soft pink glows and shadows

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📝 Customization Guide

### 1. Add Photos
Place your photos in `public/photos/` and name them:
- `photo1.jpg` - Our happiest day
- `photo2.jpg` - Laughing until we cried
- `photo3.jpg` - Forever together

Then update `src/components/PhotoGallery.jsx` to display actual images instead of placeholders.

### 2. Add Videos
Update `src/components/MemoryVideos.jsx`:

**For YouTube videos:**
```javascript
{
  type: 'youtube',
  url: 'https://www.youtube.com/embed/YOUR_VIDEO_ID',
  caption: 'Your caption here'
}
```

**For direct video files:**
Place videos in `public/` and reference them.

### 3. Add Background Music
1. Add your music file to `public/music/` (e.g., `soft-instrumental.mp3`)
2. Update `src/App.jsx`:
```javascript
<audio ref={audioRef} loop>
  <source src="/music/soft-instrumental.mp3" type="audio/mpeg" />
</audio>
```

### 4. Customize the Letter
Edit the letter text in `src/components/LetterGenerator.jsx` in the `letter` constant.

### 5. Edit Colors
All colors are defined in `src/index.css` under CSS variables:
```css
:root {
  --sunflower-yellow: #FFD700;
  --blush-pink: #FFB6C1;
  /* ... more colors */
}
```

## 🌐 Deploy to Vercel

### Option 1: Using Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: Using Vercel Dashboard
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite settings
6. Click "Deploy"

The site is already configured for Vercel with `vercel.json` ✅

## 📱 Fully Responsive

The website automatically adjusts for:
- Desktop computers
- Tablets
- Mobile phones

## 🎨 Tech Stack

- **Framework:** Vite + React
- **Styling:** Vanilla CSS with extensive animations
- **Deployment:** Vercel-ready
- **Fonts:** Google Fonts (Playfair Display, Quicksand, Dancing Script)

## 💖 Made with Love

Created with care by Rami for his bestfriend Faar.

*May our friendship bloom forever like the pink lilies in this garden* 🌸💖♾️

---

## 📞 Need Help?

- Check browser console for any errors
- Make sure all image/video paths are correct
- Ensure Node.js version is 18+ for best compatibility

Enjoy the birthday surprise! 🎉💕
