# Jira Chat Assistant - Setup Instructions

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

---

## 📦 Project Structure

```
jira-chat-assistant/
├── src/
│   ├── components/
│   │   ├── Chat/           # Chat components
│   │   │   ├── ChatWindow.tsx
│   │   │   ├── ChatHeader.tsx
│   │   │   ├── ChatSidebar.tsx
│   │   │   ├── MessageList.tsx
│   │   │   ├── Message.tsx
│   │   │   ├── MessageInput.tsx
│   │   │   ├── MessageActions.tsx
│   │   │   ├── JiraTicketCard.tsx
│   │   │   ├── TypingIndicator.tsx
│   │   │   └── ErrorMessage.tsx
│   │   └── ui/             # Reusable UI components
│   │       ├── Button.tsx
│   │       ├── TextArea.tsx
│   │       ├── Card.tsx
│   │       ├── Toast.tsx
│   │       └── Spinner.tsx
│   ├── store/              # Redux store
│   │   ├── store.ts
│   │   ├── chatSlice.ts
│   │   └── selectors.ts
│   ├── services/           # API services
│   │   └── api.ts
│   ├── hooks/              # Custom hooks
│   │   └── useChat.ts
│   ├── utils/              # Utility functions
│   │   ├── cn.ts
│   │   ├── formatters.ts
│   │   ├── storage.ts
│   │   └── markdown.ts
│   ├── types/              # TypeScript types
│   │   └── chat.types.ts
│   ├── styles/             # Global styles
│   │   └── index.css
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

---

## 🔌 Backend API Integration

### Expected API Endpoints

#### 1. Send Message

```typescript
POST /api/chat/message

Request:
{
  "conversationId": "string",
  "message": "string",
  "userId": "string | null"
}

Response:
{
  "messageId": "string",
  "response": "string",
  "metadata": {
    "action": "create" | "update" | "search",
    "ticket": {
      "id": "string",
      "title": "string",
      "status": "string",
      "priority": "Low" | "Medium" | "High" | "Critical",
      "assignee": "string",
      "url": "string"
    }
  },
  "timestamp": "ISO 8601 string"
}
```

#### 2. Get Conversation

```typescript
GET /api/chat/conversations/:id

Response:
{
  "id": "string",
  "title": "string",
  "createdAt": "ISO 8601 string",
  "updatedAt": "ISO 8601 string",
  "messages": Message[]
}
```

#### 3. Create Conversation

```typescript
POST /api/chat/conversations

Response:
{
  "id": "string",
  "createdAt": "ISO 8601 string"
}
```

#### 4. Delete Conversation

```typescript
DELETE /api/chat/conversations/:id

Response: 204 No Content
```

---

## 🧪 Testing Without Backend

For testing the UI without a backend, you can modify `src/services/api.ts` to return mock data:

```typescript
// Mock implementation for testing
export const chatApi = {
  sendMessage: async (data: SendMessageRequest): Promise<SendMessageResponse> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      messageId: generateId(),
      response: "This is a mock response. I've created ticket JIRA-123 for you.",
      metadata: {
        action: 'create',
        ticket: {
          id: 'JIRA-123',
          title: data.message,
          status: 'Open',
          priority: 'High',
          assignee: 'John Doe',
          url: 'https://yourcompany.atlassian.net/browse/JIRA-123'
        }
      },
      timestamp: new Date().toISOString()
    };
  },
  // ... other methods
};
```

---

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize colors:

```javascript
colors: {
  primary: {
    500: '#1976D2',  // Change primary color
  },
  // ... other colors
}
```

### API Endpoint

Update `VITE_API_BASE_URL` in `.env` file

### Character Limit

Edit `src/components/Chat/MessageInput.tsx`:

```typescript
const MAX_CHARACTERS = 4000; // Change limit
const SHOW_COUNTER_AT = 3800; // When to show counter
```

### Message Display Limit

Currently shows last 10 messages. To change, edit `src/store/selectors.ts`:

```typescript
return activeConversation.messages.slice(-10); // Change number
```

---

## 🔧 Build for Production

```bash
npm run build
```

Output will be in `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## 🐛 Troubleshooting

### Issue: Module not found errors

**Solution**: Clear node_modules and reinstall

```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Vite not starting

**Solution**: Check if port 3000 is available or change port in `vite.config.ts`

### Issue: API calls failing

**Solution**: 
1. Check `.env` file exists and has correct API URL
2. Check backend is running
3. Check CORS settings on backend

### Issue: TypeScript errors

**Solution**: Restart TypeScript server in your IDE or run:

```bash
npx tsc --noEmit
```

---

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🔐 Security Notes

1. Never commit `.env` file to version control
2. Use environment variables for sensitive data
3. Sanitize user input on backend
4. Implement rate limiting on API endpoints
5. Use HTTPS in production

---

## 📚 Key Features Implemented

- ✅ ChatGPT-style chat interface
- ✅ Multiple conversation threads
- ✅ Conversation persistence (localStorage)
- ✅ Message editing, copying, deleting
- ✅ AI response regeneration
- ✅ Markdown rendering with syntax highlighting
- ✅ Jira ticket cards with external links
- ✅ Typing indicator
- ✅ Error handling with retry
- ✅ Character limit (4000 chars)
- ✅ Keyboard shortcuts (Enter/Shift+Enter)
- ✅ Responsive design (mobile + desktop)
- ✅ Accessible (WCAG 2.1 AA compliant)
- ✅ Last 10 messages display
- ✅ Real-time conversation updates

---

## 🚧 Future Enhancements (Phase 2)

- [ ] File uploads
- [ ] Suggested prompts/quick actions
- [ ] Conversation search
- [ ] Export chat (PDF/Markdown)
- [ ] Dark mode
- [ ] WebSocket real-time updates
- [ ] Voice input
- [ ] Better error states
- [ ] Optimistic UI updates

---

## 📞 Support

For questions or issues:
1. Check this documentation
2. Review the PRD (Product Requirements Document)
3. Check console for error messages
4. Verify API responses match expected format

---

**Last Updated**: January 31, 2026
