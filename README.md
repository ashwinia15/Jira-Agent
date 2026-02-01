# Jira Chat Assistant

A ChatGPT-style interface for interacting with Jira through natural language.

## Features

- 💬 ChatGPT-like chat interface
- 🎫 Create, update, and search Jira tickets
- 📝 Markdown rendering with code highlighting
- ✏️ Edit, copy, delete, and regenerate messages
- 💾 Multiple conversation threads with persistence
- 🎯 Real-time ticket status updates
- ♿ WCAG 2.1 AA accessible

## Tech Stack

- **React 18** + TypeScript
- **Redux Toolkit** - State management
- **TailwindCSS** - Styling
- **Vite** - Build tool
- **Axios** - HTTP client
- **react-markdown** - Markdown rendering
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Chat/              # Chat-related components
│   └── ui/                # Reusable UI components
├── store/                 # Redux store and slices
├── services/              # API services
├── hooks/                 # Custom React hooks
├── utils/                 # Utility functions
├── types/                 # TypeScript type definitions
└── styles/                # Global styles
```

## API Configuration

Update the API endpoint in `vite.config.ts`:

```typescript
proxy: {
  '/api': {
    target: 'http://your-backend-url:8000',
    changeOrigin: true,
  },
}
```

## Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## Usage

1. Click "New Chat" to start a conversation
2. Type your message (e.g., "Create a ticket for login bug")
3. Press Enter or click Send
4. View Jira tickets as interactive cards
5. Click ticket links to open in Jira
6. Edit messages by hovering and clicking "Edit"

## Keyboard Shortcuts

- `Enter` - Send message
- `Shift + Enter` - New line
- `Tab` - Navigate between elements
- `Esc` - Cancel edit mode

## Accessibility

- Full keyboard navigation support
- ARIA labels and landmarks
- Screen reader compatible
- High contrast mode support
- 4.5:1 minimum color contrast

## License

MIT
