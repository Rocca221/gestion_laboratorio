# Back Simple Express

Simple Express API with authentication, user management, and materias (subjects) management.

## Features

- User authentication with JWT
- Role-based access control
- Rate limiting
- MySQL database integration
- Input validation
- Error handling middleware
- CORS enabled

## Project Structure

```
src/
├── config/          # Configuration files
├── controllers/     # Request handlers
├── services/        # Business logic
├── repositories/    # Database queries
├── routes/          # API routes
├── middleware/      # Express middleware
├── utils/           # Utility functions
├── database/        # SQL schemas
├── app.js          # Express app setup
└── server.js       # Server entry point
```

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with your configuration:
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials

## Database Setup

1. Create a MySQL database:
```sql
CREATE DATABASE database_name;
```

2. Run the schema:
```bash
mysql -u root -p database_name < src/database/schema.sql
```

3. (Optional) Seed sample data:
```bash
mysql -u root -p database_name < src/database/seed.sql
```

## Running the Server

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will start on the port specified in `.env` (default: 3000)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users (requires auth)
- `GET /api/users/:id` - Get user by ID (requires auth)
- `PUT /api/users/:id` - Update user (requires auth)
- `DELETE /api/users/:id` - Delete user (requires auth)

### Materias (Subjects)
- `GET /api/materias` - Get all materias
- `GET /api/materias/:id` - Get materia by ID
- `POST /api/materias` - Create materia (requires auth)
- `PUT /api/materias/:id` - Update materia (requires auth)
- `DELETE /api/materias/:id` - Delete materia (requires auth)

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `DB_HOST` - Database host
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name
- `JWT_SECRET` - JWT secret key
- `JWT_EXPIRE` - JWT expiration time

## License

ISC
