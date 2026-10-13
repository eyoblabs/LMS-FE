# Adding Cloudflare CDN to R2 — Complete Setup Guide

## Why Add CDN?

Your current setup streams videos directly from R2 endpoint:
- ✅ Works fine locally
- ⚠️ No caching (every request hits origin)
- ⚠️ Slower for users far from R2 region
- ⚠️ Higher bandwidth costs in production

**With Cloudflare CDN:**
- ✅ Automatic caching at 200+ global edge locations
- ✅ Faster delivery (users get from nearest edge)
- ✅ Lower bandwidth charges (cached requests don't hit origin)
- ✅ DDoS protection, SSL/TLS termination

---

## Step 1: Set Up Custom Domain in Cloudflare R2

### 1.1 Create a Custom Domain (Cloudflare Dashboard)

1. Go to **Cloudflare → R2 Dashboard**
2. Select your **`gubaye-media`** bucket
3. Click **Settings** → **Custom Domains**
4. Click **Connect Domain**
5. Enter: `media.gubaye.com` (or whatever subdomain you want)
6. Cloudflare generates CNAME record

### 1.2 Add CNAME to Your DNS

If your domain is managed elsewhere (e.g., Google Domains, Namecheap):

1. Go to your domain DNS settings
2. Add new CNAME record:
   ```
   Name: media
   Type: CNAME
   Value: ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com
   TTL: 3600 (1 hour, can be auto)
   ```
3. Wait 5-15 minutes for DNS to propagate

### 1.3 Verify Custom Domain

```bash
# Test that your custom domain resolves and serves R2
curl -I https://media.gubaye.com/private/courses/test.mp4
# Should return 200 or 403 (if file doesn't exist, R2 returns 403)
```

---

## Step 2: Set Up Cloudflare as Reverse Proxy (Without Workers)

### Option A: **Simple — Use Cloudflare's Built-in Caching** (Recommended for most)

#### 2A.1 Add Domain to Cloudflare

1. Go to **Cloudflare Dashboard → + Add Site**
2. Enter: `gubaye.com` (or your main domain)
3. Select **Free Plan** or **Pro** ($20/month)
4. Cloudflare shows you nameservers to update

#### 2A.2 Update Your DNS Nameservers

Go to your domain registrar (Google Domains, etc.):
- Change nameservers to Cloudflare's:
  ```
  ns1.cloudflare.com
  ns2.cloudflare.com
  ```

#### 2A.3 Create CNAME for Media Subdomain

In **Cloudflare Dashboard → DNS**:

```
Name: media
Type: CNAME
Content: ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com
Proxy status: Proxied (orange cloud) ← KEY: enables CDN caching
TTL: Auto
```

#### 2A.4 Configure Caching Rules

In **Cloudflare Dashboard → Rules → Cache Rules**:

Create a new rule:

```
Condition: Hostname contains "media.gubaye.com"
           AND Path contains "/private" (optional, for private videos)

Cache behavior:
  - Cache status: Cache
  - Cache key: Include query string
  - Mirage: ON (optimizes images)
  - Browser cache TTL: 1 year (for immutable content)
  - Origin cache control: Respect origin headers
```

Or simpler, use **Caching → Cache Rules → Cache Everything**:

```
If: (http.host = "media.gubaye.com")
Then: Cache everything
      Set cache level to Cache Everything
      Set Browser Cache TTL to 1 year
      Set Origin Cache Control: respect
```

---

## Step 3: Update Django Configuration

### 3.1 Update `.env`

Add custom domain variables:

```env
# Cloudflare R2 (unchanged)
AWS_ACCESS_KEY_ID=804f50592175f8bdde951abadf0b0936
AWS_SECRET_ACCESS_KEY=2bb0531ad2ce0e1c9a9e73065f112b158ba95e36e625b40768f838bc28630416
AWS_STORAGE_BUCKET_NAME=gubaye-media
AWS_S3_REGION_NAME=auto
AWS_S3_ENDPOINT_URL=https://ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com
AWS_DEFAULT_ACL=private

# NEW: Cloudflare CDN Custom Domain (for PrivateMediaStorage)
AWS_S3_CUSTOM_DOMAIN=media.gubaye.com
AWS_S3_URL_PROTOCOL=https

# Public bucket (unchanged or use CDN if desired)
AWS_PUBLIC_BUCKET_NAME=gubaye-public
AWS_PUBLIC_CUSTOM_DOMAIN=pub-d4e7f9c5d37e4ca7bdbea572078bb18c.r2.dev
```

### 3.2 Update Django Settings

**File:** `config/settings/base.py`

The code already supports this! Just ensure it's picking up the env vars:

```python
# ── AWS S3 / Cloudflare R2 Storage ────────────────────────
if config("AWS_ACCESS_KEY_ID", default=None):
    AWS_ACCESS_KEY_ID = config("AWS_ACCESS_KEY_ID")
    AWS_SECRET_ACCESS_KEY = config("AWS_SECRET_ACCESS_KEY")
    AWS_STORAGE_BUCKET_NAME = config("AWS_STORAGE_BUCKET_NAME")
    AWS_S3_REGION_NAME = config("AWS_S3_REGION_NAME", default="us-east-1")
    AWS_S3_ENDPOINT_URL = config("AWS_S3_ENDPOINT_URL", default=None)
    
    # NEW: Custom domain for CDN (replaces raw R2 endpoint in generated URLs)
    AWS_S3_CUSTOM_DOMAIN = config("AWS_S3_CUSTOM_DOMAIN", default=None)
    AWS_S3_URL_PROTOCOL = config("AWS_S3_URL_PROTOCOL", default="https")
    
    AWS_DEFAULT_ACL = config("AWS_DEFAULT_ACL", default="public-read")
    AWS_S3_OBJECT_PARAMETERS = {"CacheControl": "max-age=86400"}
    
    STORAGES = {
        "default": {
            "BACKEND": "core.storage.PrivateMediaStorage",
        },
        "staticfiles": {
            "BACKEND": "django.contrib.staticfiles.storage.StaticFilesStorage",
        },
    }
```

### 3.3 Verify Settings Are Loaded

Test in Django shell:

```bash
python manage.py shell
```

```python
from django.conf import settings
print(settings.AWS_S3_CUSTOM_DOMAIN)  # Should print: media.gubaye.com
print(settings.AWS_S3_URL_PROTOCOL)   # Should print: https
```

---

## Step 4: How Django Uses Custom Domain

### How `default_storage.url()` Works

**Before CDN:**
```python
# With AWS_S3_ENDPOINT_URL
default_storage.url("private/courses/abc/lecture.mp4")
# → https://ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com/private/courses/abc/lecture.mp4?X-Amz-Signature=...
```

**After CDN:**
```python
# With AWS_S3_CUSTOM_DOMAIN set
default_storage.url("private/courses/abc/lecture.mp4")
# → https://media.gubaye.com/private/courses/abc/lecture.mp4?X-Amz-Signature=...
# ↑ Presigned signature still works, but requests go through Cloudflare edge!
```

Cloudflare intercepts the request:
1. Client requests: `https://media.gubaye.com/private/courses/abc/lecture.mp4?X-Amz-Signature=...`
2. Cloudflare checks cache
3. **Cache hit?** Return from edge (fast, cheap)
4. **Cache miss?** Forward to origin (`ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com`) with all headers/signature intact
5. R2 validates signature, returns video
6. Cloudflare caches for 1 year (immutable content)

---

## Step 5: Test the Setup

### 5.1 Upload a Test Video

```bash
cd lms-frontend
npm run dev  # or test with backend

# Then upload a lesson video in the admin panel
```

### 5.2 Check Generated URL

In the API response, lesson should have:

```json
{
  "videoUrl": "https://media.gubaye.com/private/courses/abc/lessons/def/lecture.mp4?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=...",
  "hlsMasterUrl": "/api/v1/courses/abc/lessons/def/hls/master.m3u8"
}
```

✅ If you see `media.gubaye.com` instead of `ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com`, CDN is working!

### 5.3 Check Cache Headers

```bash
curl -I https://media.gubaye.com/private/courses/abc/lecture.mp4?X-Amz-Signature=...

# Look for:
# Cache-Control: max-age=86400
# CF-Cache-Status: HIT (or MISS on first request)
# X-Cache: Hit from cloudflare
```

---

## Step 6: HLS Streaming via CDN

HLS segments `.ts` files will also go through CDN automatically:

```python
# In LessonSerializer.get_hls_master_url()
def get_hls_master_url(self, obj):
    if not obj.hls_master_url:
        return None
    # This proxies through backend, which reads from R2
    return f"/api/v1/courses/{obj.course_id}/lessons/{obj.id}/hls/master.m3u8"
```

**How it flows:**

```
Browser → https://media.gubaye.com/private/courses/abc/hls/master.m3u8
         ↓ (via Cloudflare CDN)
Cloudflare Edge → Origin R2 (https://ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com/private/courses/abc/hls/master.m3u8)
         ↓
Response cached for 1 year at edge
```

---

## Option B: Advanced — Use Cloudflare Workers (Optional)

If you want **custom caching rules** per video type:

### B.1 Create a Cloudflare Worker

```javascript
// worker.js - Deployed to Cloudflare Workers
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // Rewrite custom domain to R2 endpoint
    url.host = "ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com";
    
    // Custom cache rules
    if (url.pathname.includes("/hls/")) {
      // HLS segments: cache for 7 days
      return new Response(await fetch(url), {
        headers: {
          "Cache-Control": "public, max-age=604800",
        },
      });
    }
    
    if (url.pathname.includes("/private/")) {
      // Private videos: respect presigned signature, cache for 1 hour
      return new Response(await fetch(url), {
        headers: {
          "Cache-Control": "private, max-age=3600",
        },
      });
    }
    
    return fetch(url);
  },
};
```

### B.2 Deploy Worker

```bash
npm install -g @cloudflare/wrangler
wrangler deploy worker.js
```

**Pros:**
- Granular cache control per content type
- Can add custom headers, logging, etc.

**Cons:**
- Adds ~$5-10/month to Cloudflare bill
- More complex to debug
- **Not needed** if simple cache rules work

---

## Quick Comparison

| Setup | Cost | Speed | Complexity | Caching Control |
|-------|------|-------|-----------|-----------------|
| **R2 Only** (current) | $15/mo | ~2-5s (depends on user location) | Low | No edge cache |
| **R2 + Cloudflare CDN (Option A)** | $15/mo + Free/Pro | ~200-500ms | Low | Good (cache rules) |
| **R2 + Workers** (Option B) | $15/mo + $5-10/mo | ~200ms + latency | Medium | Excellent |

---

## Production Checklist

- [ ] Custom domain created in Cloudflare R2 settings
- [ ] CNAME added to DNS (or nameservers updated)
- [ ] `AWS_S3_CUSTOM_DOMAIN` set in `.env`
- [ ] Django settings updated to read custom domain from env
- [ ] Test video uploaded and URL checked (should show CDN domain)
- [ ] Cache headers verified with `curl -I`
- [ ] Cloudflare cache rules configured
- [ ] Presigned URLs still work (signature validation happens at R2 origin)

---

## Troubleshooting

### Issue: Custom domain returns 403

**Cause:** Cloudflare CDN can't reach R2 origin

**Fix:**
1. Verify CNAME points to R2 endpoint
2. Check Cloudflare DNS is set to "Proxied" (orange cloud)
3. Test direct R2 endpoint still works: `curl https://ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com/...`

### Issue: Presigned URLs rejected

**Cause:** Signature is being stripped or modified in transit

**Fix:**
1. Ensure presigned URL includes full query string: `?X-Amz-Algorithm=...&X-Amz-Signature=...`
2. Check Cloudflare "Cache Key" includes query strings (it should by default)
3. Verify R2 bucket permissions haven't changed

### Issue: Cache not working (always MISS)

**Cause:** Cache rules not applied or content type not cacheable

**Fix:**
1. Verify cache rule is active in **Cloudflare → Rules → Cache Rules**
2. Check response headers: `CF-Cache-Status: MISS` → Check `Cache-Control` header
3. If `Cache-Control: private`, Cloudflare won't cache at edge (intended for presigned URLs)

---

## Next Steps

1. **Immediately:** Set up custom domain + Cloudflare CDN (low effort, high benefit)
2. **Soon:** Monitor cache hit ratio in Cloudflare Analytics
3. **Later:** Consider Cloudflare Workers for advanced caching per video type
4. **Future:** Monitor bandwidth savings in Cloudflare billing

---

## Cost Savings Example

### Scenario: 10,000 students watch same 100MB course video

**Without CDN (current):**
- R2 bandwidth: 10,000 × 100MB = ~1TB
- Cost: 1TB × $0 (R2 has unlimited egress) = $0
- But: Users get same experience regardless of geography

**With Cloudflare CDN:**
- 1st user (miss): R2 bandwidth = 100MB → cached
- Next 9,999 users (hit): Cloudflare edge bandwidth = 9,900 × 100MB
- Cloudflare egress: Free (unlimited, even on free plan)
- Cost: $0, but much faster for 99.9% of users
- Plus: DDoS protection, SSL termination, automatic minification

**Result:** Faster delivery + Zero additional cost (if on Free/Pro plan)

