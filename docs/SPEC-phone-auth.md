# Spec: Phone Authentication

## Objective
Add phone number + OTP-based login and make phone number required during registration.

## Current State (Backend)
- User model has `phone` field (nullable, Ethiopian format `+251[79]xxxxxxxx`)
- `OTPVerification` model exists with `otp_send` / `otp_verify` endpoints
- AfroMessage SMS provider is integrated (console in dev)
- Registration accepts optional `phone` — auto-sends phone OTP if provided

## What's Missing
- **Backend:** Dedicated phone-login endpoint (send OTP → verify OTP → return tokens)
- **Frontend:** Phone field in signup form, phone login page, phone OTP verification page

## Scope

### Module 1: Backend Phone Login
- `POST /api/v1/auth/phone/send/` — accepts `{ phone }`, sends 6-digit OTP, returns `{ session_id }`
- `POST /api/v1/auth/phone/verify/` — accepts `{ session_id, otp_code }`, returns `{ user, access, refresh }`
- Phone must be Ethiopian format `+251[79]xxxxxxxx`
- Rate limited: 5/hr per phone

### Module 2: Registration — Phone Required
- Make `phone` required in `UserRegistrationSerializer`
- Frontend signup form adds phone input with country code prefix

### Module 3: Frontend Phone Auth UI
- `/login` page: add "Login with Phone" option
- `/login/phone` page: phone input → send OTP → OTP input → verify → redirect
- `/signup` page: add phone field
- `/verify-phone` page (during signup): OTP input for phone verification

## Success Criteria
- User can register with phone number
- User can log in with phone + OTP (no password needed)
- Phone OTP is sent via SMS (console in dev)
- All auth flows return JWT tokens correctly
- Frontend handles all new pages with proper loading/error states
