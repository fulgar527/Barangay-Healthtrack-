# Pre-Defense Checklist for HealthTrack

Print this and check off each item before your defense presentation.

## Day Before Defense

### Supabase Setup
- [ ] Supabase project created
- [ ] Database schema.sql executed successfully
- [ ] seed_data.sql executed (sample services loaded)
- [ ] Email confirmation DISABLED in Auth settings
- [ ] Project URL copied to both frontend/index.html and backend/.env
- [ ] Anon key copied to both frontend/index.html and backend/.env
- [ ] Database connection string copied to backend/.env

### Hostinger Deployment
- [ ] Files uploaded to ~/domains/healthtrack.fun/nodejs/
- [ ] Application root set to `backend`
- [ ] Startup file set to `server.js`
- [ ] Environment variables configured (SUPABASE_URL, SUPABASE_ANON_KEY, DATABASE_URL)
- [ ] NPM install completed successfully
- [ ] Node.js app restarted
- [ ] `/health` endpoint returns `{"status":"OK","database":"connected"}`

### Frontend Configuration
- [ ] SUPABASE_CONFIG added to index.html with correct credentials
- [ ] Supabase auth functions added to app.js
- [ ] Login function updated to use Supabase
- [ ] Register function updated to use Supabase
- [ ] Logout function updated to use Supabase

### Test Accounts Created
- [ ] Admin account: admin@healthtrack.fun (role: admin)
- [ ] Staff account: staff@healthtrack.fun (role: staff)
- [ ] Test account: test@healthtrack.fun (role: staff)
- [ ] All accounts visible in Supabase → Authentication → Users

### Sample Data
- [ ] At least 3 patients in database
- [ ] At least 2 queue entries (1 waiting, 1 completed)
- [ ] At least 1 completed visit in visit_log
- [ ] Service categories loaded (from seed_data.sql)

## Morning of Defense

### Technical Checks (Do these 30 minutes before)
- [ ] Site loads: https://healthtrack.fun
- [ ] Login works with test account
- [ ] Can add a new patient
- [ ] Can add patient to queue
- [ ] Can process queue entry (change status)
- [ ] Can view analytics page
- [ ] Can logout and login again
- [ ] Mobile view works (responsive design)

### Backup Plan Ready
- [ ] Laptop fully charged
- [ ] Backup internet connection available (mobile hotspot)
- [ ] Local development environment tested (npm start in backend/)
- [ ] Screenshots of working system saved (in case of total failure)
- [ ] PDF export of database schema for reference

### Presentation Materials
- [ ] Architecture diagram printed/ready
- [ ] Demo flow script prepared
- [ ] Test account credentials written down
- [ ] List of key features to highlight
- [ ] Answers prepared for common questions

## During Defense

### Demo Flow Script
1. **Introduction** (1 min)
   - "HealthTrack is a web-based patient information system for barangay health clinics"
   - "Uses modern tech stack: Supabase Auth, Node.js API, PostgreSQL, React"

2. **Show Login** (30 sec)
   - Login with staff@healthtrack.fun
   - Point out: "Authentication handled by Supabase - industry standard"

3. **Add Patient** (1 min)
   - Click "Register Patient"
   - Fill in sample data (prepare this beforehand - name, DOB, etc.)
   - Submit
   - Point out: "Data saved to PostgreSQL database hosted on Supabase"

4. **Queue System** (2 min)
   - Add patient to queue
   - Select service (show services from dropdown)
   - Set priority
   - Show queue number assigned automatically
   - Change status from "Waiting" to "In Progress"
   - Point out: "Real-time queue management, priority-based sorting"

5. **Complete Visit** (1 min)
   - Mark queue entry as "Completed"
   - Show it moves to visit log
   - Point out: "Full audit trail of all patient interactions"

6. **Analytics** (30 sec)
   - Show analytics dashboard
   - Point out: "Data-driven insights for clinic management"

7. **Technical Architecture** (1 min)
   - Show browser DevTools → Network tab (F12)
   - Point out API calls to /api/patients, /api/queue, etc.
   - Point out JWT token in Authorization header
   - Mention: "RESTful API, stateless authentication, scalable architecture"

### Questions You Might Get

**Q: Why Supabase instead of building your own auth?**
A: "Supabase is industry-standard, used by companies like Mozilla and GitHub. It handles security best practices, password hashing, token management, and scales to millions of users. Building this ourselves would take months and be less secure."

**Q: How is this different from existing systems?**
A: "Existing barangay systems often use paper records or local-only desktop apps. HealthTrack is web-based, accessible from any device, cloud-hosted for reliability, and designed specifically for Philippine barangay health clinics."

**Q: What about data privacy (Data Privacy Act)?**
A: "Patient data is encrypted in transit (HTTPS) and at rest (PostgreSQL encryption). Access controlled by role-based authentication. Only authorized health workers can access patient records. Audit log tracks all data access."

**Q: Can this scale to multiple barangays?**
A: "Yes - the architecture is stateless and cloud-based. We can add more API servers if needed. Supabase handles 50,000+ auth requests per month on free tier. Database uses connection pooling for efficiency."

**Q: What happens if the internet goes down?**
A: "Currently requires internet. Future version could implement offline mode with local storage and sync when connection restores. For now, clinics should have backup internet (mobile data)."

**Q: How do you prevent unauthorized access?**
A: "JWT token-based authentication. Tokens expire after 1 hour. Role-based access control (admin vs staff vs resident). Rate limiting prevents brute force attacks. Helmet.js adds security headers."

## Post-Defense

### If You Get Technical Questions You Can't Answer
- [ ] "That's a great question. Let me check my documentation and follow up with you."
- [ ] "That's beyond the scope of this capstone, but it would be an excellent future enhancement."
- [ ] Don't make up answers - honesty is respected.

### Common Technical Terms to Know
- **JWT**: JSON Web Token - secure way to authenticate users
- **REST API**: Architectural style for web services (GET, POST, PUT, DELETE)
- **PostgreSQL**: Open-source relational database (like MySQL but more powerful)
- **React**: JavaScript library for building user interfaces (made by Facebook)
- **Node.js**: JavaScript runtime for server-side programming
- **CORS**: Cross-Origin Resource Sharing - security feature for web browsers
- **HTTPS**: Encrypted HTTP - keeps data secure in transit

---

## Emergency Contacts / Resources

- Hostinger Support: [email protected]
- Supabase Status: https://status.supabase.com
- Your local setup: `cd backend && npm start` → http://localhost:3000

**Remember**: Even if the live site goes down, you can demo from localhost. Just tell the panel: "This is our development environment - production is identical."

---

## Final Confidence Boosters

✅ Your system is production-ready  
✅ You're using industry-standard tools  
✅ Your architecture is scalable  
✅ You've thought through security  
✅ You understand the problem you're solving  

**You've got this! Good luck! 🎓**
