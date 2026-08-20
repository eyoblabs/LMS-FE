# Implementation Plan: Production-Ready Messaging

## Overview
Upgrade the messaging system to production-grade with WebSocket real-time delivery, AES encryption, file/voice/photo sharing, read receipts, typing indicators, and online presence.

## Architecture Decisions
- **WebSocket via FastAPI** (same pattern as live classes)
- **Redis pub/sub** for broadcasting
- **Fernet encryption** via existing `EncryptedTextField`
- **Cloudflare R2** for file storage (already configured)
- **No video** — only voice, photos, and files
- **Package installs via `uv add`**

## Task List

### Phase 1: Backend — Core
- [ ] Task 1: Upgrade Message model — EncryptedTextField + message types (text/file/voice/photo) + file fields
- [ ] Task 2: Add file upload endpoint (voice/photo/file → R2)
- [ ] Task 3: Create FastAPI WebSocket consumer for messaging
- [ ] Task 4: Add Redis pub/sub broadcaster
- [ ] Task 5: Add typing indicator + online presence via WS
- [ ] Task 6: Add read receipts + unread count

### Phase 2: Frontend — Real-Time + Files
- [ ] Task 7: WebSocket hook (`useMessagingSocket`) with auto-reconnect
- [ ] Task 8: Update store for real-time events + file messages
- [ ] Task 9: Voice message recorder component (MediaRecorder API)
- [ ] Task 10: Photo/file picker + upload flow
- [ ] Task 11: Message thread — render voice player, photo preview, file cards
- [ ] Task 12: Typing indicator + online dots + read receipt checks

### Phase 3: Polish
- [ ] Task 13: Infinite scroll pagination (50 messages)
- [ ] Task 14: Sound notification on new message
- [ ] Task 15: Unread badge on sidebar + conversation list
- [ ] Task 16: Mobile responsive layout

## Files Likely Touched

### Backend (new/modified)
- `apps/messaging/models.py` — EncryptedTextField, message_type, file_url, file_name, file_size, voice_duration
- `apps/messaging/views.py` — Pagination, file upload action
- `apps/messaging/serializers.py` — Handle file messages
- `apps/messaging/ws.py` — NEW: WebSocket consumer + Redis pub/sub
- `config/asgi.py` — Add WS route

### Frontend (new/modified)
- `src/hooks/useMessagingSocket.ts` — NEW: WebSocket hook
- `src/stores/teacher/useTeacherMessagingStore.ts` — Real-time + file messages
- `src/components/dashboard/teacher/messaging/MessageThread.tsx` — File previews, voice player
- `src/components/dashboard/teacher/messaging/ConversationList.tsx` — Typing, online, unread
- `src/components/dashboard/teacher/messaging/VoiceRecorder.tsx` — NEW: Audio recording
- `src/components/dashboard/teacher/messaging/FilePicker.tsx` — NEW: Photo/file selection
- `src/components/dashboard/teacher/TeacherMessagingView.tsx` — Connection status
