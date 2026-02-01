# Complete Setup Guide - Jira Assistant Frontend

## 🎯 Current Status

✅ **Application is running!**

The development server should now be accessible at: **http://localhost:5173**

## 📋 What Was Done

### 1. ✅ Environment Configuration
- Created `.env` file with API configuration
- Backend API URL: `http://localhost:8000`
- Jira URL: `https://your-domain.atlassian.net` (update this!)

### 2. ✅ Dependencies Installed
- All npm packages installed successfully
- 408 packages ready
- TypeScript, React, Redux, TailwindCSS, etc.

### 3. ✅ Development Server Started
- Vite dev server running on port 5173
- Hot Module Replacement (HMR) enabled
- TypeScript type checking active

### 4. ✅ Docker Files Created
- `Dockerfile` - Production build
- `Dockerfile.dev` - Development with hot reload
- `docker-compose.yml` - Full stack deployment
- `docker-compose.dev.yml` - Development mode
- `nginx.conf` - Production server config
- `.dockerignore` - Optimize build context

## 🚀 Access the Application

### Local Development (Currently Running)

Open your browser and navigate to:

```
http://localhost:5173
```

You should see the Jira Chat Assistant interface!

### Verify It's Running

Check the terminal output or visit the URL above. You should see:
- Chat interface with sidebar
- "New Chat" button
- Welcome message
- Example queries

## ⚙️ Configuration Needed

### Update Jira URL

Edit `.env` file and replace with your actual Jira domain:

```env
VITE_JIRA_URL=https://YOUR-COMPANY.atlassian.net
```

### Backend API

Make sure your backend is running on port 8000, or update:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## 🐳 Docker Deployment Options

### Option 1: Quick Docker Run (Production)

```bash
# Build image
docker build -t jira-assistant-frontend .

# Run container
docker run -d -p 3000:80 \
  --name jira-frontend \
  jira-assistant-frontend:latest

# Access at http://localhost:3000
```

### Option 2: Development with Docker (Hot Reload)

```bash
# Run with hot reload
docker-compose -f docker-compose.dev.yml up

# Access at http://localhost:5173
```

### Option 3: Full Stack with Docker Compose

```bash
# Update environment variables in docker-compose.yml
# Then run:
docker-compose up

# Frontend: http://localhost:3000
# Backend: http://localhost:8000
```

## 📝 Testing the Application

### Test Without Backend

The frontend will work, but API calls will fail. You'll see:
- ✅ UI loads correctly
- ✅ Chat interface works
- ❌ Sending messages fails (backend needed)

### Test With Backend

1. **Start Backend** (in separate terminal):
   ```bash
   cd ../backend  # or wherever your backend is
   python main.py
   ```

2. **Verify Backend Health**:
   ```bash
   curl http://localhost:8000/health
   # Expected: {"status":"healthy","service":"jira-assistant"}
   ```

3. **Test in Frontend**:
   - Type: "Find tickets about login issues"
   - Watch real-time streaming status
   - See tickets displayed with similarity scores

## 🎨 Features to Test

### 1. Real-Time Streaming
- Type any query
- Watch status updates:
  - 🚀 Processing your request...
  - 🛡️ Validating request...
  - 🧠 Analyzing intent...
  - 🔍 Searching for similar tickets...
  - ✅ Found N similar tickets

### 2. Operation Type Badges
- **Search** - Blue badge "Similar Tickets"
- **Create** - Green badge "Ticket Created"
- **Update** - Orange badge "Ticket Updated"

### 3. Ticket Cards
- Click to open in Jira
- View similarity scores (search results)
- See status emojis and priority badges
- Read descriptions

### 4. Message Actions
- Hover over messages
- Edit user messages
- Copy content
- Delete messages
- Regenerate AI responses

### 5. Conversation Management
- Create new chat threads
- Switch between conversations
- Auto-saved in localStorage
- Persistent across reloads

## 🔧 Development Commands

```bash
# Start development server (if not running)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check

# Lint code
npm run lint
```

## 🐛 Troubleshooting

### Issue: Port 5173 Already in Use

```bash
# Find and kill process on port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or change port in vite.config.ts
```

### Issue: Backend Not Connecting

```bash
# Verify backend is running
curl http://localhost:8000/health

# Check CORS settings in backend
# Ensure backend allows http://localhost:5173
```

### Issue: Environment Variables Not Loading

```bash
# Restart dev server after changing .env
# Ctrl+C in terminal, then:
npm run dev
```

### Issue: Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📦 Docker Troubleshooting

### Issue: Docker Build Fails

```bash
# Build with no cache
docker build --no-cache -t jira-assistant-frontend .

# Check Docker daemon is running
docker ps
```

### Issue: Container Won't Start

```bash
# Check logs
docker logs jira-frontend

# Check port conflicts
docker ps | grep 3000
```

### Issue: Cannot Connect to Backend from Docker

```bash
# Use host.docker.internal for backend on host machine
docker run -d -p 3000:80 \
  -e VITE_API_BASE_URL=http://host.docker.internal:8000 \
  jira-assistant-frontend
```

## 🎯 Next Steps

### 1. Configure Your Environment
- [ ] Update `VITE_JIRA_URL` in `.env`
- [ ] Verify backend API URL
- [ ] Test connection to backend

### 2. Test Basic Functionality
- [ ] Open http://localhost:5173
- [ ] Create a new chat
- [ ] Send a test message
- [ ] Verify UI displays correctly

### 3. Test with Backend
- [ ] Start backend server
- [ ] Test search query
- [ ] Test create query
- [ ] Test update query
- [ ] Verify streaming status updates
- [ ] Check ticket cards display correctly

### 4. Docker Deployment
- [ ] Build Docker image
- [ ] Test Docker container locally
- [ ] Update environment variables for production
- [ ] Deploy to your hosting platform

### 5. Production Deployment
- [ ] Set production API URL
- [ ] Enable HTTPS
- [ ] Configure CORS
- [ ] Set up monitoring
- [ ] Test end-to-end

## 📚 Additional Resources

- **[QUICK_START.md](./QUICK_START.md)** - 5-minute quick start
- **[INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)** - API integration details
- **[DOCKER_DEPLOYMENT.md](./DOCKER_DEPLOYMENT.md)** - Docker deployment guide
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Technical details
- **[README.md](./README.md)** - Project overview

## 🆘 Getting Help

### Check Logs

**Development Server:**
- Check terminal where `npm run dev` is running
- Look for TypeScript errors or warnings

**Docker Container:**
```bash
docker logs jira-frontend
docker logs jira-frontend --follow
```

### Common Issues

1. **Blank Screen**
   - Check browser console (F12)
   - Verify no JavaScript errors
   - Check network tab for failed requests

2. **API Calls Failing**
   - Verify backend is running
   - Check CORS configuration
   - Verify API URL in `.env`

3. **Tickets Not Displaying**
   - Check backend logs
   - Verify vector store is initialized
   - Call `/stats` endpoint

4. **Docker Issues**
   - Check Docker daemon is running
   - Verify ports are available
   - Check build arguments

## ✅ Verification Checklist

- [x] Dependencies installed (`npm install`)
- [x] Dev server started (`npm run dev`)
- [x] Docker files created
- [x] Documentation complete
- [ ] Environment configured (update `.env`)
- [ ] Backend connected (test API calls)
- [ ] Docker tested (build and run)
- [ ] Production deployed (optional)

## 🎉 Success!

Your Jira Assistant frontend is now running! 

**Access it at:** http://localhost:5173

**Next:** Configure your environment and test with the backend API.

---

**Happy Coding! 🚀**
