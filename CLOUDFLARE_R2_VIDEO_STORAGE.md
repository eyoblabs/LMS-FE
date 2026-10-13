# Cloudflare R2 Video Storage & Download Flow — LMS Backend

## 📋 Overview

The Gubaye LMS uses **Cloudflare R2** (S3-compatible object storage) to store large video files separately from the Django application server. This reduces server load, bandwidth costs, and provides CDN-like caching benefits.

**Current Setup:**
- **Private Bucket:** `gubaye-media` (videos, documents)
- **Public Bucket:** `gubaye-public` (thumbnails, covers)
- **Endpoint:** `https://ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com`

---

## 🔧 Architecture & Configuration

### 1. Django Settings (Storage Backend)

**File:** `config/settings/base.py`

```python
# ── AWS S3 / Cloudflare R2 Storage ────────────────────────
if config("AWS_ACCESS_KEY_ID", default=None):
    AWS_ACCESS_KEY_ID = config("AWS_ACCESS_KEY_ID")
    AWS_SECRET_ACCESS_KEY = config("AWS_SECRET_ACCESS_KEY")
    AWS_STORAGE_BUCKET_NAME = config("AWS_STORAGE_BUCKET_NAME")  # gubaye-media
    AWS_S3_REGION_NAME = config("AWS_S3_REGION_NAME", default="us-east-1")  # auto
    AWS_S3_ENDPOINT_URL = config("AWS_S3_ENDPOINT_URL")  # R2 endpoint
    AWS_DEFAULT_ACL = config("AWS_DEFAULT_ACL", default="public-read")  # private
    AWS_PUBLIC_BUCKET_NAME = config("AWS_PUBLIC_BUCKET_NAME")  # gubaye-public
    AWS_PUBLIC_CUSTOM_DOMAIN = config("AWS_PUBLIC_CUSTOM_DOMAIN")  # CDN domain
    MEDIA_STORAGE_QUOTA_BYTES = config("MEDIA_STORAGE_QUOTA_BYTES")  # 100GB quota
    
    STORAGES = {
        "default": {
            "BACKEND": "core.storage.PrivateMediaStorage",
        },
        "staticfiles": {
            "BACKEND": "django.contrib.staticfiles.storage.StaticFilesStorage",
        },
    }
```

**.env Configuration:**
```
AWS_ACCESS_KEY_ID=804f50592175f8bdde951abadf0b0936
AWS_SECRET_ACCESS_KEY=2bb0531ad2ce0e1c9a9e73065f112b158ba95e36e625b40768f838bc28630416
AWS_STORAGE_BUCKET_NAME=gubaye-media
AWS_S3_REGION_NAME=auto
AWS_S3_ENDPOINT_URL=https://ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com
AWS_DEFAULT_ACL=private
AWS_PUBLIC_BUCKET_NAME=gubaye-public
AWS_PUBLIC_CUSTOM_DOMAIN=pub-d4e7f9c5d37e4ca7bdbea572078bb18c.r2.dev
MEDIA_STORAGE_QUOTA_BYTES=107374182400
```

### 2. Custom Storage Classes

**File:** `core/storage.py`

Uses `django-storages` with S3Boto3 backend. Two custom storage classes handle different access patterns:

#### PrivateMediaStorage
- **Purpose:** Lesson videos, PDFs, audio files (sensitive user content)
- **ACL:** `private` — only accessible via presigned URLs
- **Bucket:** `gubaye-media` (private bucket)
- **Location Prefix:** `private/` (automatic folder in R2)
- **Direct URLs:** ❌ Blocked (`custom_domain = False`)
- **Use Case:** Videos that require authentication; only students enrolled in the course can access

```python
class PrivateMediaStorage(S3Boto3Storage):
    location = "private"
    bucket_name = getattr(settings, "AWS_STORAGE_BUCKET_NAME", None)
    default_acl = "private"
    file_overwrite = False
    custom_domain = False  # ← Forces presigned URLs
```

