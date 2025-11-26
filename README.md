# Intern Test Solutions

This repo contains solutions for three tasks:
- Front-End: Weather web app (no API key required)
- Back-End: Roman numerals converter (with simple tests)
- UX/UI: E-commerce design deliverables

## 1) Front-End: Weather App
Path: `frontend/`

Features:
- Input city name → fetch weather via Open‑Meteo
- Shows: temperature, weather description, humidity, wind speed
- Loading state and error state
- Search history (localStorage)
- Dark/Light mode toggle
- 3-day forecast
- Responsive layout

How to run (Windows PowerShell):
1) Navigate to the folder:
```
cd frontend
```
2) Start a local server (choose one):
- With Python:
```
python -m http.server 8080
```
- With Node (if installed):
```
npx serve -l 8080 --yes .
```
3) Open in browser: `http://localhost:8080`

Notes:
- API: Open‑Meteo geocoding + forecast. No API key needed.
- If nothing appears, check DevTools Console for network errors.

## 2) Back-End: Roman Numerals
Path: `backend/`

Run tests:
```
node backend/romanNumerals.test.js
```
Run CLI:
```
node backend/romanNumerals.js MCMXCIV
```
Expected: `1994`

## 3) UX/UI Deliverables
Path: `ux-ui/README.md`

Includes:
- Information architecture
- User flows
- Wireframes (ASCII)
- Visual/style guidelines
- Accessibility and interaction states
- Deliverables checklist with placeholders for Figma/PDF links

Add your Figma link and exported PDF where indicated.


