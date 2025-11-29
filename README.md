# Stories - Practice Demo

A frontend-only practice demo project showcasing a social stories feature similar to Instagram Stories. This project demonstrates image upload, base64 storage, fullscreen viewing, and auto-advancing stories functionality.

## ⚠️ Practice Demo Notice

This is a **practice/demonstration project** built for learning purposes. It is not intended for production use. The project uses client-side storage only and has no backend integration.

## ✨ Features

- **Image Upload**: Upload multiple images at once via a simple plus button interface
- **Base64 Storage**: Images are converted to base64 and stored in localStorage
- **Fullscreen Story Viewer**: Click any story to view it in immersive fullscreen mode
- **Auto-Advance**: Stories automatically advance every 5 seconds with visual progress indicators
- **Story Management**: 
  - Delete stories with confirmation dialog
  - Auto-delete stories after 5 minutes
- **Responsive Design**: Dynamic story display based on container width
- **Collapsed Indicator**: Excess stories collapse into a "+X" indicator when space is limited
- **Keyboard Navigation**: 
  - Arrow keys to navigate between stories
  - Escape to close viewer
- **Click Navigation**: Click left/right sides of screen to navigate

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible component primitives (Alert Dialog)
- **Lucide React** - Icons
- **React Helmet Async** - SEO management

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Insta-stories
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📖 Usage

### Adding Stories

1. Click the **plus icon** (dashed circle) in the stories list
2. Select one or multiple images from your device
3. Images will be automatically converted to base64 and added as stories

### Viewing Stories

1. Click on any story circle to open it in fullscreen
2. Stories will automatically advance every 5 seconds
3. Use arrow keys or click left/right sides to navigate manually
4. Press Escape or click the X button to close

### Deleting Stories

1. While viewing a story in fullscreen, click the **trash icon** in the top-right
2. Confirm deletion in the dialog
3. The story will be removed and you'll be taken to the next story

### Story Expiration

- Stories automatically expire and are deleted after **5 minutes**
- Expired stories are cleaned up automatically on page load and every 30 seconds

## 🏗️ Project Structure

```
src/
├── components/
│   ├── reusable/
│   │   └── base-dialog.tsx      # Reusable dialog component
│   ├── stories/
│   │   ├── stories-list.tsx     # Main stories list component
│   │   ├── story-viewer.tsx     # Fullscreen story viewer
│   │   └── index.ts
│   ├── ui/
│   │   ├── alert-dialog.tsx     # Alert dialog UI component
│   │   ├── button.tsx           # Button component
│   │   └── index.ts
│   ├── error-boundary.tsx
│   ├── loading-fallback.tsx
│   └── seo.tsx
├── hooks/
│   └── use-stories.ts           # Stories state management hook
├── layouts/
│   └── root-layout/             # Main layout with header/footer
├── pages/
│   ├── root-page/               # Home page
│   └── not-found/               # 404 page
├── config/                      # Route configuration
├── lib/
│   └── utils.ts                 # Utility functions
└── main.tsx                     # Application entry point
```

## 🎨 Design

- **Color Scheme**: Blue to Cyan to Teal gradient theme
- **Light Mode Only**: Dark mode has been disabled
- **Minimalist Design**: Clean, modern interface focused on the stories feature

## 📝 Key Implementation Details

- **Storage**: Stories are stored in localStorage as base64-encoded images
- **State Management**: Custom React hook (`useStories`) manages stories state
- **Responsive**: Story display adapts to container width dynamically
- **Auto-cleanup**: Expired stories are automatically removed
- **Type Safety**: Full TypeScript implementation

## 🔒 Limitations

- **Frontend Only**: No backend, no user authentication, no cloud storage
- **LocalStorage Only**: Data is stored locally and cleared when browser data is cleared
- **No Image Optimization**: Images are stored as full base64 strings (can be large)
- **No Persistence**: Stories are lost if localStorage is cleared
- **Single User**: No multi-user support

## 📄 License

This is a practice demo project. Feel free to use it for learning purposes.

## 🤝 Contributing

This is a practice/demo project. Contributions are welcome for educational purposes.

---

**Note**: This project is set to `noindex, nofollow` in SEO settings to prevent search engine indexing as it's a practice demo.
