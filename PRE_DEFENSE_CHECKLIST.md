# HEALTHTRACK - DEFENSE DAY QUICK REFERENCE
**Keep this card with you during your defense**

## CRITICAL URLS
- Production Site: https://healthtrack.fun
- Health Check: https://healthtrack.fun/health (should show "status":"OK")
- Supabase Dashboard: https://supabase.com/dashboard
- Hostinger Panel: https://hpanel.hostinger.com

## TEST ACCOUNTS (create these before defense)
```
Email: staff@healthtrack.fun
Password: StaffPass123!
Role: staff

Email: test@healthtrack.fun  
Password: TestPass123!
Role: staff
```

## IF SITE IS DOWN - CHECK THIS ORDER
1. `/health` endpoint → tells you what's broken
2. Hostinger hPanel → Node.js → Check if app is running (green = running)
3. Hostinger hPanel → Error Logs → See actual error messages
4. Supabase Dashboard → Project Settings → API → Verify URL and keys are correct

## BACKUP PLAN - RUN LOCALLY
```bash
cd ~/Documents/healthtrack-defense/backend
npm install
npm start
```
Then open: http://localhost:3000
Tell panel: "This is our dev environment, production is identical"

## KEY FEATURES TO DEMO (in order)
1. Login (Supabase Auth)
2. Add Patient (Database Write)
3. Add to Queue (Queue System)
4. Process Queue (Status Change)
5. View Analytics (Data Aggregation)
6. Show DevTools F12 → Network → API calls with JWT tokens

## ARCHITECTURE BUZZWORDS
- "Supabase Auth - industry-standard, used by Mozilla"
- "RESTful API with Node.js/Express"
- "PostgreSQL database - ACID compliant"
- "JWT token authentication"
- "Role-based access control"
- "Responsive React frontend"
- "Cloud-hosted for 99.9% uptime"
- "Scalable - stateless architecture"

## IF ASKED TOUGH QUESTIONS
✅ "Great question - that's a future enhancement"
✅ "That's beyond the capstone scope, but worth exploring"
✅ "Let me check my documentation and follow up"
❌ Don't make up technical answers you're unsure about

## CONFIDENCE REMINDERS
- Your system WORKS
- It's PRODUCTION-READY
- You're using INDUSTRY-STANDARD tools
- You understand the PROBLEM and your SOLUTION
- Thousands of students have defended less functional projects

## EMERGENCY NUMBERS
(Write these here before defense)
- Teammate 1: _______________
- Teammate 2: _______________
- Teammate 3: _______________
- IT Support: _______________

---

**YOU'VE GOT THIS! 🎓**
Breathe. Smile. You know your system.
