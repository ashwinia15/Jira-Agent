# Quick Start Guide - Jira Assistant Frontend

Get up and running with the Jira Assistant in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- Backend API running on `http://localhost:8000`
- Jira instance URL

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create `.env` file:

```bash
# Copy example
cat > .env << EOF
VITE_API_BASE_URL=http://localhost:8000
VITE_JIRA_URL=https://your-domain.atlassian.net
EOF
```

Replace `your-domain` with your actual Jira domain.

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Quick Test

### Test 1: Search for Tickets

Type in the chat:
```
Find tickets about login issues
```

**Expected Result:**
- See streaming status updates (🔍 Searching...)
- Blue "Similar Tickets" badge
- Multiple tickets with similarity scores
- Each ticket shows: key, summary, description, status, priority

### Test 2: Create a Ticket

Type in the chat:
```
Create a bug for payment gateway timeout with high priority
```

**Expected Result:**
- See streaming status updates (🎉 Creating...)
- Green "Ticket Created" badge
- New ticket with generated key (e.g., SCRUM-45)
- Success message

### Test 3: Update a Ticket

Type in the chat:
```
Update SCRUM-5 priority to High
```

**Expected Result:**
- See streaming status updates (✏️ Updating...)
- Orange "Ticket Updated" badge
- Updated ticket information
- Confirmation message

## Features Overview

### Real-Time Streaming
Watch the AI work in real-time:
- 🚀 Processing your request...
- 🛡️ Validating request...
- 🧠 Analyzing intent...
- 🔍 Searching for similar tickets...
- ✅ Found 3 similar tickets

### Ticket Display
- **Similarity Scores**: See how well tickets match (e.g., 89% match)
- **Status Emojis**: 🟢 To Do, 🟡 In Progress, ✅ Done
- **Priority Badges**: Color-coded (High = Orange, Medium = Blue, Low = Gray)
- **Direct Links**: Click to open in Jira

### Operation Types
- 🔍 **Similar Tickets** (Blue) - Search results
- ➕ **Ticket Created** (Green) - New ticket
- ✏️ **Ticket Updated** (Orange) - Modified ticket

## Troubleshooting

### Backend Not Running

**Error:** "Failed to connect to server"

**Solution:**
```bash
# Start backend in separate terminal
cd backend
python main.py
```

### Wrong Jira URL

**Error:** Ticket links go to wrong domain

**Solution:** Update `.env`:
```env
VITE_JIRA_URL=https://correct-domain.atlassian.net
```

### No Tickets Found

**Error:** "No similar tickets found"

**Solution:**
- Check backend has synced tickets
- Call `/stats` endpoint to verify: `curl http://localhost:8000/stats`
- Trigger manual sync: `curl -X POST http://localhost:8000/sync`

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check

# Lint
npm run lint

# Format code
npm run format
```

## Project Structure

```
src/
├── components/
│   └── Chat/
│       ├── ChatWindow.tsx       # Main chat interface
│       ├── MessageList.tsx      # Message display
│       ├── Message.tsx          # Individual message
│       ├── JiraTicketCard.tsx   # Ticket display
│       ├── TypingIndicator.tsx  # Streaming status
│       └── MessageInput.tsx     # User input
├── hooks/
│   └── useChat.ts               # Chat logic & API calls
├── services/
│   └── api.ts                   # API client (SSE support)
├── store/
│   ├── chatSlice.ts             # Redux state
│   └── selectors.ts             # Redux selectors
└── types/
    └── chat.types.ts            # TypeScript types
```

## API Endpoints

| Endpoint | Purpose |
|----------|---------|
| `POST /chat` | Synchronous chat (complete response) |
| `POST /chat/stream` | Streaming chat (real-time updates) |
| `GET /health` | Health check |
| `GET /stats` | Vector store statistics |
| `POST /sync` | Trigger ticket sync |

## Example Queries

### Search Queries
- "Find all high priority bugs"
- "Show me tickets about authentication"
- "Search for payment related issues"

### Create Queries
- "Create a bug for login page not loading"
- "Add a new feature request for dark mode"
- "Create a high priority task for database migration"

### Update Queries
- "Update SCRUM-5 status to In Progress"
- "Change SCRUM-10 priority to High"
- "Set SCRUM-15 to Done"

## Tips

1. **Be Specific**: More details = better results
   - ❌ "Find bugs"
   - ✅ "Find high priority bugs related to login authentication"

2. **Use Natural Language**: No special syntax needed
   - ✅ "Create a bug for payment timeout"
   - ✅ "Make a new ticket about the checkout issue"

3. **Watch Streaming Status**: See what the AI is doing in real-time

4. **Check Similarity Scores**: Higher = better match (80%+ is excellent)

5. **Click Ticket Links**: Open in Jira for full details and actions

## Next Steps

1. ✅ Test basic functionality
2. ✅ Verify ticket links work
3. ✅ Try different query types
4. 📖 Read [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) for details
5. 🔧 Customize UI components as needed
6. 🚀 Deploy to production

## Support

- **Documentation**: See `INTEGRATION_GUIDE.md`
- **API Contract**: See API documentation provided
- **Issues**: Check browser console for errors
- **Backend Logs**: Check backend terminal for API errors

## Production Deployment

### Build

```bash
npm run build
```

Output in `dist/` folder.

### Environment Variables

Set in production:
```env
VITE_API_BASE_URL=https://api.your-domain.com
VITE_JIRA_URL=https://your-domain.atlassian.net
```

### Serve

Use any static file server:
```bash
# Using serve
npx serve dist

# Using nginx, apache, etc.
```

## Health Check

Verify everything is working:

```bash
# Check frontend
curl http://localhost:5173

# Check backend
curl http://localhost:8000/health

# Check stats
curl http://localhost:8000/stats
```

Expected responses:
- Frontend: HTML page
- Health: `{"status":"healthy","service":"jira-assistant"}`
- Stats: `{"total_tickets":142,"dimension":384,"index_path":"..."}`

---

**Ready to go!** 🚀

Start chatting and let the AI help you manage your Jira tickets!
