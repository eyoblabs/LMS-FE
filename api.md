# G-LMDLE Backend API Reference

> **Source of Truth**: Generated directly from `LMS_Backend` (`config/`, `core/`, `apps/*`).  
> **Platform**: Gubae Learning Management and Digital Library Ecosystem (Ethiopian Orthodox Tewahedo Church, Debre Tabor).

---

## Table of Contents

1. [Architecture & Global Conventions](#1-architecture--global-conventions)
   - [Base URLs & Services](#11-base-urls--services)
   - [Authentication & JWT Claims](#12-authentication--jwt-claims)
   - [Roles & Authorization Gates](#13-roles--authorization-gates)
   - [Case Conversion (camelCase vs snake_case)](#14-case-conversion-camelcase-vs-snake_case)
   - [Pagination, Search, Filtering & Ordering](#15-pagination-search-filtering--ordering)
   - [Error Response Format](#16-error-response-format)
   - [Rate Limiting (Throttles)](#17-rate-limiting-throttles)
2. [System Health & FastAPI Utility Endpoints](#2-system-health--fastapi-utility-endpoints)
3. [Authentication, Users & Admin Reports (`/api/v1/auth/`)](#3-authentication-users--admin-reports-apiv1auth)
4. [Student Portal Aggregates (`/api/v1/student/`)](#4-student-portal-aggregates-apiv1student)
5. [Courses, Programs, Lessons, Reviews & Analytics (`/api/v1/courses/`)](#5-courses-programs-lessons-reviews--analytics-apiv1courses)
6. [Assignments (`/api/v1/courses/{courseId}/assignments/`)](#6-assignments-apiv1coursescourseidassignments)
7. [Course Forums (`/api/v1/courses/{courseId}/forums/`)](#7-course-forums-apiv1coursescourseidforums)
8. [Assessments, Quizzes & Spiritual Evaluation (`/api/v1/assessments/` & Nested)](#8-assessments-quizzes--spiritual-evaluation)
9. [Audio Assignments, Submissions & Feedback (`/api/v1/audio/`)](#9-audio-assignments-submissions--feedback-apiv1audio)
10. [Cohorts & Cohort Live Sessions (`/api/v1/cohorts/`)](#10-cohorts--cohort-live-sessions-apiv1cohorts)
11. [Virtual Gubae Live Classes & WebSocket (`/api/v1/virtual-gubae/`)](#11-virtual-gubae-live-classes--websocket)
12. [Admissions & Supporting Documents (`/api/v1/admissions/`)](#12-admissions--supporting-documents-apiv1admissions)
13. [Certificates (`/api/v1/certificates/`)](#13-certificates-apiv1certificates)
14. [Payments, Donations, Sponsorships & Gateways (`/api/v1/payments/`)](#14-payments-donations-sponsorships--gateways-apiv1payments)
15. [Notifications, Contact & WebSocket (`/api/v1/notifications/`, `/api/v1/contact/`)](#15-notifications-contact--websocket)
16. [Messaging & Presence (REST + WebSocket) (`/api/v1/messaging/`)](#16-messaging--presence-rest--websocket)
17. [Moderation / Gemgami Portal (`/api/v1/moderation/`)](#17-moderation--gemgami-portal-apiv1moderation)
18. [AI Assistant, RAG & Blueprints (`/api/v1/ai/`)](#18-ai-assistant-rag--blueprints-apiv1ai)
19. [Spiritual Counseling (`/api/v1/counseling/`)](#19-spiritual-counseling-apiv1counseling)
20. [Liturgical Calendar (`/api/v1/liturgical-calendar/`)](#20-liturgical-calendar-apiv1liturgical-calendar)
21. [Offline Sync (`/api/v1/sync/`)](#21-offline-sync-apiv1sync)
22. [Platform Settings (`/api/v1/settings/`)](#22-platform-settings-apiv1settings)

---

## 1. Architecture & Global Conventions

### 1.1 Base URLs & Services

The ASGI entrypoint (`config/asgi.py`) routes requests to either **Django + DRF** or the mounted **FastAPI** sub-application:

| Service | Base Path | Notes |
|---|---|---|
| **Django REST API** | `/api/v1/` | Main REST API (e.g. `http://localhost:8000/api/v1/`) |
| **Health Check** | `/health/` | Database + Redis cache health probe |
| **Django Admin** | `/admin/` | Django admin site |
| **FastAPI App** | `/api/v1/fastapi/` | WebSockets, online presence, OpenAPI docs (`/docs`, `/redoc`, `/openapi.json`) |

All primary resource IDs across models are **UUIDs** (`BaseModel`), unless noted otherwise.

---

### 1.2 Authentication & JWT Claims

- **Scheme**: Bearer JWT via `rest_framework_simplejwt.authentication.JWTAuthentication`.
- **Header**:
  ```http
  Authorization: Bearer <access_token>
  ```
- **Default Permission**: `IsAuthenticated` globally (specific public endpoints override with `AllowAny` or `OptionalAuth`).
- **Token Lifetimes** (`SIMPLE_JWT`):
  - `ACCESS_TOKEN_LIFETIME`: `1 hour`
  - `REFRESH_TOKEN_LIFETIME`: `7 days`
  - `ROTATE_REFRESH_TOKENS`: `True`
  - `BLACKLIST_AFTER_ROTATION`: `False`
  - `ALGORITHM`: `HS256`
- **Access Token Claims** (minted by `CustomTokenObtainPairSerializer` & refreshed by `CustomTokenRefreshSerializer`):
  ```json
  {
    "token_type": "access",
    "exp": 1790184000,
    "iat": 1790180400,
    "jti": "...",
    "user_id": "uuid",
    "role": "student | teacher | committee | admission | admin",
    "email": "user@example.com",
    "is_email_verified": true,
    "is_onboarding_complete": true
  }
  ```
- **WebSocket Authentication**: FastAPI WebSocket endpoints accept the JWT access token via query parameter: `?token=<access_token>`. Invalid/missing tokens close with code `4001` (missing) or `4003` (invalid/expired/unauthorized).

---

### 1.3 Roles & Authorization Gates

Canonical `User.role` values:
- `"student"` (default)
- `"teacher"`
- `"committee"` (Gemgami / Theological & Quality Review Committee)
- `"admission"` (Admission Officer)
- `"admin"` (Super Admin)

Key permission classes (`core/permissions.py` & `apps/courses/permissions.py`):
- **`IsStudent`**: `role == "student"`.
- **`IsTeacher`**: `role == "teacher"` **AND** `is_approved_teacher == True`. Unapproved teachers receive `403 Forbidden`.
- **`IsApprovedTeacherOrAdmin` / `require_role("teacher", "admin")`**: `role == "admin"` OR (`role == "teacher"` and `is_approved_teacher == True`).
- **`IsAIApproved`**: `role == "admin"` OR (`role == "teacher"` and `is_ai_approved == True`). Gates document ingestion and AI Blueprint endpoints (plain AI chat is open to all authenticated users).
- **`IsCommittee` / `IsCommitteeOrAdmin`**: `role == "committee"` (or `"admin"`).
- **`IsAdmissionOfficer`**: `role == "admission"`.
- **`IsAdmin` / `IsAdminUser`**: `role == "admin"`.

---

### 1.4 Case Conversion (camelCase vs snake_case)

DRF is globally configured with `djangorestframework_camel_case`:
- **`DEFAULT_RENDERER_CLASSES`**: `CamelCaseJSONRenderer` — All JSON response keys returned via DRF serializers or `Response({...})` are automatically transformed from `snake_case` to `camelCase` (e.g., `first_name` -> `firstName`, `is_onboarding_complete` -> `isOnboardingComplete`).
- **`DEFAULT_PARSER_CLASSES`**:
  - `CamelCaseJSONParser` — JSON request bodies (`Content-Type: application/json`) can be sent in `camelCase` and are parsed to `snake_case` for serializers/views.
  - `MultiPartParser` & `FormParser` — **Important**: `multipart/form-data` and URL-encoded form requests do **not** go through `CamelCaseJSONParser`. Use exact field names (typically `snake_case` as defined on the serializer, e.g., `otp_code`, `text_body`, `file`) when sending `FormData`.
- **Exception**: Views that read `request.data.get("snake_case")` directly (e.g. `course_id`, `lesson_id`, `temp_password_provided`) still work with `camelCase` JSON bodies because `CamelCaseJSONParser` converts incoming JSON keys to `snake_case`, *unless* the view explicitly looks up a camelCase key (e.g. `deviceName` in `register-push-token` — in that case check endpoint notes below).

> In this document, JSON request/response examples show `camelCase` keys as serialized over HTTP, while noting `snake_case` form-data keys where multipart uploads apply.

---

### 1.5 Pagination, Search, Filtering & Ordering

- **Pagination (`core.pagination.StandardPagination`)**:
  - Query params: `?page=<int>`, `?page_size=<int>` (default `20`, max `100`).
  - Standard paginated response:
    ```json
    {
      "count": 42,
      "next": "http://.../api/v1/.../?page=2",
      "previous": null,
      "results": [ ... ]
    }
    ```
  - Note: Certain endpoints return custom envelopes (e.g. `notifications`, `admin/reviews`) with `{ "data": [...], "count": 42, ... }`.
- **Global Search Param**: `?q=<term>` (`SEARCH_PARAM = "q"`), though several custom views use `?search=<term>` (documented per endpoint).
- **Global Ordering Param**: `?ordering=<field>` or `?ordering=-<field>`.

---

### 1.6 Error Response Format

DRF exceptions pass through `core.exceptions.custom_exception_handler`:
```json
{
  "success": false,
  "error": {
    "code": 400,
    "message": "Error summary string",
    "details": {
      "fieldName": ["Validation error message."]
    }
  }
}
```
Note: Some custom `APIView` handlers return direct error JSON such as `{"error": "..."}`, `{"detail": "..."}`, or `{"error": {"code": "INVALID_OTP", "message": "..."}}` (noted per endpoint).

---

### 1.7 Rate Limiting (Throttles)

Configured in `config/settings/base.py`:
- **General**: `anon_general`: `1000/hour` per IP; `user_general`: `5000/hour` per user.
- **Uploads (`UserUploadThrottle`)**: `100/hour` per authenticated user.
- **Signup**: `anon_signup`: `30/hour` per IP; `anon_signup_burst`: `10/m` per IP; `account_signup`: `30/hour` per email.
- **Login**: `anon_login`: `120/hour` per IP; `anon_login_burst`: `30/m` per IP; `account_login`: `120/hour` per email/phone; `account_login_burst`: `30/m` per email/phone.
- **Password Reset**: `anon_password_reset`: `10/hour` per IP; `account_password_reset`: `10/hour` per email.
- **OTP**: `anon_otp`: `50/hour` per IP; `phone_otp`: `20/m` per phone; `email_otp`: `20/hour` per email.
- **Sync (`SyncThrottle`)**: `60/m`.
- **AI Chat (`ChatRateThrottle`)**: `60/m`.

---

## 2. System Health & FastAPI Utility Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/health/` | Public | Django DB (`SELECT 1`) & Redis cache check. Returns `200` (`{"status": "ok", "services": {"database": "ok", "cache": "ok"}}`) or `503` (`"degraded"`). |
| `GET` | `/api/v1/fastapi/` | Public | FastAPI root status (`{"message": "FastAPI is running alongside Django"}`). |
| `GET` | `/api/v1/fastapi/health` | Public | FastAPI health (`{"status": "ok", "service": "fastapi"}`). |
| `GET` | `/api/v1/fastapi/docs` | Public | Interactive Swagger UI for FastAPI routes. |
| `GET` | `/api/v1/fastapi/redoc` | Public | ReDoc UI for FastAPI routes. |
| `GET` | `/api/v1/fastapi/openapi.json` | Public | OpenAPI schema for FastAPI routes. |

---

## 3. Authentication, Users & Admin Reports (`/api/v1/auth/`)

### 3.1 Registration & Login

#### `POST /api/v1/auth/signup/`
Register a new user and dispatch a 6-digit email verification OTP (5-minute expiry). If `phone` is provided, also sends a phone verification OTP via SMS. **Does not return JWT tokens until email is verified.**
- **Permissions**: `AllowAny`
- **Throttles**: `AnonSignupThrottle`, `AnonSignupBurstThrottle`, `AccountSignupThrottle`
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "firstName": "Abebe",
    "lastName": "Kebede",
    "phone": "+251911223344",
    "password": "StrongPassword123",
    "passwordConfirm": "StrongPassword123",
    "role": "student",
    "languagePreference": "am"
  }
  ```
  - `phone`: Optional; must match `^\+251[79]\d{8}$`.
  - `password` / `passwordConfirm`: Min length 8, must match.
  - `role`: `"student"` (default), `"teacher"`, `"committee"`, `"admission"`, `"admin"`.
  - `languagePreference`: `"am"` (default), `"en"`, `"gez"`.
- **Response (`201 Created`)**:
  ```json
  {
    "message": "Registration successful. Please verify your email.",
    "email": "user@example.com",
    "requiresVerification": true
  }
  ```

#### `POST /api/v1/auth/login/` (alias: `POST /api/v1/auth/token/`)
Authenticate with email & password and obtain JWT token pair.
- **Permissions**: `AllowAny`
- **Throttles**: `AnonLoginThrottle`, `AnonLoginBurstThrottle`, `AccountLoginThrottle`, `AccountLoginBurstThrottle`
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "StrongPassword123"
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "access": "<jwt_access_token>",
    "refresh": "<jwt_refresh_token>"
  }
  ```
- **Error Responses**:
  - `401 Unauthorized` (or `403 Forbidden` if `is_active=false` -> `code: "ACCOUNT_SUSPENDED"`, `isSuspended: true`).

#### `POST /api/v1/auth/token/refresh/`
Refresh an expired access token. Re-stamps fresh `role`, `is_onboarding_complete`, `email`, and `is_email_verified` claims from the DB.
- **Permissions**: `AllowAny`
- **Throttles**: `AnonLoginThrottle`, `AnonLoginBurstThrottle`
- **Request Body**: `{ "refresh": "<jwt_refresh_token>" }`
- **Response (`200 OK`)**: `{ "access": "<new_jwt_access_token>", "refresh": "<rotated_refresh_token>" }`

#### `POST /api/v1/auth/logout/`
Blacklists the provided refresh token.
- **Permissions**: `IsAuthenticated`
- **Request Body**: `{ "refresh": "<jwt_refresh_token>" }`
- **Response**: `204 No Content` (or `400 Bad Request` if missing/invalid).

#### `POST /api/v1/auth/google/`
Sign in or auto-register via Google OAuth ID token. Auto-verifies email. New accounts default to `role: "student"`.
- **Permissions**: `AllowAny`
- **Throttles**: `AnonLoginThrottle`, `AnonLoginBurstThrottle`
- **Request Body**: `{ "idToken": "<google_id_token>" }`
- **Response (`200 OK`)**:
  ```json
  {
    "user": { "...UserSerializer..." },
    "created": false,
    "refresh": "<jwt_refresh>",
    "access": "<jwt_access>"
  }
  ```

---

### 3.2 Email & Phone OTP Flows

#### `POST /api/v1/auth/email/verify/`
Verify user email with the 6-digit OTP and issue JWT tokens. Locks after `OTPVerification.MAX_ATTEMPTS`.
- **Permissions**: `AllowAny`
- **Throttles**: `AnonOTPThrottle`, `EmailOTPThrottle`
- **Request Body**: `{ "email": "user@example.com", "otpCode": "123456" }`
- **Response (`200 OK`)**: `{ "user": { ... }, "refresh": "...", "access": "..." }`
- **Errors**: `400` (`INVALID_OTP`), `429` (`OTP_LOCKED`).

#### `POST /api/v1/auth/email/resend/`
Resend email verification OTP (does not reveal non-existent emails).
- **Permissions**: `AllowAny`
- **Throttles**: `AnonOTPThrottle`, `EmailOTPThrottle`
- **Request Body**: `{ "email": "user@example.com" }`
- **Response (`200 OK`)**: `{ "message": "If the email exists, a new verification code has been sent." }` (or `"Email is already verified."`).

#### `POST /api/v1/auth/phone/send/`
Step 1 of passwordless phone auth (login or signup). For `isSignup: true`, creates a user with synthetic email `<digits>@phone.gubaye.org` and sends a 6-digit SMS OTP.
- **Permissions**: `AllowAny`
- **Throttles**: `AnonLoginThrottle`, `AnonLoginBurstThrottle`, `PhoneOTPThrottle`
- **Request Body**:
  ```json
  {
    "phone": "+251911223344",
    "name": "Abebe Kebede",
    "isSignup": false
  }
  ```
- **Response (`200 OK`)**: `{ "message": "OTP sent successfully.", "isNewUser": false }`
- **Errors**: `400` (`PHONE_EXISTS` on signup), `404` (`USER_NOT_FOUND` on login), `403` (`ACCOUNT_SUSPENDED`).

#### `POST /api/v1/auth/phone/verify/`
Step 2 of passwordless phone auth. Verifies OTP, marks `isPhoneVerified: true`, and returns user + JWT tokens.
- **Permissions**: `AllowAny`
- **Throttles**: `AnonLoginThrottle`, `AnonLoginBurstThrottle`, `PhoneOTPThrottle`
- **Request Body**: `{ "phone": "+251911223344", "otpCode": "123456" }`
- **Response (`200 OK`)**: `{ "user": { ... }, "refresh": "...", "access": "..." }`

#### `POST /api/v1/auth/otp/send/` & `POST /api/v1/auth/otp/verify/`
Standalone phone verification OTP endpoints.
- **Permissions**: `AllowAny`
- **Throttles**: `AnonOTPThrottle`, `PhoneOTPThrottle`
- **`otp/send/` Body**: `{ "phone": "+251911223344" }` -> `200 { "message": "OTP sent successfully." }`
- **`otp/verify/` Body**: `{ "phone": "+251911223344", "otpCode": "123456" }` -> `200 { "message": "Phone verified successfully." }`

---

### 3.3 Password Management

#### `POST /api/v1/auth/password/change/`
Change password for authenticated user. Also handles first-login temporary password changes (`hasTemporaryPassword == true`, validated against `temp_password_hash` and clears the flag).
- **Permissions**: `IsAuthenticated`
- **Request Body**:
  ```json
  {
    "oldPassword": "CurrentOrTempPassword",
    "newPassword": "NewStrongPassword123",
    "newPasswordConfirm": "NewStrongPassword123"
  }
  ```
- **Response (`200 OK`)**: `{ "message": "Password changed successfully." }`

#### `POST /api/v1/auth/password/reset/`
Request a 6-digit password-reset OTP via email.
- **Permissions**: `AllowAny`
- **Throttles**: `AnonPasswordResetThrottle`, `AccountPasswordResetThrottle`
- **Request Body**: `{ "email": "user@example.com" }`
- **Response (`200 OK`)**: `{ "message": "If email exists, a reset code has been sent." }`

#### `POST /api/v1/auth/password/reset/verify/`
Verify the reset OTP and obtain a signed `resetToken` (valid 10 minutes).
- **Permissions**: `AllowAny`
- **Throttles**: `AnonPasswordResetThrottle`, `AccountPasswordResetThrottle`
- **Request Body**: `{ "email": "user@example.com", "otpCode": "123456" }`
- **Response (`200 OK`)**: `{ "resetToken": "<signed_token>" }`

#### `POST /api/v1/auth/password/reset/confirm/`
Set new password using `resetToken` (two-step flow) or legacy `email` + `otpCode`.
- **Permissions**: `AllowAny`
- **Request Body**:
  ```json
  {
    "resetToken": "<signed_token>",
    "newPassword": "NewPassword123",
    "newPasswordConfirm": "NewPassword123"
  }
  ```
  *(Or `{ "email": "...", "otpCode": "123456", "newPassword": "...", "newPasswordConfirm": "..." }`)*
- **Response (`200 OK`)**: `{ "message": "Password reset successfully." }`

---

### 3.4 Profile, Approvals & Email Check

#### `GET /api/v1/auth/profile/` & `PATCH /api/v1/auth/profile/`
Retrieve or partially update the authenticated user's profile (including onboarding fields).
- **Permissions**: `IsAuthenticated`
- **`GET` Response (`200 OK`)** (`UserSerializer`):
  ```json
  {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "Abebe",
    "lastName": "Kebede",
    "name": "Abebe Kebede",
    "role": "student",
    "isActive": true,
    "roleDisplay": "Student",
    "phone": "+251911223344",
    "languagePreference": "am",
    "profilePicture": "/media/profile_pictures/...",
    "isPhoneVerified": true,
    "isEmailVerified": true,
    "createdAt": "2026-01-01T00:00:00Z",
    "updatedAt": "2026-01-01T00:00:00Z",
    "interests": ["theology"],
    "learningGoals": ["geez"],
    "dailyTarget": 30,
    "isOnboardingComplete": true,
    "referralSource": "church",
    "referralOther": "",
    "preferences": {},
    "isApprovedTeacher": false,
    "teacherApprovalRequestedAt": null,
    "isAiApproved": false,
    "aiAccessRequestedAt": null,
    "hasTemporaryPassword": false
  }
  ```
- **`PATCH` Updatable Fields**: `email`, `firstName`, `lastName`, `phone` (auto-normalizes `09...`, `251...`, `9...` to `+251...`), `languagePreference`, `profilePicture` (multipart), `interests`, `learningGoals`, `dailyTarget`, `isOnboardingComplete`, `referralSource`, `referralOther`, `role`, `preferences`.
  - If updating `email` from a synthetic `@phone.gubaye.org` address, `isEmailVerified` is automatically set to `true`.

#### `GET /api/v1/auth/check-email/?email=...`
Checks if an email address is available (excluding the requesting user).
- **Permissions**: `IsAuthenticated`
- **Response (`200 OK`)**: `{ "available": true, "email": "foo@bar.com", "message": "Email is available." }`

#### `POST /api/v1/auth/teacher-approval/request/`
Teacher requests account approval (`isApprovedTeacher`). Idempotent; notifies all active admins.
- **Permissions**: `IsAuthenticated` (must have `role == "teacher"`).
- **Response (`201 Created` on request / `200 OK` if already approved)**:
  `{ "message": "...", "isApprovedTeacher": false, "teacherApprovalRequestedAt": "iso-datetime" }`

#### `POST /api/v1/auth/ai-access/request/`
Teacher requests access to advanced AI features (`isAiApproved`). Idempotent; notifies all active admins.
- **Permissions**: `IsAuthenticated` (non-admin).
- **Response (`201 Created` / `200 OK`)**:
  `{ "message": "...", "isAiApproved": false, "aiAccessRequestedAt": "iso-datetime" }`

---

### 3.5 Users ViewSet (`/api/v1/auth/users/`)

DRF `ModelViewSet` for user administration and push-token management.
- **Query Filters (`UserFilterSet`)**: `role`, `is_phone_verified`, `is_active`, `is_approved_teacher`, `is_ai_approved`, `ai_pending` (bool), `created_after`, `created_before`.
- **Search (`?q=`)**: `first_name`, `last_name`, `email`, `phone`.
- **Ordering (`?ordering=`)**: `created_at`, `first_name`, `last_name`, `email`.

| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `GET` | `/api/v1/auth/users/` | `IsAuthenticated` | Admin sees all users (paginated); non-admins see only themselves. |
| `POST` | `/api/v1/auth/users/` | `AllowAny` | Create user. If caller is admin: sets `isEmailVerified=true`, auto-approves teachers, and if `tempPasswordProvided: true` generates a temporary password and emails an invite (`teacher`/`admin`/`committee`). |
| `GET` | `/api/v1/auth/users/{id}/` | `IsAuthenticated` | Retrieve user (`UserSerializer`). |
| `PUT/PATCH` | `/api/v1/auth/users/{id}/` | `IsOwnerOrAdmin` | Update user. Admins can also toggle `isApprovedTeacher`, `isAiApproved`, and `isActive` (triggers notification/email). |
| `DELETE` | `/api/v1/auth/users/{id}/` | `IsOwnerOrAdmin` | Delete user. |
| `GET` | `/api/v1/auth/users/me/` | `IsAuthenticated` | Current user profile (`UserSerializer`). |
| `GET` | `/api/v1/auth/users/push-tokens/` | `IsAuthenticated` | List active push tokens (`[{id, token, platform, deviceName}]`). |
| `POST` | `/api/v1/auth/users/register-push-token/` | `IsAuthenticated` | Register FCM/APNS token. Body: `{ "token": "...", "platform": "ANDROID", "deviceName": "..." }`. Returns `201 { id, token, platform }`. *(Note: view reads `deviceName` directly before camelCase parsing if sent via JSON, so `deviceName` works via JSON; in multipart use `deviceName`.)* |
| `DELETE` | `/api/v1/auth/users/unregister-push-token/` | `IsAuthenticated` | Deactivate push token. Body: `{ "token": "..." }`. Returns `204`. |
| `POST` | `/api/v1/auth/users/{id}/verify_phone/` | `IsOwnerOrAdmin` | Verify phone with `{ "otpCode": "123456" }`. |
| `POST` | `/api/v1/auth/user/activate/` | `IsOwnerOrAdmin` | Mapped in `urls.py` without `<pk>` (passing no `pk` returns `404 User not found`). |

---

### 3.6 Admin Analytics & Audit Endpoints (`/api/v1/auth/...`)

All require `IsAuthenticated` and `role == "admin"` (`403` otherwise):

| Method | Endpoint | Query Params | Response Description |
|---|---|---|---|
| `GET` | `/api/v1/auth/login-history/` | `limit` (default `100`) | `{ "success": true, "data": [{id, user, userName, userEmail, role, device, browser, location, ipAddress, loginAt, status}], "total": <int> }` |
| `GET` | `/api/v1/auth/admin/reports/students/` | `page` (1), `page_size` (50) | `{ "success": true, "data": [...], "stats": {...}, "pagination": {...} }` |
| `GET` | `/api/v1/auth/admin/reports/teachers/` | `page` (1), `page_size` (50) | `{ "success": true, "data": [...], "leaderboard": [...], "pagination": {...} }` |
| `GET` | `/api/v1/auth/admin/reports/gemgami/` | `page` (1), `page_size` (50) | `{ "success": true, "data": [...], "pagination": {...} }` |
| `GET` | `/api/v1/auth/admin/reports/gemgami-stats/` | — | `{ "success": true, "data": {totalReviews, completedReviews, approvedReviews, pendingReviews, averageRating, averageTurnaroundHours, approvalRate} }` |
| `GET` | `/api/v1/auth/admin/reports/learning/` | `page` (1), `page_size` (50) | `{ "success": true, "data": [...per-course analytics...], "summary": {...}, "pagination": {...} }` |
| `GET` | `/api/v1/auth/admin/reports/platform/` | — | `{ "success": true, "data": {uptimePercentage, activeConcurrentUsers, apiLatencyMs, storageUsedGb, databaseConnections, cpuPercent, memoryPercent, diskPercent, status}, "details": {...} }` |
| `GET` | `/api/v1/auth/admin/reports/referrals/` | — | `{ "success": true, "data": {totalTracked, sources: [{source, count, percentage}], otherBreakdown: [{id, text, createdAt}]} }` |

---

## 4. Student Portal Aggregates (`/api/v1/student/`)

Both endpoints require `IsAuthenticated` + `role == "student"`.

#### `GET /api/v1/student/dashboard/`
Single aggregate feed for the student dashboard (`StudentDashboardView`).
- **Response (`200 OK`)**:
  ```json
  {
    "greeting": {
      "studentName": "Abebe",
      "dateText": "...",
      "subtext": "You have 2 assignments due."
    },
    "metrics": {
      "activePrograms": 1,
      "activeCourses": 3,
      "inProgressCourses": 2,
      "completedCourses": 1,
      "overallProgress": 65,
      "attendancePercent": 90,
      "attendedSessions": 9,
      "scheduledSessions": 10
    },
    "continueLearning": {
      "courseId": "uuid",
      "courseTitle": "...",
      "thumbnail": "https://...",
      "programName": "...",
      "progressPercent": 50,
      "completedLessons": 4,
      "totalLessons": 8,
      "lastAccessedLabel": "Last accessed today, 2:15 PM"
    },
    "upcomingClasses": [
      {
        "id": "uuid",
        "title": "...",
        "courseId": "uuid",
        "courseTitle": "...",
        "instructor": "...",
        "scheduledAt": "iso-datetime",
        "status": "scheduled | live",
        "badge": "LIVE NOW | STARTING SOON | UPCOMING",
        "dateLabel": "Today | Tomorrow | Oct 12",
        "timeLabel": "2:00 PM"
      }
    ],
    "assignments": [
      {
        "id": "uuid",
        "title": "...",
        "courseId": "uuid",
        "courseTitle": "...",
        "dueDate": "iso-datetime | null",
        "isOverdue": false
      }
    ],
    "programProgress": {
      "programName": "...",
      "period": null,
      "overallPercent": 65,
      "attendancePercent": 90,
      "activeCourses": 2,
      "programCourseCount": 5
    },
    "quizNotice": {
      "id": "uuid",
      "title": "...",
      "description": "...",
      "courseId": "uuid",
      "courseTitle": "..."
    },
    "certificates": {
      "earnedCount": 1,
      "recent": [
        {
          "id": "uuid",
          "certificateNumber": "CERT-...",
          "courseId": "uuid",
          "courseTitle": "...",
          "issuedAt": "iso-datetime",
          "verifyUrl": "..."
        }
      ]
    }
  }
  ```

#### `GET /api/v1/student/program/active/`
Aggregate academic progression feed for the student's active program (`StudentActiveProgramView`).
- **Response (`200 OK`)**: Returns `{ pretitle, title, statusBadge, subtitle, progress: {overallPercent, attendancePercent, currentAverage, activeCoursesCount, nextMilestoneTitle, nextMilestoneDesc}, progression: {year, semesters, futureYears}, upcomingAssessments: [{id, dateBadge, title, details}], teachers: [{id, name, initials, course, officeHours, avatarUrl, ...}] }`.

---

## 5. Courses, Programs, Lessons, Reviews & Analytics (`/api/v1/courses/`)

### 5.1 Programs (`/api/v1/courses/programs/` & `/api/v1/courses/internal/programs/`)

`ProgramViewSet` (`ModelViewSet`).
- **Permissions**: `AllowAny` for `list`/`retrieve` (returns `is_active=True` unless admin); `AdminOnly` for `create`/`update`/`partial_update`/`destroy`.
- **Fields**: `id`, `name`, `nameAmharic`, `nameGeez`, `description`, `requiresAdmission`, `isActive`, `createdAt`.

---

### 5.2 Courses CRUD & Lifecycle

#### `GET /api/v1/courses/`
Paginated list of courses (`StandardPagination`).
- **Permissions**: `OptionalAuth`
  - Public/students: returns published courses (for authenticated non-admins, excludes courses the user is already actively enrolled in).
  - `?is_teacher=true`: returns courses taught by `request.user`.
  - `?is_admin=true` or `?all=true` (or authenticated admin): returns all non-deleted courses.
- **Query Params**:
  - `program` (UUID or `"all"`), `course_type` (`"short_term"` | `"long_term"` | `"all"`), `category` (`"theology"` | `"language"` | `"liturgy"` | `"history"` | `"other"` | `"all"`), `search` (matches title, titleAmharic, description, teacher name/email).
  - Admin-only filters: `status` (`"published"`, `"draft"`, `"in_review"`, `"pending"`, `"approved"`, `"archived"`, `"all"`), `is_archived`, `review_status` (`"not_submitted"`, `"in_review"`, `"approved"`), `is_published`.
- **Response (`200 OK`)**: Paginated list of `CourseResponseSerializer`:
  `id`, `program`, `programName`, `title`, `titleAmharic`, `description`, `category`, `teacher`, `teacherName`, `teacherEmail`, `teacherAvatar`, `courseType`, `isFree`, `price`, `currency` (`"ETB"` | `"USD"`), `thumbnail`, `isPublished`, `publishedAt`, `isArchived`, `archivedAt`, `reviewStatus`, `createdAt`, `updatedAt`, `students`, `lessonsCount`, `durationSeconds`, `averageRating`, `reviewCount`.

#### `POST /api/v1/courses/`
Create a course.
- **Permissions**: `IsAuthenticated`, `TeacherOrAdmin`
- **Request Body**: `program`, `teacher` (admin-only optional override), `title`, `titleAmharic`, `description`, `category`, `courseType`, `isFree`, `price`, `currency`, `thumbnail`.
- **Response (`201 Created`)**: `CourseResponseSerializer`.

#### `GET /api/v1/courses/{courseId}/`
Course detail (`CourseDetailResponseSerializer`: includes `lessons[]`, `prerequisites[]`, `isEnrolled`).
- **Permissions**: `OptionalAuth` (unpublished courses visible only to course teacher or admin).

#### `PATCH /api/v1/courses/{courseId}/` & `DELETE /api/v1/courses/{courseId}/`
Update or soft-delete a course (`TeacherOrAdmin`, must own course unless admin).

#### `POST /api/v1/courses/{courseId}/thumbnail/`
Upload course thumbnail image (JPG, PNG, or WebP; max 5MB).
- **Permissions**: `TeacherOrAdmin` (course owner/admin)
- **Throttles**: `UserUploadThrottle`
- **Content-Type**: `multipart/form-data` with field `image`.
- **Response (`200 OK`)**: `{ "thumbnail": "https://..." }`

#### Course Workflow Actions
| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `POST` | `/api/v1/courses/{courseId}/submit-review/` | `TeacherOrAdmin` | Sets `reviewStatus="in_review"`, creates/resets `ContentApproval` in moderation queue, notifies committee & admins. |
| `POST` | `/api/v1/courses/{courseId}/approve/` | `teacher` (owner), `committee`, `admin` | Transitions `reviewStatus` from `"in_review"` to `"approved"` (`isPublished` stays `false` until admin publishes). |
| `POST` | `/api/v1/courses/{courseId}/publish/` | `Admin` only | Requires `reviewStatus == "approved"` (`409` otherwise). Sets `isPublished=true`, notifies teacher. |
| `POST` | `/api/v1/courses/{courseId}/unpublish/` | `TeacherOrAdmin` | Sets `isPublished=false`. |
| `POST` | `/api/v1/courses/{courseId}/archive/` | `TeacherOrAdmin` | Sets `isArchived=true`, `isPublished=false`. |
| `POST` | `/api/v1/courses/{courseId}/restore/` | `TeacherOrAdmin` | Sets `isArchived=false`. |
| `POST` | `/api/v1/courses/{courseId}/materials/` | `TeacherOrAdmin` (owner only) | Upload raw material (`multipart/form-data`: `file`, `kind` in `"manuscript"|"recording"|"notes"|"other"`). Auto-submits course for review if `not_submitted`. Returns `201 {id, filename, contentType, size, kind, url, createdAt}`. |

---

### 5.3 Enrollments, Students, Waitlist & Prerequisites

| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `GET` | `/api/v1/courses/my/` | `StudentOnly` | Returns `{ "enrollments": [{ id, course, isActive, enrolledAt, completedLessons, totalLessons, createdAt }] }`. |
| `POST` | `/api/v1/courses/{courseId}/enroll/` | `StudentOnly` | Enrolls student (`201` created, `200` if already enrolled). |
| `DELETE` | `/api/v1/courses/{courseId}/enroll/` | `StudentOnly` | Unenrolls student (`200 { message }`). |
| `GET` | `/api/v1/courses/{courseId}/students/` | `TeacherOrAdmin` | Returns `{ "students": [{ id, student, studentName, studentEmail, studentPhone, enrolledAt, isActive }] }`. |
| `GET` | `/api/v1/courses/{courseId}/waitlist/` | `TeacherOrAdmin` | Returns `{ courseId, capacity, enrolledCount, waitlist: [{id, studentId, studentName, studentEmail, position, joinedAt, expiresAt}] }`. |
| `DELETE` | `/api/v1/courses/{courseId}/waitlist/leave/` | `StudentOnly` | Student leaves waitlist (`200 { message: "Left waitlist." }`). |
| `GET` | `/api/v1/courses/{courseId}/prerequisites/` | `OptionalAuth` | Returns `{ "prerequisites": [{ id, title, completed }] }` (`completed` is `null` if anonymous). |
| `PUT` | `/api/v1/courses/{courseId}/prerequisites/` | `TeacherOrAdmin` | Body: `{ "prerequisiteIds": ["uuid", ...] }`. Returns `200 { "prerequisites": [{id, title}] }` (or `422` on cycle/invalid). |

---

### 5.4 Lessons, Uploads, HLS Streaming & Progress

| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `POST` | `/api/v1/courses/{courseId}/lessons/` | `TeacherOrAdmin` | Create lesson. Body: `title`, `order` (opt), `videoUrl`, `audioUrl`, `pdfUrl`, `durationSeconds`, `isPreview`. Returns `201 LessonSerializer`. |
| `PATCH` | `/api/v1/courses/{courseId}/lessons/{lessonId}/` | `TeacherOrAdmin` | Partial update lesson. |
| `DELETE` | `/api/v1/courses/{courseId}/lessons/{lessonId}/` | `TeacherOrAdmin` | Soft-delete lesson. |
| `PUT` | `/api/v1/courses/{courseId}/lessons/reorder/` | `TeacherOrAdmin` | Reorder all non-deleted lessons. Body: `{ "lessonIds": ["uuid1", "uuid2", ...] }`. |
| `POST` | `/api/v1/courses/{courseId}/lessons/{lessonId}/upload/` | `TeacherOrAdmin` | `UserUploadThrottle`. `multipart/form-data` with `file` (`video/*`, `audio/*`, or `application/pdf`). Videos trigger async HLS transcoding. Returns `{ field, url, fileName, contentType, size }`. |
| `GET` | `/api/v1/courses/{courseId}/lessons/{lessonId}/hls/{filename}` | `AllowAny` | Streams HLS manifest (`.m3u8`) and segments (`.ts`) with CORS headers (`*`) and 24h cache. |
| `PATCH` | `/api/v1/courses/{courseId}/lessons/{lessonId}/progress/` | `StudentOnly` | Update watch position / completion. Body: `{ "watchPosition": 120, "completed": false, "synced": true }`. |
| `POST` | `/api/v1/courses/{courseId}/lessons/{lessonId}/complete/` | `StudentOnly` | Mark lesson completed (`200 { lessonId, completed: true }`). |
| `DELETE` | `/api/v1/courses/{courseId}/lessons/{lessonId}/complete/` | `StudentOnly` | Mark lesson incomplete (`200 { lessonId, completed: false }`). |

---

### 5.5 Reviews & Moderation

| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `GET` | `/api/v1/courses/{courseId}/reviews/list/` | `AllowAny` | Query: `page`, `page_size`. Returns `{ data: [...], meta: { total, averageRating, ratingDistribution }, pagination: { page, limit, totalPages } }`. |
| `POST` | `/api/v1/courses/{courseId}/reviews/` | `StudentOnly` | Create or update student's review. Body: `{ "rating": 1..5, "body": "..." (max 2000 chars) }`. Returns `201` (new) or `200` (updated). |
| `GET` | `/api/v1/courses/{courseId}/reviews/me/` | `StudentOnly` | Get student's own review for course. |
| `DELETE` | `/api/v1/courses/{courseId}/reviews/me/` | `StudentOnly` | Delete student's own review (`204`). |
| `GET` | `/api/v1/courses/admin/reviews/` | `IsAdmin` | Query: `flagged=true|false`. Paginated `{ flaggedOnly, total, reviews, count }`. |
| `PATCH` | `/api/v1/courses/admin/reviews/{reviewId}/flag/` | `IsAdmin` | Body: `{ "isFlagged": true|false }`. |

---

### 5.6 Full-Text Search (Meilisearch)

- **`GET /api/v1/courses/search/`** (`OptionalAuth`)
  - Query: `q` (search string), `page` (1), `page_size` (20), `is_free` (`true|false`).
  - Response: `{ "query": "...", "total": 10, "page": 1, "pageSize": 20, "courses": [...] }`.
- **`GET /api/v1/courses/lessons/search/`** (`OptionalAuth`)
  - Query: `q`, `page` (1), `page_size` (20), `course_id` (UUID).
  - Response: `{ "query": "...", "total": 10, "page": 1, "pageSize": 20, "lessons": [...] }`.

---

### 5.7 Teacher & Admin Analytics (Courses App)

| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `GET` | `/api/v1/courses/teacher_analytics/` | `TeacherOrAdmin` | Teacher KPIs: `activeCourses`, `totalStudents`, `totalRevenue`, `averageRating`, deltas, `activeLearners`, `courseCompletion`, `pendingReviews`, `revenueByMonth`, `studentGrowth`, `engagementByWeek`, `courseCompletionBreakdown`, `lessonDropoff`. |
| `GET` | `/api/v1/courses/teacher_students/` | `TeacherOrAdmin` | List distinct active students across caller's courses (`[{id, firstName, lastName, email, progress, lastActive}]`). |
| `GET` | `/api/v1/courses/teacher_students/{studentId}/` | `TeacherOrAdmin` | Per-student breakdown across teacher's courses (`courses[]`, `overallProgress`, `grades: {quiz, assignment, audio, fekad}`, `mastery`, `recentActivity[]`). |
| `GET` | `/api/v1/courses/teacher_assignments/` | `TeacherOrAdmin` | List assignments across teacher's (or all, for admin) courses (`{ "data": [{id, title, courseTitle, dueDate, submittedCount, totalStudents, status}] }`). |
| `GET` | `/api/v1/courses/admin_analytics/` | `IsAdmin` | Query: `refresh=true|false` (bypasses 10m storage cache). Returns `{ totalRevenue, revenueDelta, totalUsers, usersDelta, totalCourses, newCoursesThisMonth, pendingApprovals, pendingDueToday, revenueByMonth, workflowQueue, storage, referrals }`. |

---

### 5.8 Internal Endpoints (Sync Markers, Spaced Repetition & Insights)

Mounted under `/api/v1/courses/internal/`:
- **`/api/v1/courses/internal/lessons/`** (`LessonViewSet`):
  - Standard CRUD (`IsTeacher` for writes, `IsAuthenticated` for reads; filter `?course=`, order `?ordering=order`).
  - `GET /api/v1/courses/internal/lessons/{id}/sync_data/` -> `AudioChantSyncSerializer` (`id, lesson, lessonTitle, totalDurationMs, markers: [{id, order, startTimeMs, endTimeMs, geezText, amharicText, yaredicNotation}]`).
  - `POST /api/v1/courses/internal/lessons/{id}/upload_sync_markers/` (`IsTeacher`, `UserUploadThrottle`) -> Body: `{ "totalDurationMs": 180000, "markers": [...] }`.
- **`/api/v1/courses/internal/review-items/`** (`LearningItemProgressViewSet`, `IsAuthenticated`, filter `course`, `lesson`, `item_type` in `vocabulary|reading|chant`):
  - `GET /.../due/?course=<uuid>`: Due spaced-repetition items.
  - `POST /.../initialize-lesson/`: Body `{ "lesson": "<uuid>" }` (requires active enrollment). Creates SM-2 items from lesson sync markers.
  - `POST /.../{id}/review/`: Body `{ "quality": 0..5 }`. Updates SM-2 schedule (`easeFactor`, `intervalDays`, `repetitions`, `lapses`, `masteryScore`, `nextReviewAt`).
- **`/api/v1/courses/internal/progress-insights/`** (`StudentProgressInsightViewSet`, `IsAuthenticated`, filter `student`, `course`, `category`, `is_resolved`):
  - `POST /.../refresh/`: Body `{ "course": "<uuid>", "student": "<uuid (teacher/admin opt)>" }`. Recomputes weakness predictions (`vocabulary`, `reading`, `chant`, `engagement`).

---

## 6. Assignments (`/api/v1/courses/{courseId}/assignments/`)

All endpoints require `IsAuthenticated`.

| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `GET` | `/api/v1/courses/{courseId}/assignments/` | `IsAuthenticated` | Teachers/admins see all; students see `PUBLISHED` only. Returns `{ "data": [AssignmentSerializer...] }`. |
| `POST` | `/api/v1/courses/{courseId}/assignments/` | `Teacher` / `Admin` | Create assignment (`DRAFT`). Body: `title`, `description`, `dueDate` (opt), `maxScore` (default 100), `allowedTypes` (`string[]`), `maxFileSizeMb` (default 10). |
| `GET` | `/api/v1/courses/{courseId}/assignments/{assignmentId}/` | `IsAuthenticated` | Assignment detail. |
| `PATCH` | `/api/v1/courses/{courseId}/assignments/{assignmentId}/` | `Teacher` / `Admin` | Update assignment. |
| `DELETE` | `/api/v1/courses/{courseId}/assignments/{assignmentId}/` | `Teacher` / `Admin` | Soft-delete assignment. |
| `POST` | `/api/v1/courses/{courseId}/assignments/{assignmentId}/publish/` | `Teacher` / `Admin` | Publish assignment (`status -> "PUBLISHED"`). |
| `POST` | `/api/v1/courses/{courseId}/assignments/{assignmentId}/submit/` | `IsStudent` | Supports `multipart/form-data` or JSON. Fields: `text_body` (or `textBody` in JSON) and/or `file` (at least one required). Returns `201` (`409` if already submitted). |
| `GET` | `/api/v1/courses/{courseId}/assignments/{assignmentId}/submissions/` | `Teacher` / `Admin` | List all student submissions (`{ "data": [AssignmentSubmissionSerializer...] }`). |
| `GET` | `/api/v1/courses/{courseId}/assignments/{assignmentId}/submissions/my/` | `IsStudent` | Student's own submission (`StudentSubmissionDetailSerializer`). |
| `POST` | `/api/v1/courses/{courseId}/assignments/{assignmentId}/submissions/{submissionId}/grade/` | `Teacher` / `Admin` | Body: `{ "score": 85.0, "feedback": "Well argued." }`. Returns `AssignmentSubmissionSerializer`. |

---

## 7. Course Forums (`/api/v1/courses/{courseId}/forums/`)

All endpoints require `IsAuthenticated` (must be enrolled student, course teacher, or admin).

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/courses/{courseId}/forums/threads/` | Paginated `ThreadSummarySerializer` (`id, courseId, title, author, isPinned, isLocked, postCount, lastActivityAt, createdAt, updatedAt`). |
| `POST` | `/api/v1/courses/{courseId}/forums/threads/` | Create thread. Body: `{ "title": "...", "body": "..." }`. Returns `201 ThreadSummarySerializer`. |
| `GET` | `/api/v1/courses/{courseId}/forums/threads/{id}/` | Thread summary + paginated `posts` (`StandardPagination`). |
| `PATCH` | `/api/v1/courses/{courseId}/forums/threads/{id}/` | Update thread `title` (author/teacher/admin). |
| `DELETE` | `/api/v1/courses/{courseId}/forums/threads/{id}/` | Delete thread. |
| `POST` | `/api/v1/courses/{courseId}/forums/threads/{id}/pin/` | Pin thread (teacher/admin). |
| `POST` | `/api/v1/courses/{courseId}/forums/threads/{id}/unpin/` | Unpin thread (teacher/admin). |
| `POST` | `/api/v1/courses/{courseId}/forums/threads/{id}/lock/` | Toggle/lock thread (teacher/admin). |
| `GET` | `/api/v1/courses/{courseId}/forums/threads/{threadId}/posts/` | Paginated posts (`ForumPostSerializer`: `id, threadId, author, body, isEdited, createdAt, updatedAt`). |
| `POST` | `/api/v1/courses/{courseId}/forums/threads/{threadId}/posts/` | Create post. Body: `{ "body": "..." }` (2–5000 chars). Returns `201`. |
| `PATCH` | `/api/v1/courses/{courseId}/forums/threads/{threadId}/posts/{id}/` | Edit post (`body`). |
| `DELETE` | `/api/v1/courses/{courseId}/forums/threads/{threadId}/posts/{id}/` | Delete post. |

---

## 8. Assessments, Quizzes & Spiritual Evaluation

### 8.1 Nested Course Quiz Endpoints (`/api/v1/courses/{courseId}/quizzes/`)

| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `GET` | `/api/v1/courses/{courseId}/quizzes/` | `IsAuthenticated` | Teachers/admins see all; enrolled students see published quizzes (correct answers stripped). |
| `POST` | `/api/v1/courses/{courseId}/quizzes/` | `TeacherOrAdmin` | Create quiz with optional inline `questions[]`. Body: `lesson` (UUID), `title`, `description`, `timeLimitMinutes` (default 30), `passingScore` (default 60), `maxAttempts` (default 3), `randomizeOrder`, `questions: [{text, questionType ("mcq"|"true_false"|"short"), choices: [{text, isCorrect}]}]`. |
| `GET` | `/api/v1/courses/{courseId}/quizzes/{quizId}/` | `IsAuthenticated` | Quiz detail. |
| `PATCH` | `/api/v1/courses/{courseId}/quizzes/{quizId}/` | `TeacherOrAdmin` | Update quiz (including questions). |
| `DELETE` | `/api/v1/courses/{courseId}/quizzes/{quizId}/` | `TeacherOrAdmin` | Soft-delete quiz. |
| `POST` | `/api/v1/courses/{courseId}/quizzes/{quizId}/publish/` | `TeacherOrAdmin` | Publish quiz. |
| `POST` | `/api/v1/courses/{courseId}/quizzes/{quizId}/unpublish/` | `TeacherOrAdmin` | Unpublish quiz. |
| `POST` | `/api/v1/courses/{courseId}/quizzes/{quizId}/attempts` | `StudentOnly` | **Note: no trailing slash in `course_urls.py`**. Starts an attempt (`201 StartAttemptSerializer`), or `409` if an active attempt exists, `403` if max attempts reached or not enrolled. |
| `GET` | `/api/v1/courses/{courseId}/quizzes/{quizId}/attempts/current/` | `StudentOnly` | Get active unsubmitted attempt (`404` if none, `400` if expired). |
| `POST` | `/api/v1/courses/{courseId}/quizzes/{quizId}/attempts/current/submit/` | `StudentOnly` | Submit answers (2-min grace period after `expiresAt`). Body: `{ "answers": [{ "questionId": "uuid", "selectedChoiceId": "uuid|null", "textResponse": "..." }] }`. Auto-grades and triggers certificate check if passed. Returns `{ id, score, passed, submittedAt }`. |
| `GET` | `/api/v1/courses/{courseId}/quizzes/{quizId}/attempts/` | `IsAuthenticated` | Paginated attempts (teachers/admins see all for course; students see own). |
| `GET` | `/api/v1/courses/{courseId}/quizzes/{quizId}/attempts/{attemptId}/` | `IsAuthenticated` | Single attempt detail. |

### 8.2 Top-Level Assessments Endpoints (`/api/v1/assessments/`)

| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `GET` | `/api/v1/assessments/teacher-quizzes/` | `Teacher` (approved) / `Admin` | Summary list across courses: `{ "data": [{id, title, courseId, courseTitle, lessonId, lessonTitle, questionCount, durationMinutes, attemptsCount, status}] }`. |
| `GET` | `/api/v1/assessments/quizzes/` (`/{id}/`) | `IsAuthenticated` | Read-only quiz ViewSet (filter `?lesson=<uuid>`). |
| `GET` | `/api/v1/assessments/questions/` (`/{id}/`) | `IsAuthenticated` | Read-only questions (filter `?quiz=<uuid>`). |
| `GET` | `/api/v1/assessments/choices/` (`/{id}/`) | `IsAuthenticated` | Read-only choices (filter `?question=<uuid>`). |
| `CRUD` | `/api/v1/assessments/responses/` | `IsAuthenticated` | `QuestionResponse` ViewSet (filter `?attempt=<uuid>&question=<uuid>`). |
| `POST` | `/api/v1/assessments/attempts/start/{quizId}/` | `IsAuthenticated` | Top-level start attempt. |
| `GET` | `/api/v1/assessments/attempts/current/{quizId}/` | `IsAuthenticated` | Top-level get current attempt. |
| `POST` | `/api/v1/assessments/attempts/current/{quizId}/submit/` | `IsAuthenticated` | Top-level submit attempt. |
| `CRUD` | `/api/v1/assessments/spiritual-evaluation/` | `IsTeacherOrAdmin` (approved teacher/admin) | Fekad evaluations gating certificates. Filter: `?student=<uuid>&course=<uuid>&is_approved=true|false`. Create/update via `POST` (`update_or_create` on `student` + `course`) with `{ "student": "uuid", "course": "uuid", "isApproved": true, "feedback": "..." }`. |

---

## 9. Audio Assignments, Submissions & Feedback (`/api/v1/audio/`)

| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `GET` | `/api/v1/audio/assignments/` (`/{id}/`) | `IsAuthenticated` | Read-only list/detail scoped to caller's courses. Filter `?lesson=<uuid>`. Fields: `id, lesson, lessonTitle, title, instructions, maxDurationSeconds, dueDate, createdAt`. |
| `GET` | `/api/v1/audio/submissions/` (`/{id}/`) | `IsAuthenticated` | Teachers/admins see all; students see own. Filters (`AudioSubmissionFilterSet`): `?assignment=<uuid>&status=pending|uploaded|under_review|graded|rejected`. |
| `POST` | `/api/v1/audio/submissions/` | `IsAuthenticated` | Submit audio (`multipart/form-data`: `assignment`, `audio_file`, `offline_created_at`, `attempts`). Requires active enrollment or course ownership. Triggers async `process_audio_submission`. |
| `CRUD` | `/api/v1/audio/feedback/` | `IsApprovedTeacherOrAdmin` | Teacher audio feedback scoped to own courses. Filter `?submission=<uuid>&teacher=<uuid>`. Fields: `id, submission, teacher, teacherName, feedbackAudioFile, grade (0..100), notes, createdAt`. Creating triggers `send_feedback_notification`. |

---

## 10. Cohorts & Cohort Live Sessions (`/api/v1/cohorts/`)

All endpoints require `IsAuthenticated`. Note `lookup_field = "id"`.

### 10.1 Cohorts (`/api/v1/cohorts/cohorts/`)
- `GET /api/v1/cohorts/cohorts/` — Paginated list (staff sees all; users see enrolled or taught cohorts).
- `POST /api/v1/cohorts/cohorts/` — Teacher/staff only. Fields: `name`, `nameAmharic`, `course`, `teacher`, `maxStudents`, `startsAt`, `endsAt`.
- `GET/PUT/PATCH/DELETE /api/v1/cohorts/cohorts/{id}/`
- `POST /api/v1/cohorts/cohorts/{id}/cancel/` — Teacher/staff. Body: `{ "reason": "..." }`.
- `GET /api/v1/cohorts/cohorts/{id}/upcoming_sessions/` — Upcoming `LiveSession` list.
- `GET /api/v1/cohorts/cohorts/{id}/enrollments/` — Teacher/staff. Active cohort enrollments.

### 10.2 Cohort Live Sessions (`/api/v1/cohorts/sessions/`)
- `GET/POST /api/v1/cohorts/sessions/` & `GET/PUT/PATCH/DELETE /api/v1/cohorts/sessions/{id}/`
  - Fields: `cohort`, `title`, `titleAmharic`, `description`, `scheduledAt`, `joinLink` (must be `https://`), `platform` (`"GOOGLE_MEET" | "ZOOM" | "JITSI" | "MICROSOFT_TEAMS" | "OTHER"`), `durationMinutes`, `recordingLink`, `isCancelled`, `attendees[]`.
  - Updating `scheduledAt` automatically reschedules reminders.
- `POST /api/v1/cohorts/sessions/{id}/cancel/` — Body: `{ "reason": "..." }`.
- `GET /api/v1/cohorts/sessions/{id}/reminders/` — List `SessionReminder` records.
- `PATCH /api/v1/cohorts/sessions/{id}/recording/` — Teacher/staff, only after `scheduledAt <= now` (`422` if before end). Body: `{ "recordingLink": "https://..." }`.

### 10.3 Cohort Enrollments (`/api/v1/cohorts/enrollments/`)
- `GET /api/v1/cohorts/enrollments/` (and `/{id}/`)
- `POST /api/v1/cohorts/enrollments/enroll/` — Body: `{ "cohortId": "uuid" }` (`201`).
- `POST /api/v1/cohorts/enrollments/unenroll/` — Body: `{ "cohortId": "uuid" }`.
- `GET /api/v1/cohorts/enrollments/my_enrollments/` — Current user's active cohort enrollments.
- `GET /api/v1/cohorts/enrollments/my_upcoming_sessions/` — Upcoming sessions across user's enrolled cohorts.

---

## 11. Virtual Gubae Live Classes & WebSocket

### 11.1 REST Endpoints (`/api/v1/virtual-gubae/`)

All require `IsAuthenticated`.

- **Sessions (`/api/v1/virtual-gubae/sessions/`)**:
  - `GET /api/v1/virtual-gubae/sessions/` — Filters: `?course=<uuid>&status=scheduled|live|completed|cancelled`, search `?q=` (`title`, `description`), order `?ordering=scheduled_at`. Scoped to admin, teacher (hosted or enrolled), or student (actively enrolled).
  - `POST /api/v1/virtual-gubae/sessions/` — Create live session (`teacher` auto-set to `request.user`). Fields: `course`, `title`, `description`, `scheduledAt`, `status`, `hlsStreamUrl`. Returns `LiveSessionSerializer` (includes `ethiopianScheduledAt`, `webrtcRoomId`, `attendees`).
  - `GET/PUT/PATCH/DELETE /api/v1/virtual-gubae/sessions/{id}/` — Edit/delete restricted to hosting teacher or admin (`403` otherwise).
  - `GET /api/v1/virtual-gubae/sessions/{id}/join_token/` — Issues a LiveKit JWT token (`canPublish=true, roomAdmin=true` for host/admin; `canPublish=false, canSubscribe=true` for students) and records `SessionAttendance` for students.
    - **Response (`200 OK`)**: `{ "token": "<livekit_jwt>", "url": "<LIVEKIT_URL>", "roomName": "...", "identity": "user_<uuid>", "isTeacher": false }`.

- **Live Q&A (`/api/v1/virtual-gubae/questions/`)**:
  - `GET/POST /api/v1/virtual-gubae/questions/` & `/{id}/` — Filter `?session=<uuid>&status=pending|answering|answered|rejected`, order `?ordering=created_at|upvotes`. Create body: `{ "session": "uuid", "text": "..." }`.
  - `POST /api/v1/virtual-gubae/questions/{id}/upvote/` — Increments upvotes (`{ "status": "upvoted", "upvotes": 5 }`).

### 11.2 WebSocket Endpoint (`/api/v1/fastapi/virtual-gubae/ws/{room_id}`)

- **URL**: `ws(s)://<host>/api/v1/fastapi/virtual-gubae/ws/{room_id}?token=<jwt_access_token>`
- **Behavior**: Broadcasts JSON payloads across pods via Redis pub/sub (`room:{room_id}`):
  - **System join/leave**: `{"type": "system", "message": "<name> joined/left the session.", "user_id": "<uuid>"}`
  - **Client -> Broadcast**: Any JSON object sent by a client has `sender_id` and `sender_name` attached (if missing) and is broadcast to the room.

---

## 12. Admissions & Supporting Documents (`/api/v1/admissions/`)

All endpoints require `IsAuthenticated` + `IsStudent`.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/admissions/apply/` | Submit a new student application (`201 ApplicationSerializer`, `409` on conflict). |
| `GET` | `/api/v1/admissions/my/` | Retrieve current student's application & `documents[]` (`404` if none). |
| `POST` | `/api/v1/admissions/{applicationId}/documents/` | `UserUploadThrottle`. `multipart/form-data`: `file` and `type` (`"NATIONAL_ID" | "BAPTISM_CERTIFICATE" | "TRANSCRIPT" | "PHOTO" | "OTHER"`). Returns `201 DocumentSerializer` (`413` if too large, `415` if unsupported type). |
| `DELETE` | `/api/v1/admissions/{applicationId}/documents/{documentId}/` | Delete uploaded document (`204 No Content`). |

---

## 13. Certificates (`/api/v1/certificates/`)

### Student Endpoints
- `GET /api/v1/certificates/my/` (`IsAuthenticated`) — Lists student's `ISSUED` certificates: `{ "data": [{ id, certificateNumber, status, issuedAt, course: {id, title}, verifyUrl }] }`.
- `GET /api/v1/certificates/my/{certificateId}/` (`IsAuthenticated`) — Certificate detail (`404` if missing or `REVOKED`), includes `qrCodeUrl`.
- `GET /api/v1/certificates/my/{certificateId}/download/` (`IsAuthenticated`) — Downloads certificate PDF (`410 Gone` if `REVOKED`, `404` if still generating). On S3/R2 returns `{"downloadUrl": "<presigned_url>"}`; on local storage streams `application/pdf` attachment.

### Admin / Teacher Endpoints
- `GET /api/v1/certificates/certificates/` (`/{id}/`) (`IsAuthenticated`) — Admin sees all; teacher sees own courses; student sees own. Filters: `?is_revoked=true|false&course=<uuid>&issued_after=...&issued_before=...`.
- `POST /api/v1/certificates/certificates/generate/` (`IsTeacherOrAdmin`) — Body: `{ "studentId": "uuid", "courseId": "uuid" }`. Returns `201 CertificateSerializer`.
- `POST /api/v1/certificates/certificates/{id}/revoke/` (`IsTeacherOrAdmin`) — Body: `{ "reason": "..." }`. Revokes certificate.
- `CRUD /api/v1/certificates/templates/` (`IsAdmin`) — `CertificateTemplate` ViewSet (`id, course, templateFileUrl, fields, createdAt`).

---

## 14. Payments, Donations, Sponsorships & Gateways (`/api/v1/payments/`)

### 14.1 Plans, Payments & Subscriptions

| Method | Endpoint | Permissions | Description |
|---|---|---|---|
| `GET` | `/api/v1/payments/plans/` (`/{id}/`) | `AllowAny` | List/retrieve `PaymentPlan` (`id, course, name, amount, currency, interval ("one_time"|"monthly"|"yearly"), createdAt`). |
| `GET` | `/api/v1/payments/payments/` (`/{id}/`) | `IsAuthenticated` | Admin sees all; users see own. Filters: `?status=pending|completed|failed|refunded&provider=chapa|telebirr|paypal&purpose=course|subscription|donation|sponsorship&completed_after=...&completed_before=...`. |
| `POST` | `/api/v1/payments/payments/initiate/` | `IsAuthenticated` | Initiate checkout. Body: `{ "provider": "chapa|telebirr|paypal", "amount": "500.00", "currency": "ETB|USD", "courseId": "uuid (opt)", "planId": "uuid (opt)", "email": "...", "firstName": "...", "lastName": "...", "phoneNumber": "..." }`. Returns `{ success: true, paymentId, checkoutUrl, transactionId }`. |
| `POST` | `/api/v1/payments/payments/{id}/verify/` | `IsAuthenticated` | Verify payment by ID with gateway; marks completed on success. |
| `POST` | `/api/v1/payments/payments/verify_ref/` | `IsAuthenticated` | Client return-page verification. Body: `{ "paymentId": "uuid" }` or `{ "txRef": "..." }`. Returns `{ success, status, paymentId, courseId }`. |
| `POST` | `/api/v1/payments/payments/callback/` | `AllowAny` | Chapa server-to-server webhook. Body: `{ "ref": "..." }` or `{ "tx_ref": "..." }`. |
| `GET` | `/api/v1/payments/payments/revenue/` | `IsAdmin` | Revenue summary aggregated by `purpose` and `currency`. |
| `CRUD` | `/api/v1/payments/subscriptions/` | `IsAuthenticated` | Subscriptions (filter `?plan=<uuid>&is_active=true|false`). |

### 14.2 Donations & Student Sponsorships

- **Donation Campaigns (`/api/v1/payments/donation-campaigns/`)**:
  - `GET` (`AllowAny`, active only for non-admins; filter `?purpose=gubae_house|student_support|general&is_active=...`).
  - `POST/PUT/PATCH/DELETE` (`IsAdmin`).
- **Donations (`/api/v1/payments/donations/`)**:
  - `POST` (`AllowAny`) — Create donation + initiate payment checkout. Body: `campaign` (opt UUID), `donorName`, `donorEmail`, `donorCountry`, `purpose`, `amount`, `currency`, `provider`, `interval` (`one_time|monthly|yearly`), `message`, `isAnonymous`. Returns `201 { donation, paymentId, checkoutUrl, transactionId, success }`.
  - `GET` (`IsAuthenticated`) — Admin sees all; users see own. Filters: `purpose`, `status`, `provider`, `interval`.
- **Student Sponsorships (`/api/v1/payments/sponsorships/`)**:
  - `POST` (`AllowAny`) — Create sponsorship + initiate checkout. Body: `student` (student UUID), `sponsorName`, `sponsorEmail`, `sponsorCountry`, `amount`, `currency`, `provider`, `interval` (`monthly|yearly`), `notes`. Returns `201 { sponsorship, paymentId, checkoutUrl, transactionId, success }`.
  - `GET` (`IsAuthenticated`) — Admin sees all; teachers see sponsorships for their students; sponsors see own. Filters: `student`, `status`, `provider`, `interval`.

### 14.3 Fee Schedules & Payment Gateway Configs

- **Course Fee Schedules**:
  - `GET /api/v1/courses/{courseId}/fees/` (`IsAuthenticated`) — List fee schedules for course (`id, course, amount (santim/cents), currency, displayAmount, dueDate, isActive, createdAt`).
  - `POST /api/v1/courses/{courseId}/fees/` (`Teacher` owner or `Admin`) — Deactivates previous active schedule and creates new one.
  - `PATCH/DELETE /api/v1/courses/{courseId}/fees/{pk}/` (`Teacher` owner or `Admin`) — Update or deactivate (`204`).
  - Also registered via router at `/api/v1/payments/feeschedules/`.
- **Payment Gateway Config (`/api/v1/payments/gateways/`)**:
  - `GET` (`AllowAny`), `PATCH` (`AllowAny`), `POST /api/v1/payments/gateways/{id}/test_webhook/` (`AllowAny`), `POST/DELETE` (`IsAuthenticated`).
  - Fields: `id, name, provider ("chapa"|"telebirr"|"cbe_birr"), supportedCurrencies, isEnabled, mode, webhookStatus, lastSync`.

---

## 15. Notifications, Contact & WebSocket

### 15.1 Notifications (`/api/v1/notifications/`)

All endpoints require `IsAuthenticated`.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/notifications/` | Paginated notifications. Query: `scope=all|system` (admin only), `channel=ALL|IN_APP|EMAIL|SMS|PUSH|BOTH`, `read=true|false`, `search=<text>`, `page`, `page_size`. Response: `{ "data": [...], "unreadCount": 3, "count": 10 }`. |
| `POST` | `/api/v1/notifications/` | Create notification for current user and publish to WebSocket. |
| `GET` | `/api/v1/notifications/{id}/` | Retrieve notification (owner or admin). |
| `DELETE` | `/api/v1/notifications/{id}/` | Delete notification (owner or admin). |
| `GET` | `/api/v1/notifications/unread-count/` | `{ "count": 3 }`. |
| `POST` | `/api/v1/notifications/{id}/read/` | Mark single notification as read. |
| `POST` | `/api/v1/notifications/read-all/` | Mark all notifications as read (`{ "detail": "...", "count": 5 }`). |
| `POST` | `/api/v1/notifications/broadcast/` | **Admin only**. Body: `{ "title": "...", "body": "...", "channel": "IN_APP|EMAIL|SMS|PUSH|BOTH", "audience": "everyone|all_students|all_teachers|all_admins", "idempotencyKey": "..." (60s deduplication) }`. Returns `201 { detail, recipientCount, audience, channel }`. |
| `GET` | `/api/v1/notifications/stats/` | Delivery statistics: `{ totalSent, emailDelivered, smsDelivered, pushDelivered, avgOpenRate }`. |
| `GET` | `/api/v1/notifications/campaigns/` | Query: `?channel=EMAIL|SMS|PUSH|IN_APP`. Returns `{ "success": true, "data": [...] }`. |

### 15.2 Notifications WebSocket (`/api/v1/fastapi/notifications/ws`)

- **URL**: `ws(s)://<host>/api/v1/fastapi/notifications/ws?token=<jwt_access_token>`
- **On Connect**: Server immediately sends `{"type": "unread_count", "count": <int>}`.
- **Client -> Server**: `{"type": "ping"}` -> Server replies `{"type": "pong"}`.
- **Server -> Client**: Real-time events published to `notifications:user:{user_id}` (e.g. `notification`, unread messaging badges).

### 15.3 Public Contact Inquiry (`/api/v1/contact/`)

- **`POST /api/v1/contact/`** (`AllowAny`)
  - Body: `{ "fullName": "...", "email": "...", "subject": "...", "message": "..." }`.
  - Dispatches formatted email to `SUPPORT_EMAIL` (`supportgubaye@gmail.com`).
  - Response (`200 OK`): `{ "success": true, "message": "Your message has been delivered to ..." }`.

---

## 16. Messaging & Presence (REST + WebSocket)

### 16.1 REST Endpoints (`/api/v1/messaging/`)

All require `IsAuthenticated`. Messages are AES-encrypted at rest (`EncryptedTextField`). Messaging is allowed between teachers (`teacher <-> teacher`) and between teachers/instructors and their enrolled students (via course or cohort).

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/messaging/` | List user's conversations (`[{ id, otherParticipant, lastMessage, unreadCount, createdAt, updatedAt }]`). |
| `POST` | `/api/v1/messaging/` | Start or reuse 1-to-1 conversation. Body: `{ "participantIds": ["uuid"] }`. Returns `200` (existing) or `201` (new) `ConversationDetailSerializer`, or `403` if not allowed to message target. |
| `GET` | `/api/v1/messaging/contacts/` | List all users the caller is permitted to message (`[{ id, firstName, lastName, email, role, profilePicture }]`). |
| `GET` | `/api/v1/messaging/{id}/messages/` | Query: `limit` (50), `offset` (0). Returns `{ "messages": [MessageSerializer...], "total": 120, "hasMore": true }`. `fileUrl` is freshly presigned on read. |
| `POST` | `/api/v1/messaging/{id}/send_message/` | Send message. Body: `{ "content": "...", "messageType": "text|voice|photo|file", "fileUrl": "...", "fileName": "...", "fileSize": 1234, "fileType": "...", "voiceDuration": 12.5 }`. Returns `201 MessageSerializer`. |
| `PATCH` | `/api/v1/messaging/{id}/read/` | Mark conversation messages as read (`{ "status": "ok" }`). |
| `POST` | `/api/v1/messaging/upload/` | `UserUploadThrottle`. `multipart/form-data` with `file`. Returns `201 { "url": "<storage_key>", "previousUrl": "<presigned_url>", "fileName": "...", "fileSize": 123, "fileType": "..." }`. |

### 16.2 Messaging WebSocket & Online Users (FastAPI)

- **WebSocket URL**: `ws(s)://<host>/api/v1/fastapi/messaging/ws/{conversation_id}?token=<jwt_access_token>`
  - Verifies user is a `ConversationParticipant` (`4003` otherwise).
  - **Client -> Server**:
    - Send message: `{"type": "message", "content": "...", "message_type": "text", "file_url": "", "file_name": "", "file_size": null, "file_type": "", "voice_duration": null}`
    - Typing: `{"type": "typing", "is_typing": true}`
    - Mark read: `{"type": "read"}`
  - **Server -> Client**:
    - `{"type": "presence", "user_id": "...", "online": true|false}`
    - `{"type": "message", "id": "...", "conversation": "...", "sender": {...}, "messageType": "...", "content": "...", "fileUrl": "...", "isRead": false, "createdAt": "..."}`
    - `{"type": "typing", "user_id": "...", "isTyping": true|false}`
    - `{"type": "read", "user_id": "..."}`
- **Online Users REST Endpoint**:
  - `GET /api/v1/fastapi/messaging/online` -> `{ "online": ["user_uuid_1", ...] }`.

---

## 17. Moderation / Gemgami Portal (`/api/v1/moderation/`)

All endpoints require `IsAuthenticated` and `role in ("committee", "admin")` (`IsCommitteeOrAdmin`), except `queue` `create`/`list`/`retrieve` (authenticated users can create/list their own submissions).

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/moderation/dashboard/` | Gemgami overview: `{ greeting, stats: {pendingReviews, submittedToday, underReview, liveClassRequests, teacherRequests}, todaySubmissions, liveClassRequests }`. |
| `GET` | `/api/v1/moderation/badges/` | Sidebar counts: `{ reviewQueue, liveClasses, discussions, teacherVerification, notifications }`. |
| `GET` | `/api/v1/moderation/queue/` | Paginated `ContentApproval` items. Query: `status=pending|under_review|approved|rejected|all`, `type=course|lesson|module|assignment|quiz|manuscript|all`, `search=<text>`, `ordering=-created_at`. |
| `POST` | `/api/v1/moderation/queue/` | Submit item for approval (`contentType`, `objectId`, `isUrgent`). |
| `GET` | `/api/v1/moderation/queue/{id}/` | Retrieve moderation item. |
| `GET` | `/api/v1/moderation/queue/counts/` | Tab counts: `{ all, course, lesson, module, assignment, quiz, manuscript }`. |
| `POST` | `/api/v1/moderation/queue/{id}/start_review/` | Claim item (`pending -> under_review`). Blocks self-review (`403`). |
| `POST` | `/api/v1/moderation/queue/{id}/review/` | Final decision. Body: `{ "status": "approved|rejected", "reviewNotes": "..." }` (`reviewNotes` required when rejecting). Approval generates SHA-256 `digitalSignature`. Blocks self-review (`403`). |
| `GET` | `/api/v1/moderation/teachers/` | List teachers awaiting accreditation (`teacher_approval_requested_at != null` and `is_approved_teacher == false`). |
| `POST` | `/api/v1/moderation/teachers/{id}/approve/` | Approve teacher (`isApprovedTeacher = true`) + sends approval email. |
| `POST` | `/api/v1/moderation/teachers/{id}/reject/` | Reject teacher. Body: `{ "action": "reject", "rejectionReason": "..." }` (`TeacherApprovalActionSerializer`). |
| `GET` | `/api/v1/moderation/discussions/` | List forum topics for moderation. |
| `POST` | `/api/v1/moderation/discussions/{id}/action/` | Body: `{ "action": "dismiss|lock|delete", "notes": "..." }`. |

---

## 18. AI Assistant, RAG & Blueprints (`/api/v1/ai/`)

### 18.1 Approved Knowledge Base Documents (`/api/v1/ai/documents/`)

- `GET /api/v1/ai/documents/` (`/{id}/`) (`IsAuthenticated`) — List/retrieve `ApprovedDocument` (`id, title, author, language, isActive, file, status ("pending"|"processing"|"completed"|"failed"), errorMessage, createdAt`).
- `POST/PUT/PATCH/DELETE /api/v1/ai/documents/` (`IsAIApproved`) — Upload PDF/TXT (max 500MB) and trigger async RAG chunking & embedding (`process_document_task`).

### 18.2 RAG Chat (`/api/v1/ai/chat/`)

Requires `IsAuthenticated` (all roles allowed). Throttled by `ChatRateThrottle` (`60/m`).

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/ai/chat/message/` | Send message to AI. Body: `{ "message": "...", "conversationId": "uuid (opt)", "agentType": "THEOLOGICAL_REASONER | GEEZ_TRANSLATOR" }`. Returns `{ conversation: ChatConversationSerializer, latestReply, citations }`. |
| `GET` | `/api/v1/ai/chat/history/` | List current user's `ChatConversation`s with nested `messages[]`. |
| `DELETE` | `/api/v1/ai/chat/{id}/delete/` | Delete a conversation (`204`). |
| `POST` | `/api/v1/ai/chat/messages/{messageId}/generate_audio/` | Generate or retrieve cached Amharic TTS audio for a message. Returns `{ "audioUrl": "https://..." }`. |

### 18.3 AI Blueprints (`/api/v1/ai/blueprints/`)

All Blueprint endpoints require `IsAuthenticated` + `IsAIApproved` (Admin or AI-approved Teacher).

| Method | Endpoint | Request Body | Response |
|---|---|---|---|
| `POST` | `/api/v1/ai/blueprints/generate_quiz/` | `{ "lessonId": "uuid", "topic": "...", "questionCount": 5, "timeLimitMinutes": 15, "passingScore": 60 }` | Draft `Quiz` + `questions[]` saved in DB. Returns `{ success, quizId, courseId, courseTitle, title, questionCount, timeLimitMinutes, passingScore, questions }`. |
| `POST` | `/api/v1/ai/blueprints/generate_lesson/` | `{ "lessonId": "uuid", "topic": "..." }` | RAG-grounded draft `LessonContent` saved in DB. Returns `{ success, lessonId, courseId, courseTitle, title, status, objective, contentEnglish, contentAmharic, contentGeez, scriptureRefs, discussionQuestions }`. |
| `POST` | `/api/v1/ai/blueprints/analyze_manuscript/` | `multipart/form-data` (`image` or `file`) OR JSON `{ "imageBase64": "..." }` | EOTC OCR + LLM philological breakdown: `{ success, manuscriptTitle, scriptStyle, geezTranscription, amharicTranslation, englishTranslation, andemtaCommentary, theologicalThemes, scriptureCrossRefs, rawExtractedText }`. |
| `POST` | `/api/v1/ai/blueprints/generate_course_pack/` | `{ "lessonId": "uuid", "topic": "...", "includeQuiz": true, "includeAssignment": true }` | 1-click draft lesson + 5-question quiz + 2 reflective assignments. Returns `{ success, lesson, quiz, assignments }`. |
| `POST` | `/api/v1/ai/blueprints/generate_lesson_audio/` | `{ "lessonId": "uuid", "text": "... (opt)", "language": "am" }` | Synthesizes audio via AddisAI TTS and updates `lesson.audio_url`. Returns `{ success, lessonId, audioUrl, audioPath }`. |
| `POST` | `/api/v1/ai/blueprints/copilot_analyze/` | `{ "recentTranscript": "...", "recentQuestions": ["..."] }` | Live class co-pilot: `{ scripturePopups, patristicSources, questionClusters }`. |

---

## 19. Spiritual Counseling (`/api/v1/counseling/`)

Encrypted private messages (`EncryptedTextField`) between students and spiritual fathers. Requires `IsAuthenticated`.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/counseling/send_message/` | Body: `{ "spiritualFatherId": <int/id>, "content": "..." }`. *(Note: `SendCounselingMessageSerializer` currently defines `spiritual_father_id` as `IntegerField`.)* Creates encrypted message and triggers `NEW_COUNSELING_MESSAGE` notification. Returns `201 CounselingMessageSerializer`. |
| `GET` | `/api/v1/counseling/inbox/` | Returns all messages where caller is `student` or `spiritual_father` (ordered `-created_at`), and marks unread messages received by `spiritual_father` as `isRead=true`. |

---

## 20. Liturgical Calendar (`/api/v1/liturgical-calendar/`)

Powered by `Kenat` (Bahire Hasab). All endpoints require `IsAuthenticated` and accept optional `?lang=amharic|english` (default `"amharic"`).

| Method | Endpoint | Query Params | Description |
|---|---|---|---|
| `GET` | `/api/v1/liturgical-calendar/` (`/{id}/`) | `lang` | Read-only active `LiturgicalRecommendation` rules. |
| `GET` | `/api/v1/liturgical-calendar/today/` | `lang` | Today's brief: `{ ethiopianDate, gregorianDate, formattedDate, formattedDateGeez, weekday, isFastingDay, weeklyFast, feasts, fastingPeriods, recommendations, bahireHasab }`. |
| `GET` | `/api/v1/liturgical-calendar/lookup/` | `lang`, and (`eth_year`, `eth_month`, `eth_day`) OR (`year`, `month`, `day`) | Daily brief for a specific Ethiopian or Gregorian date. |
| `GET` | `/api/v1/liturgical-calendar/month/` | `lang`, `eth_year` (req), `eth_month` (req) | Month grid: `{ ethiopianMonth, ethiopianYear, days: [{ ethiopianDate, gregorianDate, isFastingDay, feasts, fastingPeriods }] }`. |
| `GET` | `/api/v1/liturgical-calendar/holidays/` | `lang`, `eth_year` (req), `christian_only` (`true` default) | Christian holidays for an Ethiopian year: `{ ethiopianYear, holidays: [{ key, name, description, movable, tags, ethiopian, gregorian }] }`. |

---

## 21. Offline Sync (`/api/v1/sync/`)

All endpoints require `IsAuthenticated` and use `SyncThrottle` (`60/m`).

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/sync/batch/` | Idempotent offline batch sync. Body: `{ "items": [{ "id": "client-uuid", "type": "lesson_completed \| quiz_submitted", "payload": {...} }] }`. `lesson_completed` payload: `{ "lesson_id": "uuid" }`; `quiz_submitted` payload: `{ "quiz_id": "uuid", "submitted_at": "iso-datetime" }`. Returns `{ "results": [{ "id": "...", "status": "ok \| error", "error": "..." }] }`. |
| `GET` | `/api/v1/sync/content/` | Content deltas for enrolled courses (videos excluded). Query: `since` (ISO datetime), `course_ids` (comma-separated UUIDs), `page` (1), `limit` (50). Returns `{ items, page, total, hasNext }`. |
| `GET` | `/api/v1/sync/status/` | Progress sync summary: `{ userId, totalCourses, completedCourses, totalLessons, completedLessons, lastSync }`. |

---

## 22. Platform Settings (`/api/v1/settings/`)

Singleton configuration endpoint (`PlatformSettings`).
- **Permissions**: `IsAdminOrStaff` (`role` in `("admin", "committee", "admission")`, or `is_staff`, or `is_superuser`).
- **Methods**: `GET`, `PATCH`, `POST` on `/api/v1/settings/`
- **Payload Shape** (both `GET` response and `PATCH`/`POST` request body):
  ```json
  {
    "organization": {
      "instituteName": "...",
      "instituteNameAmharic": "...",
      "dioceseAffiliation": "...",
      "contactEmail": "...",
      "contactPhone": "...",
      "address": "...",
      "timezone": "Africa/Addis_Ababa"
    },
    "storage": {
      "provider": "Wasabi | AWS S3 | MinIO | Local Storage",
      "bucketName": "...",
      "region": "...",
      "cdnEndpoint": "...",
      "maxUploadSizeMb": 500,
      "backupRetentionDays": 30
    },
    "branding": {
      "portalTitle": "...",
      "primaryColor": "#30402C",
      "goldAccentColor": "#D9A441",
      "backgroundColor": "#f8f7f0",
      "customCssEnabled": false
    },
    "integrations": {
      "chapaPublicKey": "...",
      "chapaWebhookEnabled": true,
      "livekitHost": "...",
      "meilisearchHost": "...",
      "smtpServer": "...",
      "smtpPort": 587
    },
    "certificates": {
      "signatoryOneName": "...",
      "signatoryOneTitle": "...",
      "signatoryTwoName": "...",
      "signatoryTwoTitle": "...",
      "includeQrValidation": true,
      "certificateWatermarkText": "..."
    },
    "security": {
      "displayName": "...",
      "defaultLanguage": "am",
      "adminEmail": "...",
      "timezone": "Africa/Addis_Ababa",
      "enablePlatformProtection": true
    },
    "languages": {
      "defaultPlatformLanguage": "am"
    }
  }
  ```
