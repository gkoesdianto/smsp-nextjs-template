# DigitalOcean Deployment Guide - SMS Perkasa B2B Platform v2.2

This guide covers deploying the SMS Perkasa B2B Platform v2.2 to DigitalOcean App Platform with production-ready infrastructure including health checks, rate limiting, caching, and database migrations.

**Version**: 2.2  
**Last Updated**: January 2025 (v2.2 - Enhanced with TypeScript and production infrastructure)  
**Audience**: DevOps engineers, system administrators, and developers

## 📋 Table of Contents

1. [📌 Prerequisites](#-prerequisites)
2. [🚀 DigitalOcean App Platform Setup](#-digitalocean-app-platform-setup)
   - [Create New App](#1-create-new-app)
   - [Configure App Settings](#2-configure-app-settings)
   - [Database Configuration](#3-database-configuration)
   - [Static Assets with Spaces CDN](#4-static-assets-with-spaces-cdn)
3. [📦 Deployment Process](#-deployment-process)
   - [Initial Deployment](#1-initial-deployment)
   - [Deployment Workflow](#2-deployment-workflow)
   - [Staging Environment](#3-staging-environment)
4. [📊 Monitoring and Logging](#-monitoring-and-logging)
   - [App Platform Monitoring](#1-app-platform-monitoring)
   - [Custom Monitoring](#2-custom-monitoring)
   - [Logging Configuration](#3-logging-configuration)
5. [⚡ Performance Optimization](#-performance-optimization)
   - [Caching Strategy](#1-caching-strategy)
   - [Image Optimization](#2-image-optimization)
   - [Database Optimization](#3-database-optimization)
6. [🔒 Security Configuration](#-security-configuration)
   - [Security Headers](#1-security-headers)
   - [Environment Security](#2-environment-security)
   - [DDoS Protection](#3-ddos-protection)
7. [📈 Scaling Configuration](#-scaling-configuration)
   - [Auto-scaling](#1-auto-scaling)
   - [Load Testing](#2-load-testing)
   - [Scaling Checklist](#3-scaling-checklist)
8. [💾 Backup and Recovery](#-backup-and-recovery)
   - [Database Backups](#1-database-backups)
   - [Application Backups](#2-application-backups)
   - [Disaster Recovery](#3-disaster-recovery)
9. [💰 Cost Optimization](#-cost-optimization)
   - [Resource Monitoring](#1-resource-monitoring)
   - [Cost Breakdown](#2-cost-breakdown-monthly)
   - [Optimization Tips](#3-optimization-tips)
10. [🔧 Troubleshooting](#-troubleshooting)
    - [Common Issues](#common-issues)
    - [Support Resources](#support-resources)
11. [🛠️ Maintenance](#️-maintenance)
    - [Regular Tasks](#regular-tasks)
    - [Monitoring Dashboard](#monitoring-dashboard)
12. [🏗️ v2.2 Production Infrastructure](#️-v22-production-infrastructure)
    - [Rate Limiting Configuration](#rate-limiting-configuration)
    - [Cache Configuration](#cache-configuration)
    - [Performance Monitoring](#performance-monitoring)
13. [📄 Changelog](#-changelog)

## 📌 Prerequisites

- DigitalOcean account with billing enabled
- GitHub repository connected to DigitalOcean
- Domain name (optional, can use DO subdomain)
- Environment variables prepared

## 🚀 DigitalOcean App Platform Setup

### 1. Create New App

1. Log in to DigitalOcean Control Panel
2. Navigate to "Apps" → "Create App"
3. Choose source:
   - Select "GitHub"
   - Authorize DigitalOcean
   - Choose your repository
   - Select branch (e.g., `main` for production)

### 2. Configure App Settings

#### Basic Settings

```yaml
# .digitalocean/app.yaml
name: smsp-storefront
region: sgp1  # Singapore region for Indonesia
services:
  - name: web
    github:
      repo: your-org/smsp-storefront
      branch: main
      deploy_on_push: true
    build_command: npm run build
    run_command: npm start
    environment_slug: node-js
    instance_size_slug: professional-xs
    instance_count: 2
    http_port: 3000

    # Health check
    health_check:
      http_path: /api/health
      initial_delay_seconds: 30
      period_seconds: 10
      timeout_seconds: 3
      success_threshold: 1
      failure_threshold: 3
```

#### Environment Variables

Set these in the App Platform dashboard:

```bash
# Application
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://smsperkasa.co.id

# Database
DATABASE_URL=postgresql://user:pass@host:port/db?sslmode=require

# Authentication
NEXTAUTH_URL=https://smsperkasa.co.id
NEXTAUTH_SECRET=your-secret-key

# Email
SENDGRID_API_KEY=your-sendgrid-key
SMTP_FROM=noreply@smsperkasa.co.id

# Storage
DO_SPACES_KEY=your-spaces-key
DO_SPACES_SECRET=your-spaces-secret
DO_SPACES_ENDPOINT=sgp1.digitaloceanspaces.com
DO_SPACES_BUCKET=smsp-assets

# Analytics
GA_MEASUREMENT_ID=G-XXXXXXXXXX
SENTRY_DSN=https://xxx@sentry.io/xxx

# Feature Flags (Domain-based v2.2)
FEATURE_OVERRIDES='{"paymentGateway":true,"bulkOrdering":false}'
```

### 3. Database Configuration

#### Managed Database

1. Create managed PostgreSQL database:

   ```bash
   doctl databases create smsp-db \
     --engine pg \
     --region sgp1 \
     --size db-s-1vcpu-1gb \
     --num-nodes 1
   ```

2. Configure connection pooling:

   ```yaml
   databases:
     - name: smsp-db
       engine: PG
       version: "14"
       size: db-s-2vcpu-4gb
       num_nodes: 1
       # Enable connection pooling
       connection_pool:
         mode: transaction
         size: 20
   ```

3. Set up database migrations (v2.2):

   ```bash
   # In your build command
   npm run build && npm run migration:up

   # Migration commands available:
   npm run migration:create -- [name]  # Create new migration
   npm run migration:up               # Run pending migrations
   npm run migration:down             # Rollback last migration
   npm run migration:status           # Check migration status
   ```

### 4. Static Assets with Spaces CDN

#### Configure Spaces

1. Create a Space for static assets:

   ```bash
   doctl spaces create smsp-assets --region sgp1
   ```

2. Configure CORS:

   ```json
   {
     "CORSRules": [{
       "AllowedHeaders": ["*"],
       "AllowedMethods": ["GET", "HEAD"],
       "AllowedOrigins": ["https://smsperkasa.co.id"],
       "MaxAgeSeconds": 3600
     }]
   }
   ```

3. Set up CDN:

   ```bash
   doctl spaces cdn create smsp-assets \
     --domain cdn.smsperkasa.co.id
   ```

#### Next.js Configuration

```typescript
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    domains: ['smsp-assets.sgp1.digitaloceanspaces.com'],
    loader: 'custom',
    loaderFile: './lib/image-loader.js',
  },

  assetPrefix: process.env.NODE_ENV === 'production'
    ? 'https://cdn.smsperkasa.co.id'
    : '',
};

// src/lib/image-loader.ts
interface ImageLoaderProps {
  src: string;
  width: number;
  quality?: number;
}

export default function imageLoader({ src, width, quality }: ImageLoaderProps): string {
  const params = [`w=${width}`];
  if (quality) params.push(`q=${quality}`);

  return `https://smsp-assets.sgp1.digitaloceanspaces.com/${src}?${params.join('&')}`;
}
```

## 📦 Deployment Process

### 1. Initial Deployment

```bash
# Via DigitalOcean CLI
doctl apps create --spec .digitalocean/app.yaml

# Or via GitHub integration
# Push to main branch triggers deployment
git push origin main
```

### 2. Deployment Workflow

```yaml
# .github/workflows/deploy.yml
name: Deploy to DigitalOcean

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Install doctl
        uses: digitalocean/action-doctl@v2
        with:
          token: ${{ secrets.DIGITALOCEAN_ACCESS_TOKEN }}

      - name: Deploy app
        run: |
          doctl apps update ${{ secrets.APP_ID }} \
            --spec .digitalocean/app.yaml
```

### 3. Staging Environment

Create separate staging app:

```yaml
# .digitalocean/app-staging.yaml
name: smsp-storefront-staging
services:
  - name: web
    github:
      branch: staging
    instance_size_slug: basic-xs
    instance_count: 1
    envs:
      - key: NODE_ENV
        value: "staging"
      - key: FEATURE_OVERRIDES
        value: '{"experimental":true}'
```

## 📊 Monitoring and Logging

### 1. App Platform Monitoring

Built-in metrics available in dashboard:

- CPU usage
- Memory usage
- Response time
- Error rate
- Request volume

### 2. Custom Monitoring

```javascript
// src/lib/monitoring.ts
import * as Sentry from '@sentry/nextjs';

export function initMonitoring() {
  if (process.env.NODE_ENV === 'production') {
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      environment: process.env.NODE_ENV,
      tracesSampleRate: 0.1,

      beforeSend(event) {
        // Filter sensitive data
        if (event.request?.cookies) {
          delete event.request.cookies;
        }
        return event;
      },
    });
  }
}

// Health check endpoint (v2.2)
// src/app/api/health/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { DatabaseHealthCheck } from '@/health/checks/database-check';
import { RedisHealthCheck } from '@/health/checks/redis-check';

export async function GET(request: NextRequest) {
  const dbCheck = new DatabaseHealthCheck();
  const redisCheck = new RedisHealthCheck();

  const [dbResult, redisResult] = await Promise.all([
    dbCheck.execute(),
    redisCheck.execute()
  ]);

  const isHealthy = dbResult.status === 'healthy' && redisResult.status === 'healthy';

  return NextResponse.json({
    status: isHealthy ? 'healthy' : 'unhealthy',
    timestamp: new Date().toISOString(),
    version: process.env.APP_VERSION || 'unknown',
    services: {
      database: dbResult.status,
      redis: redisResult.status
    }
  }, {
    status: isHealthy ? 200 : 503
  });
}
```

### 3. Logging Configuration

```javascript
// lib/logger.js
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console({
      format: winston.format.simple(),
    }),
  ],
});

// Structured logging
export function logEvent(event, metadata = {}) {
  logger.info({
    event,
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    ...metadata,
  });
}
```

## ⚡ Performance Optimization

### 1. Caching Strategy

```javascript
// Configure caching headers
export async function getServerSideProps() {
  const res = context.res;

  // Cache for 1 hour, revalidate in background
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=3600, stale-while-revalidate=86400'
  );

  return { props: {} };
}
```

### 2. Image Optimization

```javascript
// Use Next.js Image with DO Spaces
import Image from 'next/image';

function ProductImage({ src, alt }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={600}
      quality={85}
      placeholder="blur"
      blurDataURL={generateBlurDataURL(src)}
    />
  );
}
```

### 3. Database Optimization

```sql
-- Create indexes for common queries
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_orders_user ON orders(user_id, created_at DESC);

-- Enable query performance insights
ALTER DATABASE smsp_production SET log_min_duration_statement = 100;
```

## 🔒 Security Configuration

### 1. Security Headers

```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Content-Security-Policy',
            value: CSP_POLICY.replace(/\s{2,}/g, ' ').trim()
          }
        ]
      }
    ];
  }
};

const CSP_POLICY = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' *.google-analytics.com;
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https: *.digitaloceanspaces.com;
  font-src 'self';
  connect-src 'self' *.google-analytics.com *.sentry.io;
`;
```

### 2. Environment Security

```bash
# Use DO's secret management
doctl apps update $APP_ID \
  --env-file .env.production.encrypted
```

### 3. DDoS Protection

Configure App Platform firewall:

```yaml
# .digitalocean/firewall.yaml
rules:
  - type: rate_limit
    value: 100
    period: minute
    action: throttle

  - type: geo_block
    countries: []  # Add countries to block if needed

  - type: ip_whitelist
    ips:
      - "office.ip.address/32"  # Office IP
```

## 📈 Scaling Configuration

### 1. Auto-scaling

```yaml
# .digitalocean/app.yaml
services:
  - name: web
    instance_size_slug: professional-xs
    instance_count: 2

    # Auto-scaling configuration
    autoscaling:
      min_instance_count: 2
      max_instance_count: 10
      metrics:
        cpu:
          percent: 70
        memory:
          percent: 80
```

### 2. Load Testing

```bash
# Test scaling behavior
artillery quick \
  --count 1000 \
  --num 50 \
  https://smsperkasa.co.id
```

### 3. Scaling Checklist

- [ ] Database connection pooling configured
- [ ] Redis cache implemented
- [ ] Static assets on CDN
- [ ] Image optimization enabled
- [ ] API rate limiting in place
- [ ] Monitoring alerts configured

## 💾 Backup and Recovery

### 1. Database Backups

```bash
# Enable automated backups
doctl databases update $DB_ID \
  --backup-hour 2 \
  --backup-minute 0

# Manual backup
doctl databases backups create $DB_ID
```

### 2. Application Backups

```yaml
# Backup strategy
backups:
  - type: database
    schedule: "0 2 * * *"  # 2 AM daily
    retention: 30  # days

  - type: spaces
    schedule: "0 3 * * 0"  # Weekly
    retention: 90  # days
```

### 3. Disaster Recovery

```bash
# Recovery runbook
1. Restore database from backup
   doctl databases restore $DB_ID --backup-id $BACKUP_ID

2. Redeploy application
   doctl apps create --spec .digitalocean/app.yaml

3. Update DNS records
   doctl domains records update smsperkasa.co.id \
     --record-id $RECORD_ID \
     --data $NEW_APP_IP

4. Verify functionality
   npm run test:smoke
```

## 💰 Cost Optimization

### 1. Resource Monitoring

```javascript
// Track resource usage
async function checkResourceUsage() {
  const metrics = await doctl.apps.getMetrics(APP_ID);

  if (metrics.cpu.average < 30 && metrics.memory.average < 40) {
    console.log('Consider downsizing instances');
  }
}
```

### 2. Cost Breakdown (Monthly)

| Service | Specification | Cost (USD) |
|---------|--------------|------------|
| App Platform | 2x Professional-XS | $40 |
| Database | Managed PostgreSQL | $60 |
| Spaces | 250GB + CDN | $25 |
| Bandwidth | 1TB transfer | $10 |
| **Total** | | **$135** |

### 3. Optimization Tips

- Use reserved instances for predictable workloads
- Implement aggressive caching
- Optimize images before upload
- Use CDN for all static assets
- Monitor and remove unused resources

## 🔧 Troubleshooting

### Common Issues

1. **Build Failures**

   ```bash
   # Check build logs
   doctl apps logs $APP_ID --type=build

   # Common fixes:
   - Verify NODE_VERSION in package.json
   - Check for missing dependencies
   - Ensure build command is correct
   ```

2. **Database Connection Issues**

   ```bash
   # Test connection
   doctl databases connection $DB_ID

   # Common fixes:
   - Verify DATABASE_URL format
   - Check SSL mode settings
   - Ensure app is in same region
   ```

3. **Performance Issues**

   ```bash
   # Check metrics
   doctl apps metrics $APP_ID

   # Common fixes:
   - Scale up instances
   - Implement caching
   - Optimize database queries
   ```

### Support Resources

- [DigitalOcean App Platform Docs](https://docs.digitalocean.com/products/app-platform/)
- [Community Q&A](https://www.digitalocean.com/community/questions)
- Support ticket (for paid accounts)

## 🛠️ Maintenance

### Regular Tasks

```bash
# Weekly
- Review error logs
- Check resource usage
- Update dependencies

# Monthly
- Security patches
- Performance review
- Cost optimization

# Quarterly
- Disaster recovery test
- Scale testing
- Architecture review
```

### Monitoring Dashboard

Create custom dashboard for key metrics:

- Response time (p50, p95, p99)
- Error rate by endpoint
- Database query performance
- Cache hit ratio
- Cost per transaction

## 🏗️ v2.2 Production Infrastructure

### Rate Limiting Configuration

```typescript
// src/infrastructure/rate-limiting/middleware/api-rate-limiter.ts
import { RateLimitManager } from '../rate-limit-manager';
import { TokenBucket } from '../strategies/token-bucket';

export const apiRateLimiter = new RateLimitManager({
  strategy: new TokenBucket({
    capacity: 100,
    refillRate: 10 // 10 requests per second
  }),
  keyGenerator: (req) => req.ip || 'anonymous'
});
```

### Cache Configuration

```typescript
// src/infrastructure/cache/cache-manager.ts
import { RedisCache } from './providers/redis/redis-cache';
import { CacheManager } from './cache-manager';

export const cacheManager = new CacheManager({
  provider: new RedisCache({
    url: process.env.REDIS_URL,
    ttl: 3600 // 1 hour default
  }),
  namespace: 'smsp'
});
```

### Performance Monitoring

```bash
# Run performance benchmarks
npm run benchmark

# Compare with baseline
npm run benchmark:compare

# Monitor specific endpoints
npm run benchmark -- api/product-search
```

This deployment guide ensures a robust, scalable, and cost-effective deployment of the SMS Perkasa platform v2.2 on DigitalOcean with production-ready infrastructure.

## 📄 Changelog

### Version 2.2 - January 2025

- Added production infrastructure features (health checks, rate limiting, caching)
- Updated to TypeScript configuration examples
- Added database migration commands and setup
- Enhanced security configuration with CSP and headers
- Added performance benchmarking section
- Updated cost breakdown for 2025 pricing

### Version 2.1 - December 2024

- Added auto-scaling configuration
- Improved monitoring setup with Sentry integration
- Added disaster recovery procedures
- Enhanced backup strategies

### Version 2.0 - November 2024

- Major update for Next.js 15 App Router
- Added Spaces CDN configuration
- Updated deployment workflow for GitHub Actions
- Added staging environment setup

### Version 1.0 - October 2024

- Initial deployment guide for DigitalOcean App Platform
- Basic setup and configuration
- Database and environment variable setup