#### PublicMediaStorage
- **Purpose:** Course thumbnails, instructor avatars, promotional images
- **ACL:** `public-read` — permanently accessible without auth
- **Bucket:** `gubaye-public` (public bucket, fallback to private in dev)
- **Location Prefix:** `public/`
- **Custom Domain:** `https://pub-d4e7f9c5d37e4ca7bdbea572078bb18c.r2.dev`
- **Direct URLs:** ✅ Allowed (stable, no expiration)

```python
class PublicMediaStorage(S3Boto3Storage):
    location = "public"
    bucket_name = (
        getattr(settings, "AWS_PUBLIC_BUCKET_NAME", None)
        or getattr(settings, "AWS_STORAGE_BUCKET_NAME", None)
    )
    default_acl = "public-read"
    querystring_auth = False  # ← No signature needed
    file_overwrite = True
    custom_domain = (
        getattr(settings, "AWS_PUBLIC_CUSTOM_DOMAIN", None)
        or getattr(settings, "AWS_S3_CUSTOM_DOMAIN", None)
        or False
    )
```

---

## 📹 Video Upload & Storage Flow

### Step 1: Teacher Uploads Lesson Video

**Endpoint:** `POST /api/v1/courses/{courseId}/lessons/{lessonId}/upload/`

**Request:**
```json
{
  "file": <binary video file>
}
```

**Backend Processing** (`apps/courses/services.py::upload_lesson_content`):

1. **Validate** content type (must be `video/*`)
2. **Delete previous file** if it exists (cleanup)
3. **Save to R2:**
   ```python
   path = default_storage.save(
       f"courses/{course_id}/lessons/{lesson_id}/{uploaded_file.name}",
       uploaded_file,
   )
   # → Saved as: private/courses/abc-123/lessons/def-456/lecture.mp4
   ```
4. **Generate URL:**
   ```python
   url = default_storage.url(path)
   # → Returns presigned URL (valid for ~1 hour)
   ```
5. **Save to Lesson model:**
   ```python
   lesson.video_url = url  # Stores the presigned URL in DB
   lesson.save()
   ```
6. **Trigger transcoding job** (async):
   - Celery task downloads raw video from R2
   - Transcodes to HLS format (.m3u8 master + .ts segments)
   - Uploads transcoded files back to R2: `private/courses/.../hls/master.m3u8`
   - Updates `lesson.hls_master_url`

### Step 2: Cloudflare R2 Auto-Cleanup

Django's `django_cleanup` app (in INSTALLED_APPS) automatically deletes old files when:
- A lesson's `video_url` is replaced
- A lesson is soft-deleted (`is_deleted = True`)

---

## 🎥 Video Download/Streaming Flow

### Scenario: Student Downloads Video

#### Flow A: **HLS Streaming** (Adaptive Quality)

**Most Common Path** — optimized for streaming with fallback to raw.

1. **Frontend requests lesson data:**
   ```
   GET /api/v1/courses/{courseId}/lessons/{lessonId}/
   ```

2. **Backend returns serialized lesson:**
   ```python
   # LessonSerializer.get_hls_master_url()
   {
     "id": "lesson-123",
     "videoUrl": "https://ff9a73be69dbf62bbc0f085d6dcb5b2a.r2.cloudflarestorage.com/private/courses/.../lecture.mp4?X-Amz-Signature=...",
     "hlsMasterUrl": "/api/v1/courses/course-123/lessons/lesson-123/hls/master.m3u8",
     "duration": 1234
   }
   ```

3. **Frontend fetches HLS master playlist:**
   ```
   GET /api/v1/courses/{courseId}/lessons/{lessonId}/hls/master.m3u8
   ```

4. **Backend serves HLS master playlist:**
   - Proxies request to R2
   - Returns `.m3u8` file with segment references
   - Segments are served from R2 with CDN caching

5. **Video Player Streams:**
   - Parses `.m3u8`, determines available bitrates
   - Requests `.ts` segments progressively
   - Adapts quality based on bandwidth
   - Each segment is cached by Cloudflare CDN

#### Flow B: **Direct Download** (Full Resolution)

