# Jira Assistant API Integration Guide

This document describes the integration between the Jira Assistant frontend and the backend API.

## Overview

The frontend has been updated to integrate with the Jira Assistant API using:
- **Synchronous endpoint**: `/chat` for complete responses
- **Streaming endpoint**: `/chat/stream` for real-time progress updates (SSE)

## Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
# Backend API URL
VITE_API_BASE_URL=http://localhost:8000

# Jira Instance URL (for ticket links)
VITE_JIRA_URL=https://your-domain.atlassian.net
```

## API Integration

### Request Format

All chat requests use the following format:

```typescript
{
  session_id: string;  // Unique session identifier (conversation ID)
  question: string;    // User's natural language query
}
```

### Response Format

```typescript
{
  session_id: string;             // Echo of request session_id
  message: string;                // AI-generated response message
  tickets: TicketInfo[];          // Array of tickets (0 or more)
  type: "SIMILAR" | "CREATED" | "UPDATED";  // Operation type
  error: string | null;           // Error message or null
}
```

### Ticket Structure

```typescript
{
  key: string;                    // Jira ticket key (e.g., "SCRUM-123")
  summary: string;                // Ticket title
  description: string;            // Full ticket description
  status: string;                 // Status (e.g., "To Do", "In Progress", "Done")
  priority: string;               // Priority (e.g., "High", "Medium", "Low", "None")
  similarity_score: number | null; // 0.0-1.0 for SIMILAR type, null otherwise
}
```

## Streaming Events

The `/chat/stream` endpoint emits Server-Sent Events (SSE) with real-time progress:

### Event Types

| Event | Description | UI Display |
|-------|-------------|------------|
| `start` | Processing started | 🚀 Processing your request... |
| `guardrail` | Validating request | 🛡️ Validating request... |
| `orchestrator` | Analyzing intent | 🧠 Analyzing intent... |
| `similarity` | Searching tickets | 🔍 Searching for similar tickets... |
| `similarity_found` | Similar tickets found | ✅ Found N similar tickets |
| `similarity_not_found` | No matches | 🔍 No similar tickets found |
| `ticket_created` | Ticket created | 🎉 Created ticket SCRUM-123! |
| `ticket_updated` | Ticket updated | ✏️ Updated ticket SCRUM-123! |
| `complete` | Final response | (Display message and tickets) |
| `error` | Error occurred | (Display error message) |

### Event Format

```typescript
{
  event: StreamEventType;
  message?: string;
  timestamp: string;              // ISO 8601 format
  count?: number;                 // For similarity_found
  ticket_key?: string;            // For ticket_created/updated
  result?: ChatResponse;          // For complete event
}
```

## UI Components

### 1. TypingIndicator

Shows animated dots with dynamic status messages from streaming events:

```tsx
<TypingIndicator status={streamingStatus} />
```

**Display:**
- Animated bouncing dots
- Real-time status message below (e.g., "🔍 Searching for similar tickets...")

### 2. JiraTicketCard

Displays ticket information with:
- Ticket key (e.g., SCRUM-123)
- Summary (title)
- Description (truncated to 3 lines)
- Status with emoji (🟢 To Do, 🟡 In Progress, ✅ Done)
- Priority badge (color-coded)
- Similarity score badge (for SIMILAR type responses)
- "Open in Jira" button (constructs URL from key)

```tsx
<JiraTicketCard 
  ticket={ticket} 
  showSimilarityScore={type === 'SIMILAR'} 
/>
```

### 3. Message Component

Enhanced to display:
- **Operation Type Badge**: Shows "Similar Tickets", "Ticket Created", or "Ticket Updated"
- **Multiple Tickets**: Renders all tickets in the response
- **Similarity Scores**: Shows percentage match for SIMILAR responses
- **Markdown Content**: Supports rich text formatting

### 4. MessageList

Passes streaming status to TypingIndicator for real-time updates.

## Redux State Management

### New State Fields

```typescript
ui: {
  streamingStatus: string | null;      // Current streaming message
  streamingEvent: StreamEventType | null;  // Current event type
  // ... existing fields
}
```

### New Actions

- `setStreamingStatus(status)` - Update streaming status message
- `setStreamingEvent(event)` - Update current event type

### New Selectors

- `selectStreamingStatus` - Get current streaming status
- `selectStreamingEvent` - Get current event type

## API Service

### Methods

#### `sendMessage(request: ChatRequest): Promise<ChatResponse>`

Synchronous API call to `/chat`. Returns complete response immediately.

**Use case**: Simple implementations, batch processing

#### `sendMessageStream(request: ChatRequest, onEvent: (event: StreamEvent) => void): Promise<ChatResponse>`

Streaming API call to `/chat/stream` using Server-Sent Events.

**Parameters:**
- `request`: Chat request with session_id and question
- `onEvent`: Callback invoked for each streaming event

**Returns:** Promise that resolves with final ChatResponse when `complete` event is received

**Use case**: Real-time UI updates, better UX for long operations

#### `checkHealth(): Promise<{status: string, service: string}>`

Health check endpoint.

#### `getStats(): Promise<{total_tickets: number, dimension: number, index_path: string}>`

Get vector store statistics.

#### `triggerSync(): Promise<{message: string, status: string}>`

Manually trigger ticket synchronization.

## Usage Examples

### Sending a Message

```typescript
const { sendMessage } = useChat();

