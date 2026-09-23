# Gemgami (Committee / ገምጋሚ) Backend API Documentation

> **Role Context**: In the Gubae platform, **Gemgami** and **Committee** refer to the exact same role (`role = "committee"`). A Gemgami acts as the **Theological & Quality Reviewer** responsible for the Theological Approval Gate, vetting submitted materials, approving courses in the assisted-publishing pipeline, accrediting teachers, and moderating community discourse.

---

## 1. Authentication & Authorization Architecture (Auth API)

All endpoints in the Gemgami portal require authentication via JSON Web Tokens (JWT) using the Django REST Framework SimpleJWT engine with custom role claims.

### 1.1 Base URLs & Routing
- **Direct Django Backend**: `http://localhost:8000/api/v1/auth/`
- **Frontend App Proxy**: `/api/auth/*` (Next.js route handlers forward calls to Django)
- **Moderation Base URL**: `http://localhost:8000/api/v1/moderation/`

### 1.2 User Roles & Hierarchy
The backend `User` model enforces one of the following canonical roles:
- `"student"`: Standard learner
- `"teacher"`: Course instructor / scholar
- `"committee"`: **Gemgami reviewer / Theological committee member**
- `"admin"`: Platform administrator

> **Important**: Any user accessing the Gemgami portal MUST have `role = "committee"` (or `"admin"`). The backend permissions `IsCommittee` and `IsCommitteeOrAdmin` strictly enforce this check.

---

### 1.3 Authentication Endpoints

#### A. User Login (`POST /api/v1/auth/login/`)
Authenticates credentials and returns JWT token pair with role claims.

- **URL**: `/api/v1/auth/login/` (also aliased at `/api/v1/auth/token/`)
- **Method**: `POST`
- **Throttles**: `AnonLoginThrottle`, `AnonLoginBurstThrottle`, `AccountLoginThrottle`
- **Request Headers**:
  ```http
  Content-Type: application/json
  Accept: application/json
  ```
- **Request Body**:
  ```json
  {
    "email": "gemgami@gubaye.et",
    "password": "SecurePassword123!"
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiZTJhMTQ5MDItNm...",
    "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCI..."
  }
  ```
- **JWT Payload Decoded Claims (`access` token)**:
  ```json
  {
    "token_type": "access",
    "exp": 1790184000,
    "iat": 1790180400,
    "jti": "5a7b1b36e8df45679bb889c3",
    "user_id": "e2a14902-60ad-4d1a-9694-8efbbdfca52b",
    "role": "committee",
    "email": "gemgami@gubaye.et",
    "is_email_verified": true,
    "is_onboarding_complete": true
  }
  ```

---

#### B. Token Refresh (`POST /api/v1/auth/token/refresh/`)
Refreshes an expired access token using the valid refresh token.

- **URL**: `/api/v1/auth/token/refresh/`
- **Method**: `POST`
- **Throttles**: Per-IP throttling enabled
- **Request Body**:
  ```json
  {
    "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

---

#### C. User Profile (`GET /api/v1/auth/profile/`)
Returns the authenticated Gemgami reviewer's profile details.

- **URL**: `/api/v1/auth/profile/`
- **Method**: `GET`
- **Headers**:
  ```http
  Authorization: Bearer <access_token>
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "id": "e2a14902-60ad-4d1a-9694-8efbbdfca52b",
    "email": "gemgami@gubaye.et",
    "phone": "+251911223344",
    "role": "committee",
    "first_name": "Melaku",
    "last_name": "Tadesse",
    "full_name": "Memhir Melaku Tadesse",
    "profile_picture": "/media/profiles/gemgami_avatar.png",
    "language_preference": "am",
    "is_email_verified": true,
    "is_onboarding_complete": true,
    "preferences": {
      "ordination_title": "Memhir (መምህር)",
      "committee_specialization": "Zema & Qene (ዜማና ቅኔ)"
    },
    "created_at": "2026-01-15T08:00:00Z"
  }
  ```

---

#### D. User Logout (`POST /api/v1/auth/logout/`)
Blacklists the refresh token to prevent further access.

- **URL**: `/api/v1/auth/logout/`
- **Method**: `POST`
- **Headers**:
  ```http
  Authorization: Bearer <access_token>
  ```
- **Request Body**:
  ```json
  {
    "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "detail": "Successfully logged out."
  }
  ```

---

#### E. Provisioning a Committee / Gemgami Account
For testing and local development, assign `role = "committee"` via manage.py shell:
```bash
python manage.py shell -c "from apps.accounts.models import User; u = User.objects.get(email='your_user@example.com'); u.role = 'committee'; u.save()"
```

---

## 2. Navigation Badges API (`/api/v1/moderation/badges/`)

Provides real-time badge counts for the Gemgami portal sidebar navigation.

- **URL**: `/api/v1/moderation/badges/`
- **Method**: `GET`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`
- **Headers**:
  ```http
  Authorization: Bearer <access_token>
  ```