If HLS isn't available or student forces download:

1. **Frontend generates download link:**
   ```
   URL = videoUrl (presigned URL from step 2 above)
   ```

2. **User clicks download** → Browser fetches presigned URL directly from R2

3. **Presigned URL grants temporary access:**
   - Valid for ~1 hour (AWS default, configurable)
   - Includes cryptographic signature: `?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=...&X-Amz-Date=...&X-Amz-Expires=3600&X-Amz-Signature=...`
   - R2 verifies signature, allows access if valid
   - Bandwidth charge applies (Cloudflare billing)

---

## 🔐 Security & Access Control

### Private Videos (Authenticated Access Only)

**Question:** How does R2 prevent unauthorized download?

**Answer:** Presigned URLs + Short Expiration

1. **Student enrollment check** (done on backend before serialization):
   ```python
   # In LessonSerializer or view permission
   if not student.enrollments.filter(course=lesson.course, is_active=True).exists():
       raise PermissionDenied()
   ```

2. **Presigned URL is cryptographically signed:**
   - Only valid for ~1 hour
   - Signature includes the lesson path, timestamp, and secret key
   - R2 rejects requests without valid signature or after expiration
   - Cannot be forged without knowing `AWS_SECRET_ACCESS_KEY`

3. **No storage-level permissions needed:**
   - R2 bucket is entirely private (`private-read` ACL)
   - Backend generates time-limited access tokens (presigned URLs)
   - Frontend uses these tokens to download from R2 CDN

### Public Assets (Always Accessible)

**Thumbnails, covers, avatars:**
- Stored in `gubaye-public` bucket with `public-read` ACL
- Served via stable CDN URL: `https://pub-d4e7f9c5d37e4ca7bdbea572078bb18c.r2.dev/public/course_thumbnails/...`
- No signatures needed
- Cached globally by Cloudflare

---

## 📊 File Organization in R2

### Bucket: `gubaye-media` (Private)

```
private/
├── courses/
│   ├── {course_id}/
│   │   ├── lessons/
│   │   │   ├── {lesson_id}/
│   │   │   │   ├── lecture.mp4                    (raw upload)
│   │   │   │   └── hls/
│   │   │   │       ├── master.m3u8                (playlist)
│   │   │   │       ├── segment_0.ts               (1-3 sec @ 720p)
│   │   │   │       ├── segment_1.ts               (1-3 sec @ 720p)
│   │   │   │       ├── ...
│   │   │   │       ├── segment_0_1080p.ts         (variants)
│   │   │   │       └── segment_0_480p.ts
│   │   │   └── {lesson_id}/
│   │   └── materials/
│   │       └── syllabus.pdf
```

### Bucket: `gubaye-public` (Public)

```
public/
├── course_thumbnails/
│   ├── {course_id}.jpg                            (stable URL)
│   └── {course_id}_thumb.jpg
├── avatars/
│   ├── {user_id}.png                              (instructor avatar)
```

---

## 📈 Bandwidth & Cost Implications

### When User Downloads Video

**Typical Scenario:** 1 GB video, 1000 downloads/month

1. **Upload Phase:**
   - Teacher uploads raw video → R2 storage (billed)
   - Transcoding job downloads video → Download from R2 (billed)
   - Transcoded segments uploaded → R2 storage (billed)
   - **Cost:** Upload + transcoding downloads + storage

2. **Download Phase:**
   - Student streams/downloads → R2 egress (billed)
   - **Bandwidth Cost:** `$0.02/GB × 1000 × 1GB = $20/month`

3. **CDN Optimization:**
   - HLS segments are cached by Cloudflare CDN
   - Repeated requests hit CDN cache (cheaper)
   - Only misses hit origin R2 (full cost)

### Storage Cost
- 100GB quota (configured in `.env`)
- Cloudflare R2: `$15/month` (unlimited egress, that's why it's chosen)
- Way cheaper than AWS S3 egress (`$0.09/GB`)

---

## 🛠️ Key Components in Code

