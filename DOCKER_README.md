# Docker Quick Reference

## 🚀 Quick Start Commands

### Development (Hot Reload)
```bash
docker-compose -f docker-compose.dev.yml up
```
**Access:** http://localhost:5173

### Production (Optimized)
```bash
docker-compose up
```
**Access:** http://localhost:3000

## 📦 Build Commands

### Build Production Image
```bash
docker build \
  --build-arg VITE_API_BASE_URL=http://localhost:8000 \
  --build-arg VITE_JIRA_URL=https://your-domain.atlassian.net \
  -t jira-assistant-frontend:latest .
```

### Build Development Image
```bash
docker build -f Dockerfile.dev -t jira-assistant-frontend:dev .
```

## 🏃 Run Commands

### Run Production Container
```bash
docker run -d \
  --name jira-frontend \
  -p 3000:80 \
  jira-assistant-frontend:latest
```

### Run Development Container
```bash
docker run -d \
  --name jira-frontend-dev \
  -p 5173:5173 \
  -v $(pwd):/app \
  -v /app/node_modules \
  jira-assistant-frontend:dev
```

## 🔍 Utility Commands

### View Logs
```bash
# Follow logs
docker logs -f jira-frontend

# Last 100 lines
docker logs --tail 100 jira-frontend
```

### Health Check
```bash
curl http://localhost:3000/health
```

### Shell Access
```bash
docker exec -it jira-frontend sh
```

### Stop and Remove
```bash
docker stop jira-frontend
docker rm jira-frontend
```

## 🧪 Testing

### Test Build
```bash
docker build -t test-frontend .
docker run -d -p 8080:80 --name test test-frontend
curl http://localhost:8080/health
docker stop test && docker rm test
```

## 🚢 Deployment

### Push to Docker Hub
```bash
docker tag jira-assistant-frontend:latest username/jira-assistant-frontend:latest
docker push username/jira-assistant-frontend:latest
```

### Pull and Run
```bash
docker pull username/jira-assistant-frontend:latest
docker run -d -p 80:80 username/jira-assistant-frontend:latest
```

## 📊 Image Info

### List Images
```bash
docker images | grep jira-assistant
```

### Image Size
```bash
docker images jira-assistant-frontend:latest --format "{{.Size}}"
```

### Remove Image
```bash
docker rmi jira-assistant-frontend:latest
```

## 🔧 Troubleshooting

### Clear Build Cache
```bash
docker builder prune -af
```

### Rebuild Without Cache
```bash
docker build --no-cache -t jira-assistant-frontend .
```

### View Container Resources
```bash
docker stats jira-frontend
```

### Inspect Container
```bash
docker inspect jira-assistant-frontend
```

## 🌐 Environment Variables

### Build-time (Production)
```bash
docker build \
  --build-arg VITE_API_BASE_URL=https://api.example.com \
  --build-arg VITE_JIRA_URL=https://company.atlassian.net \
  -t jira-assistant-frontend .
```

### Runtime (Development)
```bash
docker run -d \
  -e VITE_API_BASE_URL=http://localhost:8000 \
  -e VITE_JIRA_URL=https://company.atlassian.net \
  jira-assistant-frontend:dev
```

## 📝 Docker Compose

### Start Services
```bash
docker-compose up -d
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f frontend
```

### Rebuild and Restart
```bash
docker-compose up -d --build
```

### Scale Services
```bash
docker-compose up -d --scale frontend=3
```

## 🔐 Security

### Scan Image
```bash
docker scan jira-assistant-frontend:latest
```

### Run as Non-Root (Advanced)
```dockerfile
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001
USER nextjs
```

## 📈 Optimization

### Multi-Platform Build
```bash
docker buildx create --name multiarch --use
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t username/jira-assistant-frontend:latest \
  --push .
```

### Use Build Cache
```bash
docker build --cache-from jira-assistant-frontend:latest \
  -t jira-assistant-frontend:latest .
```

## 🆘 Common Issues

### Port Already in Use
```bash
# Find process
netstat -tulpn | grep :3000

# Use different port
docker run -d -p 8080:80 jira-assistant-frontend
```

### Container Won't Start
```bash
# Check logs
docker logs jira-frontend

# Check health
docker inspect --format='{{.State.Health.Status}}' jira-frontend
```

### Cannot Connect to Backend
```bash
# Use host network (Linux)
docker run -d --network host jira-assistant-frontend

# Use host.docker.internal (Mac/Windows)
docker run -d \
  -e VITE_API_BASE_URL=http://host.docker.internal:8000 \
  jira-assistant-frontend
```

## 📚 Documentation

- **[DOCKER_DEPLOYMENT.md](./DOCKER_DEPLOYMENT.md)** - Complete Docker guide
- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Full setup instructions
- **[DEPLOYMENT_SUMMARY.md](./DEPLOYMENT_SUMMARY.md)** - Deployment summary

---

**Need more help?** Check the comprehensive guides above or open an issue.
