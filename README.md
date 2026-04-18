# Login with Node

**Express** API for **user signup and login** with **PostgreSQL** storage, **bcrypt** password hashing, and **JWT** tokens issued on success.

## Tech stack

- Node.js  
- Express 5  
- PostgreSQL (`pg`)  
- `bcrypt` / `bcryptjs`  
- `jsonwebtoken`, `dotenv`  
- `nodemon` is listed in dependencies (you can run the server with `node server.js` or add a `dev` script that uses nodemon)

## Prerequisites

- Node.js (LTS)  
- PostgreSQL with database **`login_api`** (or change `config/db.js` to match your DB name)

## Database

The app expects a **`users`** table with at least these columns (see `queries/users.js`):

`first_name`, `last_name`, `dob`, `address`, `place`, `city`, `district`, `state`, `email`, `phone`, `password`

Example (adjust types as needed):

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  first_name TEXT,
  last_name TEXT,
  dob DATE,
  address TEXT,
  place TEXT,
  city TEXT,
  district TEXT,
  state TEXT,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  password TEXT NOT NULL
);
```

Update **`config/db.js`** so `user`, `password`, `host`, `port`, and `database` match your PostgreSQL instance.

## Configuration

**`config/config.env`** (loaded in `server.js`):

- `PORT` — server port (default in code: **5000** if unset)  
- `JWT_SECRET` — secret for signing tokens  
- `JWT_EXPIRE` — token lifetime (e.g. `1d`)

Do not commit real secrets to a public repository.

## Setup

```bash
cd "Login with node"
npm install
```

## Run locally

```bash
npm start
```

The console prints the port (e.g. `Server running on port 5000`).

## API (base path `/api/auth`)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/signup` | Register; returns JWT on success |
| POST | `/api/auth/login` | Login with email + password; returns JWT |

### Signup body (JSON)

Fields used by `controllers/auth.js`:

`first_name`, `last_name`, `dob`, `address`, `place`, `city`, `district`, `state`, `email`, `phone`, `password`

### Login body (JSON)

`email`, `password`

## Test locally

Replace `BASE` with your origin (e.g. `http://localhost:5000`).

**Signup** (one line; replace `BASE` and the JSON values):

```bash
curl -X POST BASE/api/auth/signup -H "Content-Type: application/json" -d '{"first_name":"Ada","last_name":"Lovelace","dob":"1815-12-10","address":"1","place":"London","city":"London","district":"X","state":"Y","email":"ada@example.com","phone":"000","password":"secret123"}'
```

**Windows PowerShell** alternative:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:5000/api/auth/signup" -ContentType "application/json" -Body '{"first_name":"Ada","last_name":"Lovelace","dob":"1815-12-10","address":"1","place":"London","city":"London","district":"X","state":"Y","email":"ada@example.com","phone":"000","password":"secret123"}'
```

**Login:**

```bash
curl -X POST BASE/api/auth/login -H "Content-Type: application/json" -d '{"email":"ada@example.com","password":"secret123"}'
```

Successful responses include a `token` string you can pass as `Authorization: Bearer <token>` to other services you build on top of this API.

## Project layout

| Path | Role |
|------|------|
| `server.js` | App entry, mounts `/api/auth` |
| `routes/auth.js` | Signup / login routes |
| `controllers/auth.js` | Signup / login logic |
| `repositories/users.js` | DB access |
| `queries/users.js` | SQL strings |
| `utils/passwordHelper.js` | Hash / compare passwords |
| `utils/jwtHelper.js` | Issue JWT |
