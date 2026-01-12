# AutoPro — Automotive Landing Page

This is a small, responsive static landing page for a high-school level Light Vehicle Vocational Program.

Files created:
- `index.html` — main page (program-focused content: hero, highlights, curriculum, enrollment form)
- `css/styles.css` — stylesheet (responsive + animations)
- `js/script.js` — small interactivity (smooth scroll, form handler, scroll-reveal)

How to open
1. Open `index.html` in your browser (double-click or open via editor).
2. To serve it locally (recommended for testing relative assets), run from a PowerShell terminal in the `landing-automotive` folder:

```powershell
# If you have Python installed
python -m http.server 8000
# Then open http://localhost:8000 in your browser
```

Notes
- This static prototype targets students, parents, and educators interested in a light vehicle vocational program. Replace names, contact info, and scheduling details with your institution's information.
- To integrate with a backend, wire the contact/enrollment form to an API endpoint or school registration system (or a simple serverless function).
- Replace the inline SVG with photos of your workshops and students for better engagement. Add accessibility alt text and captions for images.

Next steps (optional)
- Add real images to `assets/` and update `index.html`.
- Add analytics, SEO meta tags, and accessibility checks.
