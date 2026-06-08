# 🐳 Docker Stack: Next.js + Flask + MySQL

## Project Structure
```
docker-app/
├── docker-compose.yml          # Orchestrates all services
├── flask-api/
│   ├── app.py                  # Flask REST API
│   ├── requirements.txt
│   └── Dockerfile
├── nextjs-app/
│   ├── pages/
│   │   ├── index.js            # Main UI page
│   │   └── api/proxy/[...path].js
│   ├── next.config.js
│   ├── package.json
│   └── Dockerfile
└── mysql-init/
    └── init.sql                # Seed data

## URLs
| Service   | URL                        |
|-----------|---------------------------|
| Next.js   | http://localhost:3000      |
| Flask API | http://localhost:5000      |
| MySQL     | localhost:3306             |

## Commands

### Start everything
```bash
docker compose up --build
```

### Start in background (detached)
```bash
docker compose up --build -d
```

### Stop all services
```bash
docker compose down
```

### Stop and remove volumes (wipes MySQL data)
```bash
docker compose down -v
```

### View logs
```bash
docker compose logs -f                  # all services
docker compose logs -f flask-api        # single service
```

### Rebuild a single service
```bash
docker compose build flask-api
docker compose up -d flask-api
```

### Shell into a container
```bash
docker exec -it flask-api bash
docker exec -it mysql-db mysql -u appuser -papppassword appdb
```

### List running containers
```bash
docker compose ps
```
