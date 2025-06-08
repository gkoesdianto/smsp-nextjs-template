# 🚀 SMS Perkasa Storefront - DigitalOcean Deployment Guide

This guide covers deploying the SMS Perkasa stateless storefront to DigitalOcean App Platform. The storefront requires no database, only Redis for caching and session management.

## 📋 Prerequisites

### Required
- DigitalOcean account with billing enabled
- GitHub repository with the storefront code
- Domain name (optional but recommended)
- Backend API endpoints (staging or production)

### Environment Preparation
- All environment variables documented
- SSL certificates (auto-managed by DO)
- API keys for external services (SendGrid, Sentry, etc.)

## 🏗️ Architecture Overview

### Deployment Components
```
┌─────────────────────────────────────────┐
│         DigitalOcean App Platform       │
├─────────────────────────────────────────┤
│  Next.js App    │  Managed Redis        │
│  (Stateless)    │  (Sessions/Cache)     │
├─────────────────────────────────────────┤
│       Spaces CDN (Static Assets)        │
└─────────────────────────────────────────┘
          │                    │
          ▼                    ▼
   Backend APIs         Meilisearch
   (External)           (External)
```

## 🚀 Step 1: Create DigitalOcean App

### 1.1 App Platform Setup
1. Navigate to DigitalOcean Control Panel
2. Click "Create" → "Apps"
3. Choose "GitHub" as source
4. Authorize DigitalOcean to access your repository
5. Select the `smsp-storefront` repository
6. Choose branch: `main` for production, `staging` for staging

### 1.2 App Configuration
```yaml
# .digitalocean/app.yaml
spec:
  name: smsp-storefront
  region: sgp1  # Singapore for Indonesia proximity
  services:
  - name: web
    environment_slug: node-js
    source:
      type: git
      repo: your-org/smsp-storefront
      branch: main
      deploy_on_push: true
    build_command: npm run build
    run_command: npm start
    http_port: 3000
    instance_size: basic-s  # $12/month, upgrade as needed
    instance_count: 1       # Scale horizontally as needed
    health_check:
      http_path: /api/health
      initial_delay_seconds: 30
      period_seconds: 10
    envs:
    - key: NODE_ENV
      value: production
    - key: NEXT_PUBLIC_APP_URL
      value: https://smsperkasa.com
    # Add other environment variables
```

## 🔧 Step 2: Configure Environment Variables

### 2.1 Required Variables
In DigitalOcean App Platform settings, add:

```bash
# Application Settings
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://smsperkasa.com
NEXT_PUBLIC_APP_NAME=SMS Perkasa
APP_SECRET=${APP_SECRET}  # Generate secure 32+ char secret

# API Configuration
NEXT_PUBLIC_API_URL=https://api.smsperkasa.com/graphql
NEXT_PUBLIC_REST_API_URL=https://api.smsperkasa.com/api

# Redis (will be auto-configured by DO)
REDIS_URL=${redis.DATABASE_URL}

# Email Service
SENDGRID_API_KEY=${SENDGRID_API_KEY}
EMAIL_FROM=noreply@smsperkasa.com
EMAIL_REPLY_TO=support@smsperkasa.com

# Monitoring (Optional but Recommended)
SENTRY_DSN=${SENTRY_DSN}
GOOGLE_ANALYTICS_ID=${GA_ID}

# CDN Configuration
NEXT_PUBLIC_CDN_URL=https://cdn.smsperkasa.com
```

### 2.2 Feature Flags (Production)
```bash
# Phase 1 - MVP Features
NEXT_PUBLIC_FF_COMMERCE_PRODUCT_CATALOG=true
NEXT_PUBLIC_FF_COMMERCE_BASIC_SEARCH=true
NEXT_PUBLIC_FF_CONTENT_ABOUT_US=true
NEXT_PUBLIC_FF_CONTENT_CONTACT_US=true

# Phase 2+ Features (disabled initially)
NEXT_PUBLIC_FF_COMMERCE_SHOPPING_CART=false
NEXT_PUBLIC_FF_COMMERCE_CHECKOUT=false
NEXT_PUBLIC_FF_COMMERCE_ADVANCED_SEARCH=false
```

