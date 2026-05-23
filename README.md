# HealthTrack Deployment Guide
## Supabase Auth + Hostinger VPS Architecture

**FOR YOUR CAPSTONE DEFENSE**

This package contains a production-ready HealthTrack system with:
- ✅ Supabase Auth (modern, scalable authentication)
- ✅ Node.js/Express API backend
- ✅ PostgreSQL database on Supabase
- ✅ React frontend with Tailwind CSS

---

## Prerequisites

1. **Supabase Account** - https://supabase.com (free tier works)
2. **Hostinger VPS/Node.js Hosting** - where the API will run
3. **Domain** - healthtrack.fun (already configured)

---

## Part 1: Supabase Setup (15 minutes)

### Step 1.1: Create Supabase Project

1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Project name: `healthtrack-defense`
4. Database password: **Save this securely!**
5. Region: Choose closest to Philippines (Singapore recommended)
6. Click "Create new project" and wait ~2 minutes

### Step 1.2: Get API Credentials

1. In Supabase dashboard → Settings → API
2. Copy these values (you'll need them later):
   - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
   - **anon/public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (long string)
   
### Step 1.3: Get Database Connection String

1. Settings → Database → Connection string
2. Select **"URI"** tab
3. Copy the connection string, it looks like:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres
   ```
4. Replace `[YOUR-PASSWORD]` with your actual database password

**Alternative (recommended):** Use the **Connection pooler**:
   ```
   postgresql://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres
   ```

### Step 1.4: Run Database Schema

1. In Supabase dashboard → SQL Editor → New query
2. Open `database/schema.sql` from this package
3. Copy the ENTIRE contents and paste into the query editor
4. Click "Run" (bottom right)
5. You should see: "Success. No rows returned"
6. Repeat for `database/seed_data.sql` (adds sample services)

### Step 1.5: Configure Supabase Auth

1. Authentication → Settings → Auth Providers
2. **Enable Email** provider (should be on by default)
3. **Site URL**: Set to `https://healthtrack.fun` (your domain)
4. **Redirect URLs**: Add `https://healthtrack.fun/*`
5. Scroll down and **DISABLE** "Confirm email" (for easier testing during defense)
   - Toggle "Enable email confirmations" to OFF

---

## Part 2: Configure Frontend (5 minutes)

### Step 2.1: Add Supabase Config to index.html

1. Open `frontend/index.html`
2. Find this section:
   ```javascript
   window.SUPABASE_CONFIG = {
     url: '', // Will be set from environment or inline
     anonKey: '' // Will be set from environment or inline
   };
   ```
3. Replace with YOUR credentials:
   ```javascript
   window.SUPABASE_CONFIG = {
     url: 'https://xxxxxxxxxxxxx.supabase.co',  // Your Project URL
     anonKey: 'eyJhbGc...' // Your anon/public key
   };
   ```

### Step 2.2: Update app.js Auth Layer

1. Open `frontend/app.js`
2. Find the top section (lines 1-30) where API_BASE_URL is defined
3. **ADD** this right after the imports, before any other code:

```javascript
// Initialize Supabase client
const { createClient } = supabase;
const supabaseClient = createClient(
  window.SUPABASE_CONFIG.url,
  window.SUPABASE_CONFIG.anonKey
);

// Auth helper functions
async function supabaseSignUp(email, password, username, role) {
  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: { username, role } // Store in user_metadata
    }
  });
  if (error) throw new Error(error.message);
  return data;
}

async function supabaseSignIn(email, password) {
  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });
  if (error) throw new Error(error.message);
  return data;
}

async function supabaseSignOut() {
  const { error } = await supabaseClient.auth.signOut();
  if (error) throw new Error(error.message);
}

async function getSupabaseSession() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  return session;
}

// Update token management to use Supabase
let _authToken = null;
(async () => {
  const session = await getSupabaseSession();
  if (session) _authToken = session.access_token;
})();

const getToken = () => _authToken;
const setToken = (t) => { _authToken = t; };
```

4. Find your login function (search for `async function handleLogin` or similar)
5. Replace the login API call with:

```javascript
async function handleLogin(email, password) {
  try {
    const { session, user } = await supabaseSignIn(email, password);
    setToken(session.access_token);
    // Rest of your login logic...
  } catch (error) {
    // Error handling...
  }
}
```

6. Find your register function and replace with:

```javascript
async function handleRegister(email, password, username, role) {
  try {
    await supabaseSignUp(email, password, username, role);
    // Show success message
    alert('Account created! Please sign in.');
  } catch (error) {
    // Error handling...
  }
}
```

7. Find logout function and replace with:

```javascript
async function handleLogout() {
  await supabaseSignOut();
  setToken(null);
  // Clear state and redirect to login...
}
```

**Note**: The rest of your app.js (patients, queue, services, etc.) stays EXACTLY the same! Only the auth functions change.

---

## Part 3: Deploy Backend to Hostinger (10 minutes)

### Step 3.1: Upload Files

1. Connect to Hostinger via File Manager or FTP
2. Navigate to `~/domains/healthtrack.fun/nodejs/`
3. Upload the entire `backend/` folder
4. Structure should be:
   ```
   ~/domains/healthtrack.fun/nodejs/
     ├── backend/
     │   ├── server.js
     │   ├── package.json
     │   ├── db.js
     │   ├── routes/
     │   └── .env
     └── frontend/
         ├── index.html
         ├── app.js
         └── ...
   ```

### Step 3.2: Configure Environment Variables

Option A: Edit backend/.env file directly:

```env
PORT=3000
NODE_ENV=production

SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGc...

DATABASE_URL=postgresql://postgres:[PASSWORD]@db.xxxxx.supabase.co:5432/postgres?sslmode=require

ALLOWED_ORIGIN=https://healthtrack.fun
```

Option B: Use hPanel Environment Variables (recommended):
1. hPanel → Node.js → Environment Variables
2. Add each variable from above

### Step 3.3: Configure Node.js App

In hPanel → Node.js:

| Setting           | Value           |
| ----------------- | --------------- |
| Application root  | `backend`       |
| Startup file      | `server.js`     |
| Node.js version   | 18 or 20        |
| Application URL   | healthtrack.fun |

### Step 3.4: Install Dependencies

Click **"Run NPM Install"** in the Node.js panel, or via SSH:

```bash
cd ~/domains/healthtrack.fun/nodejs/backend
npm install
```

### Step 3.5: Start the Server

Click **"Restart"** in the Node.js panel.

---

## Part 4: Verify Everything Works

### Test 1: API Health Check

Visit: `https://healthtrack.fun/health`

Expected response:
```json
{
  "status": "OK",
  "api": "running",
  "database": "connected",
  "auth": "supabase",
  "hasSupabaseUrl": true,
  "hasDbUrl": true
}
```

### Test 2: Create Test Account

1. Go to `https://healthtrack.fun`
2. Click "Sign Up" or "Register"
3. Create an account:
   - Email: `test@healthtrack.fun`
   - Password: `TestPass123!`
   - Username: `testuser`
   - Role: `staff`
4. Sign in with those credentials

### Test 3: Check Supabase Dashboard

1. Supabase → Authentication → Users
2. You should see your test user listed
3. Supabase → Table Editor → select `patients`, `services`, `queue` tables
4. These should all exist and have the correct columns

---

## Troubleshooting

### "Something went wrong" on homepage

**Cause**: Frontend files not found or CORS issue

**Fix**:
1. Verify `frontend/index.html` exists at `~/domains/healthtrack.fun/nodejs/frontend/`
2. Check browser console (F12) for errors
3. Verify ALLOWED_ORIGIN matches your domain

### "Invalid or expired token"

**Cause**: Supabase credentials mismatch

**Fix**:
1. Double-check SUPABASE_URL and SUPABASE_ANON_KEY in both:
   - `frontend/index.html` (window.SUPABASE_CONFIG)
   - `backend/.env` (or Environment Variables)
2. Make sure they're from the SAME Supabase project

### "Database connection failed"

**Cause**: Wrong DATABASE_URL format

**Fix**:
1. Get fresh connection string from Supabase (Settings → Database → Connection string → URI)
2. Make sure it starts with `postgresql://` (NOT `https://`)
3. Replace `[YOUR-PASSWORD]` with your actual password
4. Try the pooler connection string if direct connection times out

### "Cannot find module 'dotenv'" or similar

**Cause**: npm install didn't run

**Fix**:
```bash
cd ~/domains/healthtrack.fun/nodejs/backend
npm install
```

Then restart the Node.js app in hPanel.

---

## For Your Defense Presentation

### Key Points to Highlight

1. **Modern Architecture**:
   - Supabase Auth (industry-standard, used by companies like GitHub)
   - REST API backend (Node.js/Express)
   - PostgreSQL database (ACID-compliant, production-grade)
   - React frontend (component-based UI)

2. **Security Features**:
   - JWT token-based authentication via Supabase
   - Password hashing handled by Supabase (bcrypt + salt)
   - HTTPS encryption (via Hostinger)
   - CORS protection
   - Rate limiting on API endpoints
   - Helmet.js security headers

3. **Scalability**:
   - Supabase handles 50,000+ auth requests/month (free tier)
   - Connection pooling for database efficiency
   - Stateless API (can add more servers if needed)
   - CDN-ready frontend (static files)

4. **Production-Ready**:
   - Health monitoring endpoint
   - Error logging
   - Graceful shutdown handling
   - Environment-based configuration

### Demo Flow Suggestion

1. Show login/registration (Supabase Auth)
2. Add a patient (database write)
3. Add patient to queue (queueing system)
4. Process queue entry (status changes)
5. View analytics (data aggregation)
6. Show audit log (activity tracking)

---

## Emergency Contact

If you encounter issues right before your defense:

1. Check `/health` endpoint first - tells you what's broken
2. Check Hostinger error logs: hPanel → Advanced → Error Logs
3. Check browser console (F12) for frontend errors
4. Worst case: Use your local development setup and demo from localhost
   (Just make sure your slides say "prototype" instead of "production")

---

## Post-Defense: Next Steps

After your defense, consider:

1. Enable email verification in Supabase
2. Set up proper error tracking (Sentry)
3. Add automated database backups
4. Implement proper logging (Winston/Bunyan)
5. Add end-to-end tests

**Good luck with your defense! 🎓**