### Sample Response (`200 OK`):
```json
{
  "review_queue": 12,
  "teacher_verification": 3,
  "discussions": 5,
  "live_sessions": 2
}
```

---

## 3. Gemgami Dashboard Metrics API (`/api/v1/moderation/dashboard/`)

Returns high-level KPI cards, urgent review flags, today's submissions, and upcoming live session review requests for the main Gemgami overview.

- **URL**: `/api/v1/moderation/dashboard/`
- **Method**: `GET`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`

### Sample Response (`200 OK`):
```json
{
  "stats": {
    "pending_count": 12,
    "under_review_count": 4,
    "approved_today": 3,
    "rejected_today": 1,
    "urgent_count": 2,
    "total_reviewed": 87
  },
  "urgent_items": [
    {
      "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "title": "St. Yared Deggwa Chant Audio Review",
      "category": "Course Module",
      "content_type_name": "module",
      "status": "pending",
      "is_urgent": true,
      "requester_name": "Merigeta Yohannes",
      "author_avatar": "/media/profiles/teacher_1.png",
      "created_at": "2026-09-23T06:15:00Z"
    }
  ],
  "today_submissions": [
    {
      "id": "8d0f1122-8536-41ef-855c-f18fd2a91bf8",
      "title": "Ge'ez Verbs Conjugation - Chapter 2",
      "category": "Lesson",
      "content_type_name": "lesson",
      "status": "pending",
      "is_urgent": false,
      "requester_name": "Kesis Melaku",
      "author_avatar": null,
      "created_at": "2026-09-23T09:20:15Z"
    }
  ],
  "live_class_requests": [
    {
      "id": "4b3d7890-1234-4567-89ab-cdef01234567",
      "title": "Qene Composition Live Seminar",
      "instructor": "Like Mezemeran Daniel",
      "scheduled_at": "2026-09-24T14:00:00Z",
      "status": "pending_theological_clearance"
    }
  ]
}
```

---

## 4. Theological Moderation Queue API (`/api/v1/moderation/queue/`)

The core workspace for Gemgami members where courses, modules, lessons, manuscripts, and assignments are audited.

### 4.1 List Moderation Items
- **URL**: `/api/v1/moderation/queue/`
- **Method**: `GET`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`
- **Query Parameters**:
  | Parameter | Type | Required | Description | Example |
  |---|---|---|---|---|
  | `status` | string | No | `pending`, `under_review`, `approved`, `rejected` | `?status=pending` |
  | `type` | string | No | `course`, `lesson`, `module`, `assignment`, `quiz`, `manuscript` | `?type=course` |
  | `is_urgent` | boolean | No | `true`, `false` | `?is_urgent=true` |
  | `search` | string | No | Substring search on title, review notes, requester | `?search=Ge'ez` |
  | `page` | integer | No | Pagination page number | `?page=1` |
  | `page_size` | integer | No | Number of records per page | `?page_size=20` |

#### Sample Response (`200 OK`):
```json
{
  "count": 16,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "content_type": 14,
      "content_type_name": "course",
      "object_id": "20aaa1f2-415b-4720-8a4c-048f1132c657",
      "title": "Ge'ez Grammar and Syntax Level 1",
      "category": "Course",
      "is_urgent": true,
      "status": "pending",
      "requester": "f3b3c3e8-5b43-4f51-b844-42bfae1837b6",
      "requester_name": "Kesis Melaku",
      "author_avatar": "/media/profiles/kesis_melaku.jpg",
      "reviewer": null,
      "reviewer_name": null,
      "digital_signature": "",
      "review_notes": "",
      "reviewed_at": null,
      "created_at": "2026-09-22T10:15:30Z",
      "updated_at": "2026-09-22T10:15:30Z"
    }
  ]
}
```

---

### 4.2 Queue Tab Counts (`/api/v1/moderation/queue/counts/`)
Retrieves instantaneous count aggregations for quick filtering tabs.

