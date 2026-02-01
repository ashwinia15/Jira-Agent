# Backend Connection Configuration

## ✅ Backend Connected Successfully!

Your frontend is now configured to connect to the deployed backend at:

```
http://43.205.90.235:8000
```

## 🎯 What Was Updated

### 1. Environment Configuration (`.env`)
```env
VITE_API_BASE_URL=http://43.205.90.235:8000
VITE_JIRA_URL=https://your-domain.atlassian.net
```

### 2. Source Code Default (`src/services/api.ts`)
```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://43.205.90.235:8000';
```

### 3. Docker Files
- `Dockerfile` - Production build default
- `docker-compose.yml` - Full stack deployment
- `docker-compose.dev.yml` - Development mode

All now point to `http://43.205.90.235:8000` by default.

## ✅ Backend Health Check

```bash
curl http://43.205.90.235:8000/health
```

**Response:**
```json
{
  "status": "healthy",
  "service": "jira-assistant"
}
```

✅ **Backend is healthy and accessible!**

## 🚀 Next Steps

### 1. Restart Development Server

The dev server needs to be restarted to pick up the new environment variables:

```bash
# Stop current dev server (Ctrl+C in the terminal running npm run dev)
# Then restart:
npm run dev
```

Or if running in background:
```bash
# Find the process
ps aux | grep "vite"

# Kill it
kill <PID>

# Restart
npm run dev
```

### 2. Access the Application

Open your browser:
```
http://localhost:5173
```

### 3. Test the Connection

Try these queries in the chat:

**Search Query:**
```
Find tickets about login issues
```

**Expected:**
- ✅ Real-time streaming status updates
- ✅ Blue "Similar Tickets" badge
- ✅ Multiple tickets with similarity scores
- ✅ Ticket cards with details

**Create Query:**
```
Create a bug for payment gateway timeout
```

**Expected:**
- ✅ Green "Ticket Created" badge
- ✅ New ticket with key (e.g., SCRUM-45)
- ✅ Success message

**Update Query:**
```
Update SCRUM-5 priority to High
```

**Expected:**
- ✅ Orange "Ticket Updated" badge
- ✅ Updated ticket information
- ✅ Confirmation message

## 🔍 Verify Backend Features

### Check Vector Store Stats
```bash
curl http://43.205.90.235:8000/stats
```

**Example Response:**
```json
{
  "total_tickets": 142,
  "dimension": 384,
  "index_path": "/app/data/vector_store/index.faiss"
}
```

### Test Chat Endpoint
```bash
curl -X POST http://43.205.90.235:8000/chat \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "test-123",
    "question": "Find bugs"
  }'
```

### Test Streaming Endpoint
```bash
curl -X POST http://43.205.90.235:8000/chat/stream \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "test-123",
    "question": "Show me tickets"
  }' \
  --no-buffer
```

## 🐳 Docker with Remote Backend

### Development Mode
```bash
docker-compose -f docker-compose.dev.yml up
```

The container will automatically connect to `http://43.205.90.235:8000`

### Production Mode
```bash
# Build with backend URL
docker build \
  --build-arg VITE_API_BASE_URL=http://43.205.90.235:8000 \
  -t jira-assistant-frontend .

# Run
docker run -d -p 3000:80 jira-assistant-frontend

# Access at http://localhost:3000
```

### Full Stack (Local Backend + Frontend)
If you want to run backend locally but keep this config:
```bash
# Override in docker-compose.yml
VITE_API_BASE_URL=http://localhost:8000 docker-compose up
```

## 🔧 Configuration Management

### Change Backend URL

If you need to change the backend URL in the future:

**Option 1: Update .env (Development)**
```bash
# Edit .env file
echo "VITE_API_BASE_URL=http://new-backend-url:8000" > .env
echo "VITE_JIRA_URL=https://your-domain.atlassian.net" >> .env

# Restart dev server
npm run dev
```

