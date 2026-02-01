# 🚀 Getting Started with Jira Chat Assistant

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Git** (optional, for version control)

---

## Installation Steps

### Step 1: Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

This will install all required dependencies including:
- React 18
- Redux Toolkit
- TailwindCSS
- Axios
- react-markdown
- And more...

**Wait for installation to complete** (may take 2-3 minutes)

---

### Step 2: Configure Environment

Create a `.env` file in the root directory:

```bash
# Windows (Command Prompt)
copy .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env

# macOS/Linux
cp .env.example .env
```

Or manually create `.env` file with:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

> **Note**: Update the URL to match your backend API endpoint

---

### Step 3: Start Development Server

```bash
npm run dev
```

You should see output like:

```
VITE v5.0.12  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h to show help
```

---

### Step 4: Open in Browser

Navigate to: **http://localhost:3000**

You should see the Jira Chat Assistant interface! 🎉

---

## First Time Usage

### Creating Your First Conversation

1. **Automatic Creation**: A conversation is automatically created when you first load the app
2. **Manual Creation**: Click the "**+ New Chat**" button in the top right

### Sending Messages

1. Type your message in the input box at the bottom
2. Press **Enter** to send (or click the send button)
3. Use **Shift + Enter** for new lines

### Example Messages to Try:

```
Create a ticket for login page bug
```

```
Show me all high priority tickets assigned to me
```

```
Update ticket JIRA-123 status to In Progress
```

---

## Features Overview

### ✅ What Works Right Now

| Feature | Description |
|---------|-------------|
| **Multiple Conversations** | Create and switch between different chat threads |
| **Message Editing** | Edit your sent messages by hovering and clicking "Edit" |
| **Copy Messages** | Copy message content to clipboard |
| **Delete Messages** | Remove messages from conversation |
| **Regenerate AI Response** | Get a new AI response for the same question |
| **Markdown Support** | Formatted text, code blocks, lists, tables |
| **Jira Ticket Cards** | Interactive cards with ticket information |
| **Open in Jira** | Click ticket IDs to open in Jira |
| **Typing Indicator** | See when AI is responding |
| **Error Handling** | Retry failed messages |
| **Persistence** | Conversations saved to localStorage |
| **Character Limit** | 4000 character limit with counter |
| **Responsive Design** | Works on mobile and desktop |

---

## Testing Without Backend

If your backend is not ready yet, you can test the UI with mock data:

### Option 1: Use Mock API (Recommended for Development)

Edit `src/services/api.ts` and replace the `sendMessage` function:

```typescript
sendMessage: async (data: SendMessageRequest): Promise<SendMessageResponse> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Mock response
  return {
    messageId: generateId(),
    response: `I've processed your request: "${data.message}"\n\nHere's a sample ticket for you:`,
    metadata: {
      action: 'create',
      ticket: {
        id: 'JIRA-' + Math.floor(Math.random() * 1000),
        title: data.message.slice(0, 50),
        status: 'Open',
        priority: 'High',
        assignee: 'John Doe',
        url: 'https://yourcompany.atlassian.net/browse/JIRA-123'
      }
    },
    timestamp: new Date().toISOString()
  };
},
```

### Option 2: Use JSON Server (Quick Mock Backend)

1. Install JSON Server globally:

```bash
npm install -g json-server
```

2. Create `db.json` in project root:

```json
{
  "conversations": [],
  "messages": []
}
```

3. Run JSON Server:

```bash
json-server --watch db.json --port 8000
```

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Send message |
| `Shift + Enter` | New line in message |
| `Tab` | Navigate between elements |
| `Esc` | Cancel edit mode |

---

## Common Issues & Solutions

### Issue 1: "npm install" fails

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue 2: Port 3000 already in use

**Solution**: Change port in `vite.config.ts`:

```typescript
server: {
  port: 3001, // Change to any available port
}
```

### Issue 3: API calls return 404

**Checklist**:
- ✅ Backend server is running
- ✅ `.env` file exists with correct API URL
- ✅ CORS enabled on backend
- ✅ API endpoint matches expected format

### Issue 4: Blank white screen

**Solution**:
1. Open browser console (F12)
2. Check for JavaScript errors
3. Verify all dependencies installed: `npm install`
4. Clear browser cache: Ctrl+Shift+Delete

### Issue 5: TypeScript errors in IDE

**Solution**:
```bash
# Restart TypeScript server in VS Code
Ctrl+Shift+P → "TypeScript: Restart TS Server"

# Or check for errors
npx tsc --noEmit
```

---

## Browser Support

| Browser | Minimum Version |
|---------|----------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

---

## Development Tips

### Hot Reload

The development server automatically reloads when you save files. No need to manually refresh!

### Redux DevTools

Install [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools) to inspect state:

1. Install extension for your browser
2. Open DevTools (F12)
3. Click "Redux" tab
4. View actions and state changes

### React DevTools

Install [React DevTools](https://react.dev/learn/react-developer-tools) for component inspection

### VS Code Extensions (Recommended)

- **ES7+ React/Redux/React-Native snippets**
- **Tailwind CSS IntelliSense**
- **ESLint**
- **Prettier**

---

## Build for Production

When ready to deploy:

```bash
# Build optimized production bundle
npm run build

# Output will be in dist/ folder
```

### Test Production Build Locally

```bash
npm run preview
```

---

## Next Steps

1. ✅ **Customize Colors**: Edit `tailwind.config.js`
2. ✅ **Connect Backend**: Update API endpoint in `.env`
3. ✅ **Add Analytics**: Integrate Google Analytics or Mixpanel
4. ✅ **Deploy**: Use Vercel, Netlify, or your preferred host

---

## Project Structure Quick Reference

```
src/
├── components/
│   ├── Chat/           ← All chat-related components
│   └── ui/             ← Reusable UI components
├── store/              ← Redux state management
├── services/           ← API calls
├── hooks/              ← Custom React hooks
├── utils/              ← Helper functions
├── types/              ← TypeScript definitions
└── styles/             ← Global CSS
```

---

## Need Help?

1. Check `INSTRUCTIONS.md` for detailed setup
2. Review `README.md` for project overview
3. Check browser console for errors
4. Verify backend API is responding correctly

---

## Demo Usage Example

### Scenario: Create a Ticket

1. Open chat window
2. Type: `"Create a ticket for fixing the login button on the homepage"`
3. Press Enter
4. AI responds with ticket creation confirmation
5. See interactive ticket card with JIRA link
6. Click "Open in Jira" to view ticket

### Scenario: Edit Message

1. Hover over your sent message
2. Click three-dot menu (⋮)
3. Click "Edit"
4. Modify text
5. Click "Save"
6. AI generates new response based on edited message

---

**🎉 You're all set! Happy chatting!**

---

**Last Updated**: January 31, 2026  
**Version**: 1.0.0
