# 🏆 The Olympics — Website

Vintage 70s Appalachian summer vibes. Annual competition. Bring your game.

## Setup

### 1. Add Your Google Forms

**Availability Poll:**
- Open your Google Form → Send → Embed (`<>`) → copy iframe
- Paste it in `index.html` where it says `<!-- PASTE YOUR AVAILABILITY FORM IFRAME HERE -->`

**Questionnaire:**
- Same process for the questionnaire form
- Paste in `index.html` where it says `<!-- PASTE YOUR QUESTIONNAIRE FORM IFRAME HERE -->`

### 2. Show Live Responses from Google Sheets

1. Open the Google Sheet linked to your Form responses
2. **File → Share → Publish to web → Sheet1 → JSON → Publish**
3. Copy the URL
4. Open `js/main.js` and paste the URL into `RESPONSES_SHEET_URL`
5. Adjust `COL_NAME` and `COL_RESPONSE` to match your form's column order

### 3. Add Photos

- Drop images into the `/images` folder
- In `index.html`, add entries inside `<div id="gallery-grid">`:

```html
<div class="gallery-item">
  <img src="images/your-photo.jpg" alt="Description">
</div>
```

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "The Olympics site - initial build"
git remote add origin https://github.com/YOUR_USERNAME/the-olympics.git
git push -u origin main
```

Then in GitHub → Settings → Pages → Source: `main` branch → `/root`

Site will be live at: `https://YOUR_USERNAME.github.io/the-olympics`
