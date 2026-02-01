# Jira Chat Assistant

A ChatGPT-style interface for interacting with Jira through natural language, powered by AI agents.

## ✨ Features

- 💬 **ChatGPT-like Interface** - Intuitive chat experience
- 🎫 **Smart Ticket Management** - Create, update, and search Jira tickets using natural language
- 🔍 **Semantic Search** - Find similar tickets with AI-powered similarity scores
- 📊 **Real-Time Streaming** - See AI processing steps in real-time (SSE)
- 🎯 **Multiple Operation Types** - Search (SIMILAR), Create (CREATED), Update (UPDATED)
- 📝 **Rich Markdown** - Code highlighting, tables, and formatting support
- ✏️ **Message Actions** - Edit, copy, delete, and regenerate messages
- 💾 **Conversation History** - Multiple threads with local persistence
- 🏷️ **Operation Badges** - Visual indicators for different response types
- 📈 **Similarity Scores** - See how well tickets match your query (0-100%)
- 🔗 **Direct Jira Links** - One-click access to tickets in Jira
- ♿ **Fully Accessible** - WCAG 2.1 AA compliant with screen reader support

## 🛠️ Tech Stack

- **React 18** + **TypeScript** - Modern UI framework with type safety
- **Redux Toolkit** - Predictable state management
- **TailwindCSS** - Utility-first styling
- **Vite** - Lightning-fast build tool
- **Server-Sent Events (SSE)** - Real-time streaming updates
- **react-markdown** - Rich markdown rendering with syntax highlighting
- **Lucide React** - Beautiful icon library
- **Native Fetch API** - Streaming support for SSE

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** 
- **Backend API** running on `http://localhost:8000`
- **Jira Instance** URL

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cat > .env << EOF
VITE_API_BASE_URL=http://localhost:8000
VITE_JIRA_URL=https://your-domain.atlassian.net
EOF

# 3. Start development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Quick Test

Try these commands in the chat:

```
Find tickets about login issues
Create a bug for payment gateway timeout
Update SCRUM-5 priority to High
```

📖 **See [QUICK_START.md](./QUICK_START.md) for detailed setup guide**

## 📁 Project Structure

```
src/
├── components/
│   ├── Chat/
│   │   ├── ChatWindow.tsx          # Main chat interface
│   │   ├── MessageList.tsx         # Message display with streaming
│   │   ├── Message.tsx             # Individual message with badges
│   │   ├── JiraTicketCard.tsx      # Ticket display with similarity scores
│   │   ├── TypingIndicator.tsx     # Real-time streaming status
│   │   ├── MessageInput.tsx        # User input
│   │   └── ...
│   └── ui/                         # Reusable UI components
├── hooks/
│   └── useChat.ts                  # Chat logic with streaming support
├── services/
│   └── api.ts                      # API client with SSE support
├── store/
│   ├── chatSlice.ts                # Redux state with streaming
│   └── selectors.ts                # Redux selectors
├── types/
│   └── chat.types.ts               # TypeScript types (API contract)
├── utils/                          # Utility functions
└── styles/                         # Global styles
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
# Backend API URL
VITE_API_BASE_URL=http://localhost:8000

# Jira Instance URL (for ticket links)
VITE_JIRA_URL=https://your-domain.atlassian.net
```

### API Endpoints

