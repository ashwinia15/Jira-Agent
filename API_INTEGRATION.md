# Backend API Integration Guide

This document explains how to integrate the Jira Chat Assistant frontend with your backend API.

---

## API Endpoints Required

### 1. Send Message (Core)

**Endpoint**: `POST /api/chat/message`

**Request Body**:
```json
{
  "conversationId": "uuid-v4-string",
  "message": "Create a ticket for login bug",
  "userId": null
}
```

**Success Response (200)**:
```json
{
  "messageId": "msg-12345",
  "response": "I've created ticket JIRA-123 for the login bug. The ticket is now open and assigned to the development team.",
  "metadata": {
    "action": "create",
    "ticket": {
      "id": "JIRA-123",
      "title": "Fix login bug",
      "status": "Open",
      "priority": "High",
      "assignee": "John Doe",
      "url": "https://yourcompany.atlassian.net/browse/JIRA-123"
    }
  },
  "timestamp": "2026-01-31T10:30:00.000Z"
}
```

**Error Response (422/500)**:
```json
{
  "error": "VALIDATION_ERROR",
  "message": "Failed to create ticket: Missing required field 'priority'",
  "retryable": true
}
```

---

### 2. Get Conversation (Optional)

**Endpoint**: `GET /api/chat/conversations/:conversationId`

**Success Response (200)**:
```json
{
  "id": "conv-uuid",
  "title": "Login Bug Discussion",
  "createdAt": "2026-01-31T09:00:00.000Z",
  "updatedAt": "2026-01-31T10:30:00.000Z",
  "messages": [
    {
      "id": "msg-1",
      "role": "user",
      "content": "Create a ticket for login bug",
      "timestamp": "2026-01-31T10:29:00.000Z"
    },
    {
      "id": "msg-2",
      "role": "assistant",
      "content": "I've created ticket JIRA-123...",
      "timestamp": "2026-01-31T10:30:00.000Z",
      "metadata": {
        "ticket": { ... }
      }
    }
  ]
}
```

---

### 3. Create Conversation (Optional)

**Endpoint**: `POST /api/chat/conversations`

**Request Body**: Empty `{}`

**Success Response (201)**:
```json
{
  "id": "conv-new-uuid",
  "createdAt": "2026-01-31T10:30:00.000Z"
}
```

---

### 4. Delete Conversation (Optional)

**Endpoint**: `DELETE /api/chat/conversations/:conversationId`

**Success Response (204)**: No content

---

## Response Metadata Variations

### Create Ticket Response

```json
{
  "metadata": {
    "action": "create",
    "ticket": {
      "id": "JIRA-123",
      "title": "Fix login bug",
      "status": "Open",
      "priority": "High",
      "assignee": "John Doe",
      "url": "https://yourcompany.atlassian.net/browse/JIRA-123"
    }
  }
}
```

### Update Ticket Response

```json
{
  "metadata": {
    "action": "update",
    "ticket": {
      "id": "JIRA-123",
      "title": "Fix login bug",
      "status": "In Progress",
      "priority": "High",
      "assignee": "Jane Smith",
      "url": "https://yourcompany.atlassian.net/browse/JIRA-123"
    }
  }
}
```

### Search Results Response

```json
{
  "metadata": {
    "action": "search",
    "tickets": [
      {
        "id": "JIRA-123",
        "title": "Bug 1",
        "status": "Open",
        "priority": "High",
        "url": "..."
      },
      {
        "id": "JIRA-124",
        "title": "Bug 2",
        "status": "In Progress",
        "priority": "Medium",
        "url": "..."
      }
    ]
  }
}
```

> **Note**: For multiple tickets, render multiple `JiraTicketCard` components

---

## CORS Configuration

Your backend must allow requests from the frontend origin:

```javascript
// Express.js example
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

---

## Authentication (Future)

Currently, the frontend skips authentication. When implementing:

1. **Add token to request headers**:

Edit `src/services/api.ts`:

```typescript
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

2. **Handle 401 responses**:

