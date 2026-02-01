# Docker Deployment Guide

This guide explains how to run the Jira Assistant frontend using Docker.

## 📋 Prerequisites

- Docker 20.10+
- Docker Compose 2.0+
- Backend API (optional - for local testing)

## 🚀 Quick Start

### Option 1: Development Mode (Hot Reload)

```bash
# 1. Set environment variables
export VITE_API_BASE_URL=http://localhost:8000
export VITE_JIRA_URL=https://your-domain.atlassian.net

# 2. Run development container
docker-compose -f docker-compose.dev.yml up

# Access at http://localhost:5173
```

### Option 2: Production Mode

```bash
# 1. Build the image
docker build -t jira-assistant-frontend:latest .

# 2. Run the container
docker run -d \
  --name jira-assistant-frontend \
  -p 3000:80 \
  -e VITE_API_BASE_URL=http://localhost:8000 \
  -e VITE_JIRA_URL=https://your-domain.atlassian.net \
  jira-assistant-frontend:latest

# Access at http://localhost:3000
```

### Option 3: Full Stack with Docker Compose

```bash
# 1. Create environment file
cat > .env.docker.local << EOF
VITE_API_BASE_URL=http://backend:8000
VITE_JIRA_URL=https://your-domain.atlassian.net
JIRA_URL=https://your-domain.atlassian.net
JIRA_EMAIL=your-email@example.com
JIRA_API_TOKEN=your_jira_token
JIRA_PROJECT_KEY=SCRUM
OPENAI_API_KEY=sk-your-key
EOF

# 2. Run full stack
docker-compose --env-file .env.docker.local up

# Access frontend at http://localhost:3000
# Backend API at http://localhost:8000
```

## 📦 Docker Images

### Production Image

**Base:** `nginx:alpine`  
**Size:** ~50MB (optimized)  
**Port:** 80

**Features:**
- Multi-stage build for minimal size
- Gzip compression enabled
- Security headers configured
- Health check endpoint
- SPA routing support

### Development Image

**Base:** `node:18-alpine`  
**Size:** ~500MB (includes dev dependencies)  
**Port:** 5173

**Features:**
- Hot module replacement (HMR)
- Volume mounting for live code updates
- Full development tools

## 🔧 Configuration

### Build Arguments

Pass during build time:

```bash
docker build \
  --build-arg VITE_API_BASE_URL=https://api.production.com \
  --build-arg VITE_JIRA_URL=https://company.atlassian.net \
  -t jira-assistant-frontend:latest .
```

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `VITE_API_BASE_URL` | Yes | `http://localhost:8000` | Backend API URL |
| `VITE_JIRA_URL` | Yes | - | Jira instance URL |

### Runtime Configuration

For Nginx-based production image, environment variables are baked in at build time. To change them at runtime:

**Option 1: Rebuild image**
```bash
docker build --build-arg VITE_API_BASE_URL=https://new-api.com -t app .
```

**Option 2: Use envsubst template** (advanced)

Create `index.html.template`:
```html
<script>
  window.__ENV__ = {
    API_URL: '${VITE_API_BASE_URL}',
    JIRA_URL: '${VITE_JIRA_URL}'
  }
</script>
```

## 📊 Health Checks

### Frontend Health Check

```bash
# Docker health check (automatic)
docker ps  # Shows health status

# Manual check
curl http://localhost:3000/health
# Expected: "healthy"
```

### Backend Health Check

```bash
curl http://localhost:8000/health
# Expected: {"status":"healthy","service":"jira-assistant"}
```

## 🔍 Troubleshooting

### Issue: Container won't start

```bash
# Check logs
docker logs jira-assistant-frontend

# Common issues:
# 1. Port already in use
docker ps | grep 3000
# Kill conflicting container or change port

# 2. Build failed
docker build --no-cache -t jira-assistant-frontend .
```

### Issue: Cannot connect to backend

```bash
# Check network
docker network inspect jira-assistant-network

# Verify backend is running
docker ps | grep backend

# Test connectivity from frontend container
docker exec jira-assistant-frontend wget -O- http://backend:8000/health
```

### Issue: Environment variables not working

```bash
# Verify build args were passed
docker inspect jira-assistant-frontend | grep -A 10 Env

# Rebuild with correct args
docker build --build-arg VITE_API_BASE_URL=http://backend:8000 -t app .
```

## 🚀 Deployment Options

### Deploy to Docker Hub

```bash
# 1. Tag image
docker tag jira-assistant-frontend:latest your-username/jira-assistant-frontend:latest

# 2. Push to Docker Hub
docker push your-username/jira-assistant-frontend:latest

# 3. Pull and run on server
docker pull your-username/jira-assistant-frontend:latest
docker run -d -p 80:80 your-username/jira-assistant-frontend:latest
```

### Deploy to AWS ECS

