/* ============================================================
   THE OLYMPICS — Main JavaScript
   ============================================================ */

// ── CONFIG ──────────────────────────────────────────────────
// To connect your Google Form responses, paste your published
// Google Sheets JSON URL below.
// How to get it:
//   1. Open your Google Sheet (linked to your Form responses)
//   2. File → Share → Publish to web → Sheet1 → JSON → Publish
//   3. Copy the URL and paste it here
const RESPONSES_SHEET_URL = '';  // ← PASTE YOUR SHEET JSON URL HERE

// Column indices in your Google Sheet (0-based)
// Adjust these to match your form's columns
const COL_NAME = 1;       // Column B: Name
const COL_RESPONSE = 2;   // Column C: Main response/answer

// ── SMOOTH SCROLL ───────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── LOAD GOOGLE SHEET RESPONSES ─────────────────────────────
async function loadResponses() {
  const container = document.getElementById('responses-container');
  if (!container) return;

  if (!RESPONSES_SHEET_URL) {
    container.innerHTML = `
      <div class="loading-responses">
        <p>📋 Responses will appear here once the Google Sheet is connected.</p>
        <p style="margin-top:0.5rem; font-size:0.8rem; opacity:0.6;">
          (See the CONFIG section in js/main.js to set up your Sheet URL)
        </p>
      </div>`;
    return;
  }

  container.innerHTML = '<div class="loading-responses"><p>Loading responses...</p></div>';

  try {
    const response = await fetch(RESPONSES_SHEET_URL);
    const data = await response.json();
    const rows = data.feed?.entry || data.values || [];

    if (rows.length === 0) {
      container.innerHTML = '<div class="loading-responses"><p>No responses yet — be the first! 🏆</p></div>';
      return;
    }

    // Handle Google Sheets JSON v4 format
    let entries = [];
    if (data.values) {
      // Sheets API v4
      entries = data.values.slice(1); // skip header row
    } else if (data.feed && data.feed.entry) {
      // Older JSON published format
      entries = data.feed.entry.map(e => {
        const cells = [];
        Object.keys(e).filter(k => k.startsWith('gsx$')).forEach(k => {
          cells.push(e[k].$t);
        });
        return cells;
      });
    }

    if (entries.length === 0) {
      container.innerHTML = '<div class="loading-responses"><p>No responses yet — be the first! 🏆</p></div>';
      return;
    }

    container.innerHTML = entries.map(row => `
      <div class="response-card">
        <div class="resp-name">${escapeHtml(row[COL_NAME] || 'Anonymous Competitor')}</div>
        <p>${escapeHtml(row[COL_RESPONSE] || '')}</p>
      </div>
    `).join('');

  } catch (err) {
    console.error('Failed to load responses:', err);
    container.innerHTML = `
      <div class="loading-responses">
        <p>Could not load responses right now.</p>
        <p style="font-size:0.8rem; margin-top:0.5rem; opacity:0.6;">Check the browser console for details.</p>
      </div>`;
  }
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ── FADE-IN ANIMATION ────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  loadResponses();
});

// ── REFRESH RESPONSES BUTTON ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('refresh-responses');
  if (btn) {
    btn.addEventListener('click', () => {
      loadResponses();
    });
  }
});