```typescript
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

---

## Error Handling Best Practices

### Retryable Errors

Return `retryable: true` for transient errors:

```json
{
  "error": "TIMEOUT",
  "message": "Request timed out. Please try again.",
  "retryable": true
}
```

### Non-Retryable Errors

Return `retryable: false` for permanent errors:

```json
{
  "error": "PERMISSION_DENIED",
  "message": "You don't have permission to create tickets.",
  "retryable": false
}
```

---

## Rate Limiting

Implement rate limiting on backend:

```javascript
// Express.js example with express-rate-limit
const rateLimit = require('express-rate-limit');

const chatLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10, // 10 requests per minute
  message: { 
    error: 'RATE_LIMIT',
    message: 'Too many requests. Please wait before sending another message.',
    retryable: true 
  }
});

app.use('/api/chat/message', chatLimiter);
```

---

## Testing Your Backend

### Using curl

```bash
# Test send message endpoint
curl -X POST http://localhost:8000/api/chat/message \
  -H "Content-Type: application/json" \
  -d '{
    "conversationId": "test-123",
    "message": "Create a ticket",
    "userId": null
  }'
```

### Using Postman

1. Import collection from `postman_collection.json` (create this file)
2. Set base URL: `http://localhost:8000/api`
3. Test all endpoints

### Using Thunder Client (VS Code)

1. Install Thunder Client extension
2. Create new request
3. Set method to POST
4. URL: `http://localhost:8000/api/chat/message`
5. Add JSON body

---

## WebSocket Support (Optional)

For real-time ticket updates, implement WebSocket:

### Backend (Socket.IO)

```javascript
io.on('connection', (socket) => {
  socket.on('subscribe', (conversationId) => {
    socket.join(conversationId);
  });
  
  // When ticket status changes
  io.to(conversationId).emit('ticket_updated', {
    ticketId: 'JIRA-123',
    status: 'Done'
  });
});
```

### Frontend Integration

Create `src/hooks/useWebSocket.ts`:

```typescript
import { useEffect } from 'react';
import io from 'socket.io-client';

export const useWebSocket = (conversationId: string) => {
  useEffect(() => {
    const socket = io('http://localhost:8000');
    
    socket.emit('subscribe', conversationId);
    
    socket.on('ticket_updated', (data) => {
      // Update ticket in Redux store
    });
    
    return () => socket.disconnect();
  }, [conversationId]);
};
```

---

## Deployment Checklist

### Backend Requirements

- [ ] All API endpoints implemented
- [ ] CORS configured for production domain
- [ ] Rate limiting enabled
- [ ] Error handling implemented
- [ ] Logging configured
- [ ] Authentication ready (if needed)
- [ ] Database persistence (if needed)
- [ ] Health check endpoint (`/api/health`)

### Frontend Configuration

- [ ] Update `VITE_API_BASE_URL` in `.env.production`
- [ ] Test API integration in staging
- [ ] Verify CORS settings work
- [ ] Test error scenarios
- [ ] Verify Jira ticket links work

---

## Example Backend Implementation (Node.js/Express)

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// In-memory storage (use database in production)
const conversations = new Map();

app.post('/api/chat/message', async (req, res) => {
  try {
    const { conversationId, message } = req.body;
    
    // Validate input
    if (!conversationId || !message) {
      return res.status(422).json({
        error: 'VALIDATION_ERROR',
        message: 'Missing required fields',
        retryable: false
      });
    }
    
    // Process with AI (your orchestrator logic here)
    const aiResponse = await processWithJiraAgent(message);
    
    // Return response
    res.json({
      messageId: generateId(),
      response: aiResponse.text,
      metadata: aiResponse.metadata,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'INTERNAL_ERROR',
      message: 'Something went wrong. Please try again.',
      retryable: true
    });
  }
});

app.listen(8000, () => {
  console.log('API server running on http://localhost:8000');
});
```

---

## Common Integration Issues

### Issue: CORS errors

**Solution**: Add proper CORS headers on backend

```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'https://yourapp.com'],
  credentials: true
}));
```

### Issue: Request timeout

**Solution**: Increase timeout in `src/services/api.ts`:

```typescript
const apiClient = axios.create({
  timeout: 60000, // 60 seconds
});
```

### Issue: Large responses

**Solution**: Implement response streaming or pagination

---

## Support

For integration issues:
1. Check network tab in browser DevTools
2. Verify request/response format matches this spec
3. Test backend endpoints independently
4. Check backend logs for errors

---

**Last Updated**: January 31, 2026
