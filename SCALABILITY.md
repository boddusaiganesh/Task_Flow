# Scalability & Deployment Notes

## 1. Microservices Architecture

The current monolith can be split into independent services:

| Service           | Responsibility                    |
|-------------------|-----------------------------------|
| **Auth Service**  | User registration, login, JWT     |
| **Task Service**  | CRUD operations for tasks         |
| **API Gateway**   | Routing, rate limiting, auth      |

Each service communicates via REST or message queues (RabbitMQ/Redis Streams).

---

## 2. Caching Strategy (Redis)

- **Session/Token caching** – Store JWT blacklist for logout invalidation
- **Frequently accessed data** – Cache task lists with TTL (e.g., 60s)
- **Rate limiting** – Redis-backed rate limiter for distributed deployments
- **Implementation**: Use `ioredis` or `redis` npm package with Express middleware

```javascript
// Example: Redis cache middleware
const cacheMiddleware = async (req, res, next) => {
  const key = `tasks:${req.user.id}`;
  const cached = await redis.get(key);
  if (cached) return res.json(JSON.parse(cached));
  next();
};
```

---

## 3. Load Balancing & Horizontal Scaling

- **PM2 Cluster Mode** – Run multiple Node.js processes on one machine
- **Nginx Reverse Proxy** – Load balance across multiple instances
- **Auto-Scaling** – Cloud providers (AWS ECS, GCP Cloud Run) scale based on CPU/memory

```bash
# PM2 cluster mode
pm2 start src/server.js -i max
```

---

## 4. Docker Deployment

```dockerfile
# backend/Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY src/ ./src/
EXPOSE 5000
CMD ["node", "src/server.js"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  api:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/taskflow
    depends_on:
      - mongo
  mongo:
    image: mongo:7
    volumes:
      - mongo_data:/data/db
    ports:
      - "27017:27017"
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
volumes:
  mongo_data:
```

---

## 5. Database Optimization

- **Indexes** – Already added on `user + status` and `user + createdAt`
- **Connection Pooling** – Mongoose default pool size (5), increase for production
- **Read Replicas** – MongoDB Atlas supports read replicas for read-heavy workloads
- **Sharding** – For millions of tasks, shard by `user` field

---

## 6. Logging & Monitoring

- **Winston** – Structured logging with log levels
- **Morgan** – HTTP request logging (already included)
- **APM** – New Relic, Datadog, or open-source PM2 monitoring
- **Health checks** – `/api/health` endpoint for uptime monitoring

---

## 7. CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  test-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci && npm test
      - run: docker build -t taskflow-api .
      - run: docker push registry/taskflow-api
```