// User types message
await sendMessage("Find tickets about login issues");

// Behind the scenes:
// 1. User message added to conversation
// 2. Streaming starts, showing real-time status
// 3. Events received: start → guardrail → orchestrator → similarity → similarity_found → complete
// 4. Final response with tickets displayed
```

### Handling Different Response Types

#### SIMILAR (Search Results)

```typescript
{
  message: "I found 3 tickets related to login issues...",
  tickets: [
    { key: "SCRUM-5", similarity_score: 0.89, ... },
    { key: "SCRUM-12", similarity_score: 0.76, ... },
    { key: "SCRUM-18", similarity_score: 0.65, ... }
  ],
  type: "SIMILAR"
}
```

**UI Display:**
- Blue badge: "Similar Tickets"
- Each ticket shows similarity percentage (89%, 76%, 65%)

#### CREATED (New Ticket)

```typescript
{
  message: "I've created a new ticket SCRUM-45 for the payment gateway timeout issue.",
  tickets: [
    { key: "SCRUM-45", similarity_score: null, ... }
  ],
  type: "CREATED"
}
```

**UI Display:**
- Green badge: "Ticket Created"
- No similarity score shown

#### UPDATED (Modified Ticket)

```typescript
{
  message: "I've updated ticket SCRUM-5 to High priority as requested.",
  tickets: [
    { key: "SCRUM-5", similarity_score: null, ... }
  ],
  type: "UPDATED"
}
```

**UI Display:**
- Orange badge: "Ticket Updated"
- No similarity score shown

## Error Handling

### API Errors

```typescript
try {
  await sendMessage(question);
} catch (error) {
  // Error displayed in chat as error message
  // User can retry
}
```

### Graceful Errors

Backend returns error in response:

```typescript
{
  session_id: "...",
  message: "",
  tickets: [],
  type: "SIMILAR",
  error: "Connection timeout to Jira API"
}
```

**UI Display:**
- Red error message box
- Retry button available

## Testing

### Manual Testing

1. **Start Backend Server**
   ```bash
   cd backend
   python main.py
   ```

2. **Start Frontend**
   ```bash
   npm run dev
   ```

3. **Test Scenarios**

   **Search Query:**
   ```
   User: "Find tickets about login issues"
   Expected: SIMILAR response with multiple tickets and similarity scores
   ```

   **Create Query:**
   ```
   User: "Create a bug for payment gateway timeout"
   Expected: CREATED response with new ticket key
   ```

   **Update Query:**
   ```
   User: "Update SCRUM-5 priority to High"
   Expected: UPDATED response with modified ticket
   ```

### Streaming Events

Watch the typing indicator for real-time status updates:
1. 🚀 Processing your request...
2. 🛡️ Validating request...
3. 🧠 Analyzing intent...
4. 🔍 Searching for similar tickets...
5. ✅ Found 3 similar tickets
6. (Final response displayed)

## Troubleshooting

### Issue: "Failed to connect to server"

**Solution:**
- Check backend is running on `http://localhost:8000`
- Verify `VITE_API_BASE_URL` in `.env`
- Check CORS settings in backend

### Issue: Streaming not working

**Solution:**
- Ensure browser supports Server-Sent Events (all modern browsers)
- Check network tab for `/chat/stream` request
- Verify `Content-Type: text/event-stream` in response headers

### Issue: Jira links not working

**Solution:**
- Update `VITE_JIRA_URL` in `.env` with your Jira instance URL
- Format: `https://your-domain.atlassian.net`

### Issue: No tickets displayed

**Solution:**
- Check backend logs for errors
- Verify vector store is initialized (call `/stats` endpoint)
- Ensure Jira credentials are configured in backend `.env`

## Architecture

```
User Input
    ↓
MessageInput Component
    ↓
useChat Hook
    ↓
chatApi.sendMessageStream()
    ↓
/chat/stream Endpoint (Backend)
    ↓
SSE Events → handleStreamEvent()
    ↓
Redux Store (setStreamingStatus, setStreamingEvent)
    ↓
TypingIndicator (shows real-time status)
    ↓
Complete Event → Add AI Message
    ↓
Message Component
    ↓
- OperationTypeBadge
- JiraTicketCard (multiple)
```

## Future Enhancements

1. **Retry Logic**: Automatic retry on network failures
2. **Offline Support**: Queue messages when offline
3. **Ticket Details Modal**: Click ticket to see full details
4. **Ticket Actions**: Quick actions (assign, comment, transition)
5. **Search Filters**: Filter by priority, status, assignee
6. **Export Chat**: Export conversation as PDF/Markdown

## References

- [API Contract Documentation](./API_INTEGRATION.md)
- [Backend API Documentation](../backend/README.md)
- [Server-Sent Events (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)