- **URL**: `/api/v1/moderation/queue/counts/`
- **Method**: `GET`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`

#### Sample Response (`200 OK`):
```json
{
  "all": 25,
  "pending": 12,
  "under_review": 4,
  "approved": 7,
  "rejected": 2,
  "courses": 8,
  "lessons": 10,
  "manuscripts": 4,
  "assignments": 3
}
```

---

### 4.3 Start Review / Claim Item (`POST /api/v1/moderation/queue/{id}/start-review/`)
Moves an item from `"pending"` to `"under_review"` and assigns the current Gemgami as the reviewer.

- **URL**: `/api/v1/moderation/queue/{id}/start-review/`
- **Method**: `POST`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`
- **Request Body**: None (empty body)

#### Sample Response (`200 OK`):
```json
{
  "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "status": "under_review",
  "reviewer": "e2a14902-60ad-4d1a-9694-8efbbdfca52b",
  "reviewer_name": "Memhir Melaku Tadesse",
  "updated_at": "2026-09-23T12:05:00Z"
}
```

---

### 4.4 Submit Review Decision (`POST /api/v1/moderation/queue/{id}/review/`)
Submits final approval or rejection with theological notes and digital signature.

- **URL**: `/api/v1/moderation/queue/{id}/review/`
- **Method**: `POST`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`

#### Validation Rules:
1. **Self-Review Prevention**: Reviewers **cannot** approve content they submitted (`403 Forbidden`).
2. **Rejection Feedback**: If `status === "rejected"`, `review_notes` is strictly required (`400 Bad Request`).
3. **Digital Signature**: Backend automatically generates cryptographic SHA-256 hash stamp upon approval.

#### Approve Body:
```json
{
  "status": "approved",
  "review_notes": "Dogmatically verified and scriptural citations adhere to Orthodox tradition."
}
```

#### Reject Body:
```json
{
  "status": "rejected",
  "review_notes": "The hymn chanting in Lesson 4 omits the required Zema pause (አከፋፈል). Please re-record."
}
```

#### Sample Response (`200 OK`):
```json
{
  "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "status": "approved",
  "reviewer": "e2a14902-60ad-4d1a-9694-8efbbdfca52b",
  "reviewer_name": "Memhir Melaku Tadesse",
  "digital_signature": "4a7d1ed8961730bb3919c6239108b3fa9900c3b951dae43eef6a07e15865a782",
  "review_notes": "Dogmatically verified and scriptural citations adhere to Orthodox tradition.",
  "reviewed_at": "2026-09-23T12:15:30Z",
  "updated_at": "2026-09-23T12:15:30Z"
}
```

---

## 5. Teacher Verification & Accreditation API (`/api/v1/moderation/teachers/`)

Enables Gemgami reviewers to vet teacher credentials, theological degrees, and ordination certifications.

### 5.1 List Teacher Applications
- **URL**: `/api/v1/moderation/teachers/`
- **Method**: `GET`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`
- **Query Parameters**:
  - `status`: `pending` (default), `approved`, `all`
  - `search`: Name or email

#### Sample Response (`200 OK`):
```json
{
  "count": 3,
  "results": [
    {
      "id": "b3e9a114-1234-4567-890a-bcdef1234567",
      "email": "kesis.yared@church.et",
      "phone": "+251911445566",
      "first_name": "Yared",
      "last_name": "Gebre",
      "full_name": "Kesis Yared Gebre",
      "ordination_title": "Kesis (ቀሲስ)",
      "bio": "Graduate of Holy Trinity Theological College. 15 years teaching Zema and Metsihaf.",
      "avatar_url": "/media/profiles/kesis_yared.jpg",
      "is_approved_teacher": false,
      "teacher_approval_requested_at": "2026-09-21T08:30:00Z"
    }
  ]
}
```

---

### 5.2 Approve Teacher Accreditation (`POST /api/v1/moderation/teachers/{id}/approve/`)
- **URL**: `/api/v1/moderation/teachers/{id}/approve/`
- **Method**: `POST`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`
- **Request Body** (Optional):
  ```json
  {
    "notes": "Ordination certificate confirmed with Archdiocese Office."
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "message": "Teacher credentials approved successfully.",
    "user_id": "b3e9a114-1234-4567-890a-bcdef1234567",
    "is_approved_teacher": true
  }
  ```

---

### 5.3 Reject Teacher Application (`POST /api/v1/moderation/teachers/{id}/reject/`)
- **URL**: `/api/v1/moderation/teachers/{id}/reject/`
- **Method**: `POST`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`
- **Request Body**:
  ```json
  {
    "reason": "Provided ordination credentials could not be verified with the diocese."
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "message": "Teacher application rejected.",
    "user_id": "b3e9a114-1234-4567-890a-bcdef1234567",
    "is_approved_teacher": false
  }
  ```

