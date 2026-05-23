# HealthTrack - Defense Ready Package

**Supabase Auth + Node.js API + PostgreSQL**

## Quick Setup (30 minutes total)

### 1. Supabase (15 min)
```
1. Create project at supabase.com
2. Settings → API → Copy URL & anon key
3. Settings → Database → Copy connection string
4. SQL Editor → Run database/schema.sql
5. SQL Editor → Run database/seed_data.sql
6. Authentication → Settings → Disable email confirmation
```

### 2. Configure Frontend (5 min)
Edit `frontend/index.html`:
```javascript
window.SUPABASE_CONFIG = {
  url: 'https://YOUR-PROJECT.supabase.co',
  anonKey: 'eyJhbGc...'
};
```

Edit `frontend/app.js` - add Supabase auth functions at the top (see DEPLOYMENT_GUIDE.md Part 2.2)

### 3. Deploy to Hostinger (10 min)
```
1. Upload backend/ and frontend/ folders
2. Edit backend/.env with your credentials
3. hPanel → Node.js:
   - Application root: backend
   - Startup file: server.js
4. Run NPM Install
5. Restart app
```

### 4. Test
```
Visit: https://healthtrack.fun/health
Should show: {"status":"OK","database":"connected","auth":"supabase"}
```

## Files Overview

```
defense-package/
├── backend/              ← Node.js API server
│   ├── server.js        ← Main server with Supabase Auth
│   ├── package.json     ← Dependencies
│   ├── db.js            ← PostgreSQL connection
│   ├── routes/          ← API endpoints
│   └── .env             ← Configuration (EDIT THIS)
├── frontend/            ← React app
│   ├── index.html       ← Entry point (ADD SUPABASE CONFIG)
│   ├── app.js           ← Main app (MODIFY AUTH FUNCTIONS)
│   └── styles.css       ← Styling
├── database/            ← SQL schemas
│   ├── schema.sql       ← Main database structure
│   └── seed_data.sql    ← Sample data
└── DEPLOYMENT_GUIDE.md  ← Full documentation
```

## Environment Variables Needed

```env
# Supabase
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGc...

# Database
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.xxxxx.supabase.co:5432/postgres

# Server
PORT=3000
NODE_ENV=production
ALLOWED_ORIGIN=https://healthtrack.fun
```

## During Defense - Demo Flow

1. **Show Architecture Diagram**
   - Frontend (React) ← API (Node/Express) ← Database (PostgreSQL)
   - Auth handled by Supabase

2. **Live Demo**
   - Register new user → Check Supabase dashboard (user appears)
   - Login → Get JWT token
   - Add patient → Database write
   - Queue patient → Queue system
   - Process queue → Status updates
   - View analytics → Data aggregation

3. **Security Highlights**
   - JWT authentication (Supabase)
   - HTTPS encryption
   - CORS protection
   - Rate limiting
   - Input validation

4. **Scalability Points**
   - Stateless API (horizontal scaling)
   - Connection pooling
   - Supabase handles 50K+ auth/month
   - CDN-ready frontend

## Troubleshooting During Defense

| Problem | Quick Fix |
|---------|-----------|
| 503 Error | Check `/health` - shows what's broken |
| "Something went wrong" | F12 → Console → check frontend errors |
| "Invalid token" | Verify SUPABASE_URL & ANON_KEY match in frontend + backend |
| "Database error" | Check DATABASE_URL format (must start with `postgresql://`) |
| Can't login | Check Supabase → Authentication → Users (is user there?) |

## Backup Plan

If production site fails during defense:
1. Run locally: `cd backend && npm start`
2. Open `http://localhost:3000`
3. Mention: "This is our development environment, production is identical"

## Post-Defense TODO

- [ ] Enable email verification in Supabase
- [ ] Add error tracking (Sentry)
- [ ] Set up database backups
- [ ] Add rate limiting per user
- [ ] Implement audit logging
- [ ] Add automated tests

---

**Need help? Read DEPLOYMENT_GUIDE.md for step-by-step instructions.**

**System Requirements:**
- Node.js 18+ (Hostinger provides this)
- PostgreSQL 13+ (Supabase provides this)
- Modern browser (Chrome, Firefox, Safari, Edge)
