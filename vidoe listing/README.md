# PremiumTube - YouTube Style Video Listing

A high-performance, visually stunning video listing interface built with React and Vanilla CSS. This project demonstrates modern web design principles including glassmorphism, responsive grid layouts, and custom parsing for YouTube API data.

![Preview Placeholder](https://via.placeholder.com/1200x600/0f0f0f/ffffff?text=PremiumTube+UI+Preview)

## ✨ Features

- **Dynamic Data Fetching**: Consumes the FreeAPI YouTube endpoint for real-time video data.
- **YouTube Aesthetics**: Dark mode interface with a 1:1 match of modern YouTube's layout.
- **Intelligent Parsing**: 
  - Converts ISO 8601 durations (PT19M35S) to human-readable timestamps (19:35).
  - Formats view counts (1.2M, 450K) and relative time (2 days ago).
- **Responsive Design**: Fluid grid system that adapts from mobile phones to ultra-wide monitors.
- **Skeleton Loading**: Premium loading experience with shimmering animation placeholders.
- **Vanilla CSS**: Zero-dependency styling for maximum performance and design flexibility.

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Styling**: Vanilla CSS (Custom Properties, Flexbox, Grid)
- **API**: [FreeAPI YouTube Public Endpoint](https://api.freeapi.app/)

## 🛠️ Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

```text
src/
├── components/
│   ├── Header.jsx      # Top navigation and search
│   ├── Sidebar.jsx     # Navigation sidebar
│   ├── VideoCard.jsx   # Individual video display logic
│   └── VideoGrid.jsx   # Responsive grid and skeletons
├── utils/
│   └── formatters.js   # Parsing and formatting logic
├── App.jsx             # Main logic and data fetching
└── index.css           # Global styles and design system
```