```bash
# 1. Login to ECR
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

# 2. Tag for ECR
docker tag jira-assistant-frontend:latest \
  <account-id>.dkr.ecr.us-east-1.amazonaws.com/jira-assistant-frontend:latest

# 3. Push to ECR
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/jira-assistant-frontend:latest

# 4. Deploy via ECS console or CLI
```

### Deploy to Kubernetes

Create `k8s-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: jira-assistant-frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: jira-assistant-frontend
  template:
    metadata:
      labels:
        app: jira-assistant-frontend
    spec:
      containers:
      - name: frontend
        image: jira-assistant-frontend:latest
        ports:
        - containerPort: 80
        env:
        - name: VITE_API_BASE_URL
          value: "http://backend-service:8000"
        - name: VITE_JIRA_URL
          value: "https://company.atlassian.net"
        livenessProbe:
          httpGet:
            path: /health
            port: 80
          initialDelaySeconds: 10
          periodSeconds: 30
---
apiVersion: v1
kind: Service
metadata:
  name: frontend-service
spec:
  type: LoadBalancer
  ports:
  - port: 80
    targetPort: 80
  selector:
    app: jira-assistant-frontend
```

Deploy:
```bash
kubectl apply -f k8s-deployment.yaml
```

## 🛠️ Advanced Usage

### Multi-Architecture Build

Build for multiple platforms (ARM64 + AMD64):

```bash
# Create builder
docker buildx create --name multiarch --use

# Build and push
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  --build-arg VITE_API_BASE_URL=https://api.com \
  -t your-username/jira-assistant-frontend:latest \
  --push .
```

### Custom Nginx Configuration

Mount custom config:

```bash
docker run -d \
  -p 3000:80 \
  -v $(pwd)/custom-nginx.conf:/etc/nginx/conf.d/default.conf \
  jira-assistant-frontend:latest
```

### SSL/TLS with Let's Encrypt

Use with Traefik or Nginx Proxy:

```yaml
# docker-compose.yml with Traefik
services:
  frontend:
    image: jira-assistant-frontend:latest
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.frontend.rule=Host(`jira.yourdomain.com`)"
      - "traefik.http.routers.frontend.entrypoints=websecure"
      - "traefik.http.routers.frontend.tls.certresolver=letsencrypt"
```

## 📈 Performance Optimization

### Enable Docker BuildKit

```bash
export DOCKER_BUILDKIT=1
docker build -t jira-assistant-frontend:latest .
```

### Use Build Cache

```bash
# Build with cache
docker build --cache-from jira-assistant-frontend:latest \
  -t jira-assistant-frontend:latest .
```

### Optimize Image Size

Current optimizations:
- ✅ Multi-stage build (builder + nginx)
- ✅ Alpine base images
- ✅ Only production dependencies
- ✅ Gzip compression enabled
- ✅ Static asset caching

**Result:** ~50MB production image

## 🔒 Security Best Practices

1. **Don't include secrets in image**
   - Use environment variables
   - Use Docker secrets for sensitive data

2. **Run as non-root user** (optional enhancement)
   ```dockerfile
   RUN addgroup -g 1001 -S nodejs && \
       adduser -S nextjs -u 1001
   USER nextjs
   ```

3. **Scan for vulnerabilities**
   ```bash
   docker scan jira-assistant-frontend:latest
   ```

4. **Use specific versions**
   - ✅ `node:18-alpine` (good)
   - ❌ `node:latest` (bad)

## 📝 Development Workflow

### Local Development with Docker

```bash
# 1. Start dev container with hot reload
docker-compose -f docker-compose.dev.yml up

# 2. Make changes in src/
# Changes auto-reload in browser

# 3. Stop container
docker-compose -f docker-compose.dev.yml down
```

### Build and Test Production Image Locally

```bash
# 1. Build production image
docker build -t jira-assistant-frontend:test .

# 2. Run locally
docker run -d -p 8080:80 --name test jira-assistant-frontend:test

# 3. Test
curl http://localhost:8080/health

# 4. Clean up
docker stop test && docker rm test
```

## 🎯 Production Checklist

- [ ] Set correct `VITE_API_BASE_URL` (production API)
- [ ] Set correct `VITE_JIRA_URL` (your Jira instance)
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS on backend
- [ ] Set up monitoring and logging
- [ ] Configure automatic backups
- [ ] Set up CI/CD pipeline
- [ ] Test health checks
- [ ] Configure resource limits
- [ ] Set up auto-scaling (if needed)

## 📚 References

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [Multi-stage Builds](https://docs.docker.com/build/building/multi-stage/)

## 🆘 Support

For issues:
1. Check Docker logs: `docker logs jira-assistant-frontend`
2. Verify environment variables: `docker inspect jira-assistant-frontend`
3. Test health endpoint: `curl http://localhost:3000/health`
4. Check backend connectivity
5. Review nginx error logs: `docker exec jira-assistant-frontend cat /var/log/nginx/error.log`

---

**Need help?** Open an issue or check the main README.md
