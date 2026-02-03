# Deployment Checklist

## Pre-Deployment

- [ ] Code is committed to Git
- [ ] All tests pass (if any)
- [ ] No console errors in development
- [ ] Environment variables documented

## Database Setup

- [ ] PostgreSQL database created (Vercel Postgres, Supabase, Neon, etc.)
- [ ] Connection string obtained
- [ ] `DATABASE_URL` environment variable set
- [ ] Prisma schema updated for PostgreSQL (if using external DB)
- [ ] Database migrations run: `npx prisma migrate deploy`
- [ ] Database seeded: `npm run db:seed`

## Vercel Configuration

- [ ] Project created on Vercel
- [ ] GitHub repository connected
- [ ] Build settings configured:
  - [ ] Framework: Next.js
  - [ ] Build Command: `npm run build`
  - [ ] Output Directory: `.next`
- [ ] Environment variables set:
  - [ ] `DATABASE_URL`
  - [ ] `NEXT_PUBLIC_APP_URL` (optional)
- [ ] Domain configured (optional)

## Post-Deployment

- [ ] Home page loads correctly
- [ ] Dashboard displays data
- [ ] Prompt builder works
- [ ] Prompt optimizer works
- [ ] Templates page loads
- [ ] History page shows prompts
- [ ] Settings page accessible
- [ ] Database operations work
- [ ] Copy-to-clipboard works
- [ ] All navigation links work

## Production Optimizations (Optional)

- [ ] Custom domain configured
- [ ] SSL certificate active (automatic on Vercel)
- [ ] Analytics added (optional)
- [ ] Error monitoring set up (Sentry, etc.)
- [ ] Performance monitoring enabled
- [ ] CDN configured (automatic on Vercel)

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Verify all dependencies in `package.json`
- Ensure Prisma Client is generated

### Database Connection Fails
- Verify `DATABASE_URL` format
- Check database is accessible
- Ensure migrations are run

### Runtime Errors
- Check Vercel function logs
- Verify environment variables
- Test locally with production settings

## Rollback Plan

If deployment fails:
1. Check Vercel deployment logs
2. Revert to previous working commit
3. Fix issues locally
4. Redeploy

## Support

- Vercel Docs: https://vercel.com/docs
- Prisma Docs: https://www.prisma.io/docs
- Next.js Docs: https://nextjs.org/docs
