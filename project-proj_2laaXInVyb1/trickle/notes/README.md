# QR Corner Overlay

A modern client-side web application for overlaying QR codes onto images.

## Features
- **Themes**: Dark and Light mode support
- Upload main image (JPG, PNG, WebP)
- Upload QR code image
- Customize corner placement (Top-Left, Top-Right, Bottom-Left, Bottom-Right)
- **Custom Positioning**: Move QR code anywhere using X/Y sliders
- **Background Removal**: Automatically remove white background from QR codes
- Adjust size, margin, and opacity
- Live canvas preview
- Download as PNG or JPG

## Technical Implementation
- **Frontend Framework**: React 18 (via CDN)
- **Styling**: Tailwind CSS (via CDN)
- **Icons**: Lucide Icons
- **Logic**: HTML5 Canvas API for image manipulation

## File Structure
- `index.html`: Entry point
- `app.js`: Main application logic
- `components/`: UI components
  - `ImageUploader.js`: File input handling
  - `Controls.js`: Settings UI
  - `CanvasPreview.js`: Canvas rendering logic
  - `Header.js` & `Footer.js`: Layout components

This project runs entirely in the browser without any backend dependencies.