## 💾 Step 3: Add Managed Redis

### 3.1 Create Redis Database
1. In App Platform settings, click "Create Component"
2. Choose "Database"
3. Select "Redis"
4. Configuration:
   - Name: `redis`
   - Size: Basic ($15/month for 1GB RAM)
   - Region: Same as app (sgp1)

### 3.2 Redis Connection
The Redis connection URL will be automatically injected as:
```bash
${redis.DATABASE_URL}
```

### 3.3 Redis Configuration
```typescript
// Automatic in production via DigitalOcean
// No additional configuration needed
```

## 📦 Step 4: Configure Static Assets (Spaces)

### 4.1 Create Spaces Bucket
1. Navigate to Spaces in DO Control Panel
2. Create new Space:
   - Name: `smsp-static`
   - Region: `sgp1`
   - Enable CDN
   - Configure CORS for your domain

### 4.2 Configure Next.js for CDN
```typescript
// next.config.ts
module.exports = {
  images: {
    domains: ['cdn.smsperkasa.com'],
    loader: 'custom',
    loaderFile: './src/lib/image-loader.ts',
  },
  assetPrefix: process.env.NEXT_PUBLIC_CDN_URL,
};
```

### 4.3 Upload Static Assets
```bash
# Install DO CLI
brew install doctl

# Configure authentication
doctl auth init

# Upload static assets
doctl spaces upload public/* spaces://smsp-static/
```

## 🔒 Step 5: Security Configuration

### 5.1 Environment Security
- Use DO's encrypted environment variables for secrets
- Never commit secrets to repository
- Rotate secrets regularly

### 5.2 Security Headers
```typescript
// next.config.ts security headers
const securityHeaders = [
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block'
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin'
  },
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\n/g, '')
  }
];
```

### 5.3 Rate Limiting
Configure in app code (no database needed):
```typescript
// Using Redis for rate limiting
import { RateLimiterRedis } from 'rate-limiter-flexible';

const rateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: 'middleware',
  points: 100, // requests
  duration: 900, // per 15 minutes
});
```

## 🌐 Step 6: Domain Configuration

### 6.1 Add Custom Domain
1. In App Platform settings → Domains
2. Add domain: `smsperkasa.com`
3. Add www redirect: `www.smsperkasa.com`
4. Update DNS records:
   ```
   Type  Name  Value
   A     @     <DO_PROVIDED_IP>
   CNAME www   <DO_PROVIDED_CNAME>
   ```

### 6.2 SSL Configuration
- SSL certificates are automatically provisioned by Let's Encrypt
- Force HTTPS redirect is enabled by default
- HSTS headers configured in Next.js

## 📊 Step 7: Monitoring Setup

### 7.1 DigitalOcean Monitoring
Built-in monitoring includes:
- CPU and memory usage
- Response time metrics
- Error rate tracking
- Custom alerts configuration

### 7.2 Application Monitoring
```bash
# Configure Sentry
SENTRY_DSN=your-sentry-dsn
SENTRY_ENVIRONMENT=production

# Configure custom metrics
DO_METRICS_ENDPOINT=your-metrics-endpoint
```

### 7.3 Health Checks
```typescript
// app/api/health/route.ts
export async function GET() {
  const checks = {
    app: 'healthy',
    redis: await checkRedis(),
    apiConnection: await checkAPI(),
  };
  
  const healthy = Object.values(checks).every(s => s === 'healthy');
  
  return NextResponse.json(
    { status: healthy ? 'healthy' : 'unhealthy', checks },
    { status: healthy ? 200 : 503 }
  );
}
```

## 🔄 Step 8: Deployment Process

### 8.1 Automatic Deployments
Configure GitHub integration:
- Main branch → Production
- Staging branch → Staging environment
- PR previews for feature branches

