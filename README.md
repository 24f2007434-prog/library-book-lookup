# Library Book Lookup PWA

A beginner-level Progressive Web Application to search a small sample library catalogue by book title or author and view availability.

## Files
- `index.html` - page structure
- `style.css` - basic design
- `script.js` - book search
- `manifest.json` - PWA app information
- `service-worker.js` - basic offline caching

## Run
Open `index.html` using a local server. Service workers generally require HTTPS or localhost.

## Technology justification
- HTML: creates the page using simple tags such as headings, input, button and paragraph.
- CSS: adds a basic layout and readable design.
- JavaScript: searches the sample book list and displays book details.
- Web App Manifest: gives the application its name and standalone display settings so it can be installed.
- Service Worker: caches the main files and helps the app load offline after the first successful visit.

This is a small demonstration project. The book records are sample data stored in JavaScript; it does not use a database or live library system.