| Component | File | Purpose |
|-----------|------|---------|
| **Storage Config** | `config/settings/base.py` | Django storages backend setup |
| **Custom Backends** | `core/storage.py` | PrivateMediaStorage, PublicMediaStorage |
| **Upload Logic** | `apps/courses/services.py::upload_lesson_content` | Save file, generate URL, clean up old files |
| **Transcoding** | `apps/courses/transcoding.py` | Download raw video, convert to HLS, upload segments |
| **URL Generation** | `apps/courses/serializers.py::LessonSerializer` | Generate presigned or public URLs for frontend |
| **HLS Serving** | `apps/courses/views.py` | Proxy HLS playlist/segments from R2 |
| **Auto-Cleanup** | `django_cleanup` (INSTALLED_APPS) | Auto-delete files when changed/deleted in DB |

---

## 🔄 Special Cases

### Case 1: Video Replacement

**Teacher uploads new video for existing lesson:**

1. Backend fetches `lesson.video_url` (old presigned URL)
2. Extracts storage key: `private/courses/abc/lessons/def/old_video.mp4`
3. Deletes from R2 (via `default_storage.delete(key)`)
4. Deletes old HLS folder: `private/courses/abc/lessons/def/hls/`
5. Saves new video to same lesson folder structure
6. Generates new presigned URL, saves to DB
7. Triggers new transcoding job

### Case 2: Soft-Delete Lesson

**Teacher removes lesson (via soft delete):**

1. Lesson marked: `is_deleted = True`
2. Django signal triggered (or `django_cleanup`)
3. Old video files deleted from R2
4. No orphaned objects remain

### Case 3: Course Archived

**Course is archived (not fully deleted):**

1. Course video files remain in R2 (not deleted)
2. Lesson access blocked at serializer level (permission check)
3. Presigned URLs still work if somehow obtained
4. Admin can manually delete or restore course

### Case 4: Presigned URL Expires

**User tries to download after 1 hour:**

1. URL becomes invalid
2. R2 returns `403 Forbidden`
3. Frontend needs to fetch new presigned URL from backend
4. Backend re-serializes lesson, generates fresh URL
5. User retries download

---

## 🚀 Frontend Integration

### React/Next.js Component Example

```typescript
// src/components/courses/VideoPlayer.tsx
import { useMemo } from 'react';

export function VideoPlayer({ lesson }) {
  // HLS master URL is a relative path (proxied by backend)
  const hlsUrl = lesson.hlsMasterUrl;
  
  // Raw video URL is presigned (direct R2 CDN access)
  const fallbackUrl = lesson.videoUrl;
  
  return (
    <video controls>
      {hlsUrl && <source src={hlsUrl} type="application/vnd.apple.mpegurl" />}
      {fallbackUrl && <source src={fallbackUrl} type="video/mp4" />}
    </video>
  );
}
```

### Download Button

```typescript
function DownloadButton({ lesson }) {
  const handleDownload = () => {
    // Presigned URL from lesson.videoUrl
    const link = document.createElement('a');
    link.href = lesson.videoUrl;
    link.download = `${lesson.title}.mp4`;
    link.click();
  };

  return <button onClick={handleDownload}>Download Video</button>;
}
```

---

## 📝 Summary

**When a user downloads a video from the Gubaye LMS:**

1. ✅ **Enrollment checked** on backend before URL is generated
2. ✅ **Presigned URL generated** with 1-hour expiration
3. ✅ **URL is passed to frontend** in lesson serialization
4. ✅ **Frontend initiates download** (browser requests presigned URL)
5. ✅ **R2 validates signature** and grants access
6. ✅ **CDN caches content** if transcoded (HLS segments)
7. ✅ **Bandwidth is charged** to Cloudflare R2 bucket
8. ✅ **User gets video** in ~1-5 seconds (CDN hit) or up to minutes (origin fetch)

**Key Benefits:**
- Server doesn't need to serve video bandwidth
- Automatic CDN caching saves costs
- Presigned URLs provide secure, time-limited access
- Private content never exposed to unauthorized users
- Storage is separate from computation (better scaling)