**Option 2: Update Docker Build Args (Production)**
```bash
docker build \
  --build-arg VITE_API_BASE_URL=http://new-backend:8000 \
  -t jira-assistant-frontend .
```

**Option 3: Update Source Code Default**
Edit `src/services/api.ts`:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://new-backend:8000';
```

## 🌐 CORS Configuration

Since your backend is on a different host (`43.205.90.235`), ensure CORS is configured in the backend:

**Backend should allow:**
```python
# In FastAPI (main.py or similar)
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Local dev
        "http://localhost:3000",  # Docker
        "http://43.205.90.235:3000",  # If frontend deployed on same server
        "*"  # Or allow all (less secure)
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## 🐛 Troubleshooting

### Issue: CORS Errors in Browser

**Symptom:** Console shows CORS errors

**Solution:**
1. Check backend CORS configuration
2. Ensure backend allows your frontend origin
3. Check backend logs for CORS errors

### Issue: Connection Refused

**Symptom:** Cannot connect to `http://43.205.90.235:8000`

**Solution:**
1. Verify backend is running: `curl http://43.205.90.235:8000/health`
2. Check firewall rules on backend server
3. Ensure port 8000 is open

### Issue: Environment Variables Not Loading

**Symptom:** Still connecting to old URL

**Solution:**
1. Restart dev server completely (Ctrl+C, then `npm run dev`)
2. Clear browser cache
3. Check console for API URL being used
4. Verify `.env` file exists and has correct content

### Issue: Streaming Not Working

**Symptom:** No real-time status updates

**Solution:**
1. Verify `/chat/stream` endpoint is accessible
2. Check browser console for SSE errors
3. Test streaming with curl (see command above)
4. Check backend supports Server-Sent Events

## ✅ Verification Checklist

After restart, verify:

- [ ] Dev server running on http://localhost:5173
- [ ] Browser console shows no CORS errors
- [ ] Network tab shows requests to `43.205.90.235:8000`
- [ ] Can send messages and get responses
- [ ] Real-time streaming status appears
- [ ] Ticket cards display correctly
- [ ] Jira links work (update VITE_JIRA_URL if needed)

## 📊 Backend Endpoints Available

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/health` | GET | Health check |
| `/stats` | GET | Vector store statistics |
| `/chat` | POST | Synchronous chat |
| `/chat/stream` | POST | Streaming chat (SSE) |
| `/sync` | POST | Trigger ticket sync |

All endpoints are now accessible at `http://43.205.90.235:8000`

## 🎯 Testing Guide

### Test 1: Health Check
```bash
curl http://43.205.90.235:8000/health
# Expected: {"status":"healthy","service":"jira-assistant"}
```

### Test 2: Stats
```bash
curl http://43.205.90.235:8000/stats
# Expected: {"total_tickets":N,"dimension":384,"index_path":"..."}
```

### Test 3: Frontend Connection
1. Open http://localhost:5173
2. Open browser DevTools (F12) → Network tab
3. Send a message in chat
4. Verify request goes to `43.205.90.235:8000/chat/stream`
5. Check for 200 OK response

## 🚀 Deployment with Remote Backend

When deploying your frontend to production:

```bash
# Build with production backend URL
docker build \
  --build-arg VITE_API_BASE_URL=http://43.205.90.235:8000 \
  --build-arg VITE_JIRA_URL=https://your-company.atlassian.net \
  -t jira-assistant-frontend:prod .

# Run
docker run -d -p 80:80 jira-assistant-frontend:prod
```

## 📝 Notes

- Backend URL is now hardcoded as default in source code
- `.env` file takes precedence over source code default
- Docker build args take precedence over both
- CORS must be configured on backend for browser requests
- Backend is on AWS (based on IP address structure)

---

**Configuration Updated:** Backend API URL set to `http://43.205.90.235:8000`  
**Status:** ✅ Backend healthy and accessible  
**Next Step:** Restart dev server and test in browser
