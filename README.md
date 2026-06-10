# Advance Dermaesthetics By Karen — Website

A multi-page marketing website for **Advance Dermaesthetics By Karen**, a premier med spa in Tamarac, FL specializing in advanced facial & body beauty treatments, laser, and skin care.

## Tech
- Static HTML / CSS / vanilla JavaScript
- Google Fonts (Cormorant Garamond, Jost, Great Vibes)
- No build step required

## Structure
```
site/
  index.html        # Home (animated hero, services, selectable booking)
  services.html     # Categorized, filterable services menu
  about.html        # Brand story & philosophy
  gallery.html      # Image gallery
  book.html         # Booking request form
  contact.html      # Contact info, hours, map
  assets/
    css/styles.css  # Design system & styles
    js/main.js      # Nav, scroll reveal, filters, booking forms
    images/         # Logo
    videos/         # Hero / section videos
```

## Run locally
From the project root:
```bash
python3 -m http.server 5500 --directory site
```
Then open http://localhost:5500

## Notes
- Booking forms are front-end only (show a confirmation). Wire to an email service (e.g. Formspree) to receive submissions.
- Service prices are a starting guide and confirmed at consultation.
