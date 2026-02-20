# Facebook Ads Management Tool - Vercel Deployment Guide

## Prerequisites

1. **Vercel Account** - Sign up at [vercel.com](https://vercel.com)
2. **PostgreSQL Database** - Choose one of the following options:
   - **Vercel Postgres** (Recommended) - Easy integration with Vercel
   - **Supabase** - Free tier available at [supabase.com](https://supabase.com)
   - **Neon** - Free tier available at [neon.tech](https://neon.tech)
   - **Railway** - Free tier available at [railway.app](https://railway.app)

## Step-by-Step Deployment

### Option A: Vercel Postgres (Recommended)

1. **Create a new project on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your Git repository (GitHub, GitLab, or Bitbucket)
   - Or use Vercel CLI: `vercel`

2. **Add Vercel Postgres Storage**
   - In your Vercel project dashboard, go to **Storage**
   - Click **Create Database**
   - Select **Postgres**
   - Choose a region close to your users
   - Click **Create**

3. **Environment Variables**
   - Vercel will automatically add `DATABASE_URL` and `DIRECT_URL`
   - You can view them in **Settings → Environment Variables**

4. **Deploy**
   - Push your code to Git or run `vercel --prod`
   - Vercel will automatically run `prisma generate` and `next build`

### Option B: Supabase

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com) and create a new project
   - Wait for the project to be provisioned

2. **Get Connection Strings**
   - Go to **Settings → Database**
   - Copy the **Connection string** (URI format)
   - For `DATABASE_URL`, append `?pgbouncer=true` to enable connection pooling
   - For `DIRECT_URL`, use the same string without `pgbouncer=true`

3. **Add to Vercel Environment Variables**
   ```
   DATABASE_URL=postgresql://postgres:xxx@db.xxx.supabase.co:5432/postgres?pgbouncer=true
   DIRECT_URL=postgresql://postgres:xxx@db.xxx.supabase.co:5432/postgres
   ```

### Option C: Neon

1. **Create Neon Project**
   - Go to [neon.tech](https://neon.tech) and create a new project
   - Copy the connection string

2. **Add to Vercel Environment Variables**
   ```
   DATABASE_URL=postgresql://xxx:xxx@xxx.neon.tech/neondb?sslmode=require&pgbouncer=true&connect_timeout=15
   DIRECT_URL=postgresql://xxx:xxx@xxx.neon.tech/neondb?sslmode=require
   ```

## Database Migration

After setting up your database:

1. **Run migrations** (locally with your production database URL):
   ```bash
   # Set your production DATABASE_URL in .env
   bun run db:migrate:prod
   ```

2. **Or push schema directly**:
   ```bash
   bun run db:push
   ```

## Local Development with PostgreSQL

For local development, you can:

1. **Use a local PostgreSQL instance**
   ```bash
   # Install PostgreSQL locally and create a database
   createdb fbads
   
   # Update .env
   DATABASE_URL="postgresql://postgres:password@localhost:5432/fbads"
   DIRECT_URL="postgresql://postgres:password@localhost:5432/fbads"
   ```

2. **Use Docker for PostgreSQL**
   ```bash
   docker run --name fbads-postgres -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres
   
   # Update .env
   DATABASE_URL="postgresql://postgres:password@localhost:5432/postgres"
   DIRECT_URL="postgresql://postgres:password@localhost:5432/postgres"
   ```

3. **Use the same cloud database for development** (easiest option)

## Troubleshooting

### Common Issues

1. **Build fails with Prisma errors**
   - Make sure `DATABASE_URL` and `DIRECT_URL` are set in Vercel
   - Run `prisma generate` locally to test

2. **Database connection errors**
   - Check if your database allows connections from Vercel's IP range
   - For Neon/Supabase, make sure SSL is enabled (`sslmode=require`)

3. **"Prisma Client is not initialized" error**
   - Make sure `postinstall` script runs correctly
   - Check Vercel build logs for Prisma generation errors

4. **Migration errors**
   - Run `bun run db:push` to sync schema without migrations
   - Or create proper migrations with `bun run db:migrate`

## Environment Variables Summary

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | Connection string with pgbouncer (for serverless) | Yes |
| `DIRECT_URL` | Direct connection string (for migrations) | Yes |

## Features Checklist

- ✅ Dashboard with performance metrics
- ✅ Multi-account support
- ✅ Campaign management
- ✅ Creative library
- ✅ A/B Testing
- ✅ Marketing strategies
- ✅ Automation rules
- ✅ AI recommendations
- ✅ Competitor analysis
- ✅ Targeting audience builder
- ✅ Ad copy generator
- ✅ Budget pacing simulator
- ✅ Conversion funnel tracker
- ✅ Multi-currency support
- ✅ Pixel event tracker
- ✅ Lookalike audience builder
- ✅ Ad placement optimizer
- ✅ Seasonal campaign templates
- ✅ AI Chat assistant
- ✅ Website builder with Pixel Events

## Support

For issues or questions:
1. Check Vercel build logs
2. Check Vercel function logs
3. Verify database connectivity
4. Check environment variables