### 8.2 Manual Deployment
```bash
# Using DO CLI
doctl apps create-deployment <app-id>

# Or trigger via GitHub
git push origin main
```

### 8.3 Rollback Process
1. Navigate to App Platform → Activity
2. Find previous successful deployment
3. Click "Rollback to this deployment"
4. Confirm rollback

## 📈 Step 9: Scaling Configuration

### 9.1 Horizontal Scaling
```yaml
# Increase instance count
instance_count: 3  # Run 3 instances

# Configure load balancing
services:
- name: web
  instance_count: 3
  health_check:
    http_path: /api/health
```

### 9.2 Vertical Scaling
Available instance sizes:
- `basic-xxs`: $4/month (512 MB RAM, 1 vCPU)
- `basic-xs`: $6/month (512 MB RAM, 1 vCPU)
- `basic-s`: $12/month (1 GB RAM, 1 vCPU) ← Recommended start
- `basic-m`: $24/month (2 GB RAM, 2 vCPUs)
- `basic-l`: $48/month (4 GB RAM, 2 vCPUs)
- `basic-xl`: $96/month (8 GB RAM, 4 vCPUs)

### 9.3 Auto-scaling (Future)
```yaml
# Configure auto-scaling rules
autoscaling:
  min_instance_count: 2
  max_instance_count: 10
  metrics:
    cpu:
      percent: 80
```

## 🧪 Step 10: Post-Deployment Testing

### 10.1 Smoke Tests
```bash
# Health check
curl https://smsperkasa.com/api/health

# Homepage load
curl -I https://smsperkasa.com

# API connectivity
curl https://smsperkasa.com/api/products
```

### 10.2 Performance Testing
```bash
# Using Apache Bench
ab -n 1000 -c 10 https://smsperkasa.com/

# Using k6 for load testing
k6 run load-test.js
```

### 10.3 Monitoring Checklist
- [ ] Health endpoint returning 200
- [ ] Redis connection established
- [ ] API connections working
- [ ] Static assets loading from CDN
- [ ] SSL certificate valid
- [ ] Monitoring alerts configured

## 🚨 Troubleshooting

### Common Issues

#### Build Failures
```bash
# Check build logs
doctl apps logs <app-id> --type=build

# Common fixes:
- Verify Node.js version
- Check package-lock.json is committed
- Ensure all env vars are set
```

#### Redis Connection Issues
```bash
# Verify Redis is provisioned
doctl databases list

# Check connection string
doctl databases connection <db-id>

# Test connection
redis-cli -u $REDIS_URL ping
```

#### Performance Issues
- Enable build caching
- Optimize bundle size
- Configure CDN caching headers
- Scale horizontally before vertically

## 💰 Cost Optimization

### Estimated Monthly Costs
- App (basic-s): $12/month
- Redis (basic): $15/month
- Spaces + CDN: ~$5/month
- **Total**: ~$32/month starting

### Cost Saving Tips
1. Use Spaces CDN for all static assets
2. Implement aggressive caching
3. Start with basic tier, scale as needed
4. Monitor usage to right-size resources

## 📚 Additional Resources

- [DigitalOcean App Platform Docs](https://docs.digitalocean.com/products/app-platform/)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Redis Best Practices](https://redis.io/docs/manual/patterns/)
- [DO Community Tutorials](https://www.digitalocean.com/community/tutorials)

## 🎯 Next Steps

1. **Monitor Performance**: Set up alerts for response times
2. **Optimize Caching**: Fine-tune Redis TTLs
3. **Enable Features**: Gradually enable feature flags
4. **Scale Resources**: Based on actual usage patterns
5. **Backup Strategy**: Although stateless, backup Redis sessions

## 🆘 Support Channels

- DigitalOcean Support (for infrastructure)
- GitHub Issues (for application bugs)
- Internal Slack #deployment channel
- Runbook documentation in `/docs/operations/`