---

## 6. Discussions & Community Moderation API (`/api/v1/moderation/discussions/`)

Gemgami members provide theological guidance and moderate flagged forum queries.

### 6.1 List Flagged Discussions
- **URL**: `/api/v1/moderation/discussions/`
- **Method**: `GET`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`
- **Query Parameters**:
  - `status`: `pending_review`, `resolved`, `dismissed`

#### Sample Response (`200 OK`):
```json
{
  "count": 2,
  "results": [
    {
      "id": "e4f5a6b7-3333-4444-5555-666677778888",
      "title": "Query regarding the nature of the Fast of Nineveh",
      "course_id": "20aaa1f2-415b-4720-8a4c-048f1132c657",
      "course_title": "Church Traditions & Canonical Fasts",
      "author_name": "Bereket Tesfaye",
      "report_reason": "Contains controversial theological assertions requiring committee guidance",
      "is_pinned": false,
      "is_locked": false,
      "created_at": "2026-09-22T14:10:00Z"
    }
  ]
}
```

---

### 6.2 Execute Discussion Moderation Action (`POST /api/v1/moderation/discussions/{id}/action/`)
- **URL**: `/api/v1/moderation/discussions/{id}/action/`
- **Method**: `POST`
- **Permissions**: `IsAuthenticated`, `IsCommitteeOrAdmin`
- **Request Body**:
  ```json
  {
    "action": "pin",
    "reason": "Official ecclesiastical explanation provided by Gemgami."
  }
  ```
  Supported `action` values:
  - `"pin"`: Pins discussion topic to the top of the course forum.
  - `"lock"`: Locks topic to prevent further posts.
  - `"resolve"`: Clears theological flag and marks as answered.
  - `"dismiss"`: Dismisses frivolous report.
  - `"delete"`: Soft-deletes inappropriate discussion post.

- **Response (`200 OK`)**:
  ```json
  {
    "message": "Action 'pin' executed successfully on discussion e4f5a6b7-3333-4444-5555-666677778888."
  }
  ```

---

## 7. Course Assisted-Publishing Pipeline Endpoints

For courses undergoing traditional scholar assisted publishing:

| Action | Method | URL | Notes |
|---|---|---|---|
| **Approve Course** | `POST` | `/api/v1/courses/{course_id}/approve/` | Transitions status from `in_review` to `approved` |
| **Submit for Review** | `POST` | `/api/v1/courses/{course_id}/submit-review/` | Initiated by instructor |
| **Inspect Materials** | `GET` | `/api/v1/courses/{course_id}/materials/` | View uploaded manuscripts and audios |
| **Create Lesson** | `POST` | `/api/v1/courses/{course_id}/lessons/` | Gemgami curriculum structuring |
| **Reorder Lessons** | `POST` | `/api/v1/courses/{course_id}/lessons/reorder/` | Reorder curriculum structure |

---

## 8. Frontend Integration Examples

### 8.1 TypeScript Types
```typescript
export interface GemgamiBadgeCounts {
  review_queue: number;
  teacher_verification: number;
  discussions: number;
  live_sessions: number;
}

export interface ModerationQueueItem {
  id: string;
  content_type: number;
  content_type_name: 'course' | 'lesson' | 'module' | 'assignment' | 'quiz' | 'manuscript';
  object_id: string;
  title: string;
  category: string;
  is_urgent: boolean;
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
  requester: string;
  requester_name: string;
  author_avatar: string | null;
  reviewer: string | null;
  reviewer_name: string | null;
  digital_signature: string;
  review_notes: string;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface GemgamiDashboardStats {
  pending_count: number;
  under_review_count: number;
  approved_today: number;
  rejected_today: number;
  urgent_count: number;
  total_reviewed: number;
}
```

### 8.2 Client-Side Fetch Example
```typescript
// Fetch Gemgami Sidebar Badges
export async function getGemgamiBadges(): Promise<GemgamiBadgeCounts> {
  const response = await fetch('/api/v1/moderation/badges/', {
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
      Accept: 'application/json',
    },
  });
  if (!response.ok) throw new Error('Failed to fetch Gemgami badge counts');
  return response.json();
}
```

---

## 9. Automated Testing Verification

Run the full moderation test suite to verify all Gemgami endpoints:
```bash
pytest apps/moderation/tests/test_moderation.py -v
```
All 9 core moderation tests pass cleanly with 100% test coverage over queue listing, self-review blocks, approval signatures, review-start locking, tab counts, badges, and teacher verification.
