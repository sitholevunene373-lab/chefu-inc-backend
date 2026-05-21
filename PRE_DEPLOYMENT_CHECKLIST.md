# Pre-Deployment Checklist

Use this checklist to ensure your backend is ready for production deployment.

## ✅ Development Setup

- [ ] Node.js 18+ installed
- [ ] Dependencies installed: `npm install`
- [ ] `.env` file created with Firebase credentials
- [ ] Firebase project created
- [ ] Firestore database enabled
- [ ] Authentication enabled in Firebase

## ✅ Firebase Configuration

- [ ] Firebase project ID set in `.env`
- [ ] Service account private key added (with proper newlines)
- [ ] Client email configured
- [ ] `courses` collection created in Firestore
- [ ] Sample courses added to Firestore
- [ ] Firestore security rules configured

## ✅ Local Testing

- [ ] Server starts: `npm run start:dev`
- [ ] Health endpoint works: `curl http://localhost:3000/health`
- [ ] Can fetch courses: `curl http://localhost:3000/courses`
- [ ] CORS configured for localhost:3001
- [ ] Token verification works
- [ ] Course CRUD operations tested

## ✅ Code Quality

- [ ] No console errors or warnings
- [ ] No TypeScript compilation errors: `npm run build`
- [ ] Linting passes: `npm run lint`
- [ ] Code formatted: `npm run format`
- [ ] Error handling implemented
- [ ] Logging added for debugging

## ✅ Security

- [ ] Environment variables not in version control
- [ ] `.env` added to `.gitignore`
- [ ] Firebase credentials secured
- [ ] CORS origin restricted
- [ ] JWT guard protecting routes
- [ ] Input validation implemented
- [ ] Error messages don't leak sensitive info

## ✅ Database

- [ ] Firestore indexes created:
  - [ ] `courses` - `level` (Asc)
  - [ ] `courses` - `instructor` (Asc)
  - [ ] `courses` - `createdAt` (Desc)
- [ ] Security rules reviewed
- [ ] Read/write limits set
- [ ] Backup strategy planned
- [ ] Data structure matches API

## ✅ API Endpoints

- [ ] Auth endpoints tested
  - [ ] POST `/auth/verify-token`
  - [ ] POST `/auth/verify-email`
  - [ ] GET `/auth/me`
  - [ ] POST `/auth/revoke-tokens`
  - [ ] POST `/auth/create-custom-token`
- [ ] Course endpoints tested
  - [ ] GET `/courses`
  - [ ] GET `/courses/:id`
  - [ ] GET `/courses/search?q=`
  - [ ] GET `/courses/level/:level`
  - [ ] GET `/courses/instructor/:instructor`
  - [ ] POST `/courses`
  - [ ] PUT `/courses/:id`
  - [ ] DELETE `/courses/:id`

## ✅ Documentation

- [ ] README updated
- [ ] API documentation complete
- [ ] Deployment guide written
- [ ] Quick start guide ready
- [ ] Setup instructions clear
- [ ] Troubleshooting section added
- [ ] Code comments added where needed

## ✅ Deployment

- [ ] Choose deployment platform
- [ ] Create deployment account
- [ ] Configure environment variables in host
- [ ] Set up HTTPS/SSL certificate
- [ ] Configure custom domain (api.chefuinc.com)
- [ ] Set up monitoring/logging
- [ ] Create deployment pipeline/CI-CD
- [ ] Test API from production domain

## ✅ Monitoring & Logging

- [ ] Logging service configured
- [ ] Error tracking setup (Sentry, etc.)
- [ ] Performance monitoring enabled
- [ ] Uptime monitoring configured
- [ ] Alerts configured
- [ ] Log aggregation setup
- [ ] Database usage monitored

## ✅ Performance

- [ ] Database query optimization done
- [ ] Indexes configured
- [ ] Caching strategy implemented
- [ ] Load testing completed
- [ ] Response times acceptable
- [ ] Error rates low
- [ ] Firestore reads/writes optimized

## ✅ Frontend Integration

- [ ] Frontend knows API URL
- [ ] Frontend includes Authorization header
- [ ] CORS configuration allows frontend domain
- [ ] Token refresh mechanism implemented
- [ ] Error handling on frontend
- [ ] Loading states handled
- [ ] End-to-end testing completed

## ✅ Domain & SSL

- [ ] DNS records updated
- [ ] CNAME pointing to backend
- [ ] DNS propagated (check with nslookup)
- [ ] SSL certificate issued
- [ ] HTTPS redirect working
- [ ] Mixed content warnings fixed
- [ ] Domain accessible

## ✅ Final Review

- [ ] Code reviewed by team
- [ ] Security review completed
- [ ] Performance testing done
- [ ] Load testing completed
- [ ] Disaster recovery plan ready
- [ ] Backup strategy verified
- [ ] Rollback plan documented
- [ ] All team members trained

## ✅ Post-Deployment

- [ ] Monitor error rates
- [ ] Check response times
- [ ] Verify all endpoints working
- [ ] Monitor Firestore usage
- [ ] Review logs daily
- [ ] Update status page
- [ ] Notify users (if applicable)
- [ ] Document any issues

---

## Critical Configuration

### Must Have
```env
FIREBASE_PROJECT_ID=your-project
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-...@...iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n
FRONTEND_URL=https://chefuinc.com
PORT=3000
```

### Recommended
```env
NODE_ENV=production
LOG_LEVEL=info
DATABASE_TIMEOUT=30000
API_RATE_LIMIT=100
```

---

## Quick Commands for Verification

```bash
# Build production version
npm run build

# Check for lint errors
npm run lint

# Run tests
npm run test

# Check dependencies for vulnerabilities
npm audit

# View compiled output
ls -la dist/

# Check env variables
echo $FIREBASE_PROJECT_ID
echo $FIREBASE_CLIENT_EMAIL
```

---

## Rollback Procedure

If issues occur after deployment:

1. **Immediate Actions**
   ```bash
   # Revert to previous version
   git revert <commit-hash>
   npm run build
   npm run start:prod
   ```

2. **Database Rollback**
   - Restore from latest backup
   - OR manually revert data in Firestore

3. **Notify Users**
   - Update status page
   - Send notification
   - Post incident report

4. **Post-Incident**
   - Investigate root cause
   - Fix issues
   - Add tests to prevent recurrence
   - Update documentation

---

## Support Contacts

- **Firebase Support:** https://firebase.google.com/support
- **NestJS Community:** https://discord.gg/nestjs
- **Stack Overflow:** Tag with `nestjs` + `firebase`
- **Team:** [Add your team contacts]

---

## Notes

Add any additional notes or specific configurations for your deployment:

```
[Add your notes here]
```

---

**Last Updated:** [Date]
**Deployment Status:** Ready/In Progress/Completed
**Deployed By:** [Name]
**Notes:** [Any special deployment notes]

---

✅ **Ready to Deploy!** Follow this checklist to ensure a smooth production rollout.