The frontend integrates with these backend endpoints:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/chat` | POST | Synchronous chat (complete response) |
| `/chat/stream` | POST | Streaming chat with SSE (real-time updates) |
| `/health` | GET | Health check |
| `/stats` | GET | Vector store statistics |
| `/sync` | POST | Trigger ticket synchronization |

📖 **See [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) for full API documentation**

## 💡 Usage

### Basic Workflow

1. **Start Chatting** - Type your question in natural language
2. **Watch Real-Time Updates** - See AI processing steps:
   - 🚀 Processing your request...
   - 🛡️ Validating request...
   - 🧠 Analyzing intent...
   - 🔍 Searching for similar tickets...
3. **View Results** - Get AI response with operation badge:
   - 🔍 **Similar Tickets** (Blue) - Search results with similarity scores
   - ➕ **Ticket Created** (Green) - New ticket confirmation
   - ✏️ **Ticket Updated** (Orange) - Update confirmation
4. **Explore Tickets** - Click cards to view details or open in Jira
5. **Continue Conversation** - Ask follow-up questions

### Example Queries

**Search for Tickets:**
```
Find all high priority bugs
Show me tickets about authentication
Search for payment related issues
```

**Create Tickets:**
```
Create a bug for login page not loading
Add a new feature request for dark mode
Create a high priority task for database migration
```

**Update Tickets:**
```
Update SCRUM-5 status to In Progress
Change SCRUM-10 priority to High
Set SCRUM-15 to Done
```

### Message Actions

- **Edit** - Modify your message and regenerate response
- **Copy** - Copy message content to clipboard
- **Delete** - Remove message from conversation
- **Regenerate** - Get a new AI response (assistant messages only)
- **Retry** - Retry failed requests (error messages only)

## ⌨️ Keyboard Shortcuts

- **Enter** - Send message
- **Shift + Enter** - New line in message input
- **Tab** - Navigate between elements
- **Esc** - Cancel edit mode
- **Ctrl/Cmd + K** - Focus search (when implemented)

## ♿ Accessibility

- **Full Keyboard Navigation** - All features accessible via keyboard
- **ARIA Labels & Landmarks** - Semantic HTML with proper ARIA attributes
- **Screen Reader Support** - Live regions announce streaming updates
- **High Contrast Mode** - Supports system color preferences
- **Color Contrast** - 4.5:1 minimum for text, 3:1 for UI elements
- **Focus Indicators** - Visible focus outlines on all interactive elements
- **WCAG 2.1 AA Compliant** - Meets accessibility standards

## 🎨 UI Features

### Real-Time Streaming
Watch the AI work in real-time with live status updates:
- 🚀 Processing your request...
- 🛡️ Validating request...
- 🧠 Analyzing intent...
- 🔍 Searching for similar tickets...
- ✅ Found 3 similar tickets

### Operation Type Badges
Visual indicators for different response types:
- 🔍 **Similar Tickets** (Blue badge) - Search results
- ➕ **Ticket Created** (Green badge) - New ticket
- ✏️ **Ticket Updated** (Orange badge) - Modified ticket

### Ticket Cards
Rich ticket display with:
- **Ticket Key** - Clickable link to Jira (e.g., SCRUM-123)
- **Summary** - Ticket title
- **Description** - Full description (truncated to 3 lines)
- **Status** - With emoji indicators (🟢 To Do, 🟡 In Progress, ✅ Done)
- **Priority** - Color-coded badges (High, Medium, Low)
- **Similarity Score** - Percentage match for search results (e.g., 89% match)

### Multiple Tickets
Display multiple tickets per response:
- All matching tickets shown at once
- Sorted by relevance (similarity score)
- Individual cards for each ticket

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Get started in 5 minutes
- **[INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)** - Complete API integration guide
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Technical implementation details
- **[API_INTEGRATION.md](./API_INTEGRATION.md)** - Original API requirements

## 🧪 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check

# Lint code
npm run lint

# Format code
npm run format
```

### Testing

```bash
# Run unit tests (when implemented)
npm run test

# Run E2E tests (when implemented)
npm run test:e2e
```

## 🐛 Troubleshooting

### Backend Connection Issues

**Error:** "Failed to connect to server"

**Solution:**
1. Verify backend is running: `curl http://localhost:8000/health`
2. Check `VITE_API_BASE_URL` in `.env`
3. Ensure CORS is enabled in backend

### Streaming Not Working

**Error:** No real-time updates shown

**Solution:**
1. Check browser supports Server-Sent Events (all modern browsers do)
2. Verify `/chat/stream` endpoint is accessible
3. Check network tab for SSE connection

### Jira Links Broken

**Error:** Links go to wrong domain

**Solution:**
Update `VITE_JIRA_URL` in `.env` with your Jira instance URL

### No Tickets Displayed

**Error:** Backend returns empty tickets array

**Solution:**
1. Check backend has synced tickets: `curl http://localhost:8000/stats`
2. Trigger manual sync: `curl -X POST http://localhost:8000/sync`
3. Verify Jira credentials in backend `.env`

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

Output will be in `dist/` folder.

### Docker Deployment (Recommended)

#### Quick Start

```bash
# Production build
docker build -t jira-assistant-frontend .
docker run -d -p 3000:80 jira-assistant-frontend

# Development with hot reload
docker-compose -f docker-compose.dev.yml up

# Full stack
docker-compose up
```

#### Docker Features
- ✅ Multi-stage optimized build (~50MB)
- ✅ Nginx production server
- ✅ Gzip compression
- ✅ Security headers
- ✅ Health checks
- ✅ Hot reload in dev mode

📖 **See [DOCKER_DEPLOYMENT.md](./DOCKER_DEPLOYMENT.md) for complete Docker guide**

### Environment Variables

Set these in your production environment:

```env
VITE_API_BASE_URL=https://api.your-domain.com
VITE_JIRA_URL=https://your-domain.atlassian.net
```

### Deployment Options

- **Docker** (Recommended) - Use provided `Dockerfile` and `docker-compose.yml`
- **Vercel** - `vercel deploy`
- **Netlify** - `netlify deploy --prod`
- **AWS ECS** - Deploy Docker image to ECS
- **Kubernetes** - Use Helm charts or kubectl
- **AWS S3 + CloudFront** - Upload `dist/` folder

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT

## 🙏 Acknowledgments

- Built with [React](https://react.dev/)
- Styled with [TailwindCSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)
- Markdown rendering by [react-markdown](https://github.com/remarkjs/react-markdown)

## License

MIT
