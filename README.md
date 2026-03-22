# Simple Web App - Full Stack Application

A simple full-stack web application with a modern frontend, Node.js backend, and PostgreSQL database.

## Project Structure

```
simple-web-app/
├── frontend/                 # HTML, CSS, JavaScript frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
├── backend/                  # Node.js Express backend
│   ├── server.js
│   ├── package.json
│   └── .env
├── database/                 # PostgreSQL database scripts
│   └── init.sql
├── docker-compose.yml        # Docker Compose configuration
├── nginx.conf                # Nginx configuration for frontend
├── .env.example              # Environment variables template
└── README.md
```

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js with Express.js
- **Database**: PostgreSQL
- **Docker**: Docker & Docker Compose for easy deployment

## Features

- ✅ Create items with name and description
- ✅ View all items in a styled list
- ✅ Delete items
- ✅ Fully responsive design
- ✅ Real-time updates
- ✅ Error handling and user feedback

## Prerequisites

- Docker & Docker Compose (recommended)
- Or Node.js v14+ and PostgreSQL 12+

## Quick Start with Docker

### 1. Clone/Setup the project
```bash
cd /home/menna_25/docker
```

### 2. Create environment file
```bash
cp .env.example .env
```

### 3. Start the application
```bash
docker-compose up --build
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **PostgreSQL**: localhost:5432

## Manual Setup (Without Docker)

### 1. Setup PostgreSQL Database
```bash
# Create database
createdb simple_web_app

# Run initialization script
psql -U postgres -d simple_web_app -f database/init.sql
```

### 2. Setup Backend
```bash
cd backend
npm install
cp ../.env.example .env

# Update .env with your database credentials if needed
# DB_HOST=localhost (instead of postgres)

npm start
```

The backend will run on `http://localhost:5000`

### 3. Serve Frontend
```bash
# Option 1: Using Python (Python 3.x)
cd frontend
python -m http.server 3000

# Option 2: Using Node.js http-server (install first: npm install -g http-server)
http-server frontend -p 3000
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Health Check
```
GET /api/health
```

### Get All Items
```
GET /api/items
```
Response:
```json
[
  {
    "id": 1,
    "name": "Item Name",
    "description": "Item Description",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
]
```

### Get Single Item
```
GET /api/items/:id
```

### Create Item
```
POST /api/items
Content-Type: application/json

{
  "name": "New Item",
  "description": "Item description"
}
```

### Update Item
```
PUT /api/items/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "description": "Updated description"
}
```

### Delete Item
```
DELETE /api/items/:id
```

## Database Schema

### Items Table
```sql
CREATE TABLE items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```
DB_USER=postgres              # PostgreSQL username
DB_PASSWORD=password          # PostgreSQL password
DB_HOST=postgres              # Database host (postgres when using Docker)
DB_PORT=5432                  # Database port
DB_NAME=simple_web_app        # Database name
PORT=5000                     # Backend server port
NODE_ENV=development          # Environment
```

## Development

### Using Docker Compose with Live Reload

The Docker Compose setup includes:
- **Frontend**: Served by Nginx with proxy to backend API
- **Backend**: Volume mounted for code changes
- **Database**: Initialize with sample data

To watch for backend changes:
```bash
docker-compose up --build
# Make changes to backend/server.js
# Container will automatically restart
```

### Adding Dependencies

#### Frontend
Just add `<script>` or `<link>` tags to `frontend/index.html`

#### Backend
```bash
cd backend
npm install package-name
```

## Troubleshooting

### Connection Refused Error
- Ensure Docker is running: `docker ps`
- Wait for services to be healthy: `docker-compose logs`

### Database Connection Error
- Check environment variables in `.env`
- Verify database is running: `docker-compose logs postgres`

### Port Already in Use
- Change the port mapping in `docker-compose.yml`:
  ```yaml
  ports:
    - "8000:80"    # Get frontend on port 8000 instead
  ```

### CORS Errors
- CORS is already enabled in the backend
- Make sure frontend and backend are running on correct ports

## Stopping the Application

```bash
# Stop containers
docker-compose down

# Remove containers and volumes
docker-compose down -v
```

## Next Steps

- Add user authentication
- Implement search/filtering
- Add pagination
- Create additional database tables
- Deploy to a cloud platform (AWS, Heroku, DigitalOcean)

## License

MIT License - feel free to use this project as a template

## Support

For issues or questions, check the logs:
```bash
docker-compose logs -f
```
