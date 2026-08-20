# Spec: Replace Counseling with Teacher–Student Messaging

## Objective
Replace the current "Counseling" feature (flat encrypted messages between student & spiritual father) with a proper **conversation-based messaging system** with role-based access control:

| Who initiates | Can message | Condition |
|---|---|---|
| Teacher | Any other teacher | None (peer-to-peer) |
| Teacher | Student | Student is enrolled in the teacher's course (via `courses.Enrollment` or `cohorts.Enrollment` for cohorts the teacher teaches) |
| Student | Teacher | Student is enrolled in a course taught by that teacher |

## Data Model (new Django app: `apps/messaging/`)

```
Conversation
  id (UUID PK)
  created_at, updated_at

ConversationParticipant
  id (UUID PK)
  conversation FK → Conversation
  user FK → User
  created_at

Message
  id (UUID PK)
  conversation FK → Conversation
  sender FK → User
  content (TextField, plaintext)
  is_read (BooleanField, default=False)
  created_at, updated_at
```

No encryption (removed from old counseling). Simple plaintext messaging for now.

## Backend API (`/api/v1/messaging/`)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/conversations/` | List conversations for current user (with last message + unread count) |
| POST | `/conversations/` | Create conversation `{ participant_ids: [uuid] }` — validates authorization |
| GET | `/conversations/{id}/` | Conversation detail |
| GET | `/conversations/{id}/messages/` | Messages in conversation (paginated, newest last) |
| POST | `/conversations/{id}/messages/` | Send message `{ content: "..." }` |
| PATCH | `/conversations/{id}/read/` | Mark conversation as read for current user |
| GET | `/contacts/` | List users current user can message (role-filtered) |

### Authorization logic for `POST /conversations/`
1. Look up all participant IDs
2. For each participant pair (current user ↔ other):
   - If both are teachers → allowed
   - If current user is teacher, other is student → student must have active enrollment in a course taught by current user
   - If current user is student, other is teacher → student must have active enrollment in a course taught by that teacher
   - Otherwise → reject (403)

### Contacts endpoint (`GET /contacts/`)
Returns users the current user is allowed to message, grouped by role:
- **Teachers**: all other teachers (for teacher users)
- **Students**: students enrolled in the current user's courses (for teacher users)
- **Teachers**: teachers of courses the student is enrolled in (for student users)

## Frontend Changes

### Sidebar
- Rename "Counseling" → "Messages" (icon stays `MessageSquare`)

### TeacherMessagingView (replaces TeacherCounselingView)
- **Left panel**: Conversation list — avatar, name, last message preview, timestamp, unread badge
- **Right panel**: Message thread — message bubbles, sender name, timestamp, input box
- **New Conversation button**: Opens dialog with contact search/list, select recipient(s), create conversation

### Stores
- `useTeacherMessagingStore` — conversations, activeConversation, messages, contacts
- Replace `useTeacherCounselingStore` entirely

### API Methods (teacherApi)
- `getConversations()`, `createConversation(participantIds)`, `getMessages(conversationId)`, `sendMessage(conversationId, content)`, `markAsRead(conversationId)`, `getContacts()`

### Proxy Routes
```
api/teacher/messaging/conversations/          → GET, POST
api/teacher/messaging/conversations/[id]/     → GET
api/teacher/messaging/conversations/[id]/messages/ → GET, POST
api/teacher/messaging/conversations/[id]/read/ → PATCH
api/teacher/messaging/contacts/               → GET
```

## Files to Change

### Backend (new files)
- `apps/messaging/` — new Django app (models, views, serializers, urls)
- `config/settings/base.py` — add `apps.messaging` to INSTALLED_APPS
- `config/urls.py` — add messaging route

### Frontend (new files)
- `src/components/dashboard/teacher/TeacherMessagingView.tsx`
- `src/components/dashboard/teacher/messaging/ConversationList.tsx`
- `src/components/dashboard/teacher/messaging/MessageThread.tsx`
- `src/components/dashboard/teacher/messaging/NewConversationDialog.tsx`
- `src/stores/teacher/useTeacherMessagingStore.ts`
- `src/app/api/teacher/messaging/*/route.ts` (proxy routes)

### Frontend (modified files)
- `src/components/dashboard/teacher/TeacherSidebar.tsx` — rename Counseling → Messages
- `src/components/dashboard/teacher/TeacherTopbar.tsx` — rename
- `src/components/dashboard/teacher/index.ts` — swap export
- `src/app/dashboard/teacher/[view]/page.tsx` — swap component
- `src/app/dashboard/teacher/TeacherPortalShell.tsx` — swap component
- `src/lib/api/teacherApi.ts` — replace counseling methods with messaging methods
- `src/types/teacher.ts` — rename `counseling` → `messages` in TeacherView
- `src/components/dashboard/teacher/sidebar/SidebarNavButton.tsx` — update route key

### Frontend ( deleted files)
- `src/components/dashboard/teacher/TeacherCounselingView.tsx`
- `src/stores/teacher/useTeacherCounselingStore.ts`
- `src/app/api/teacher/counseling/route.ts`
- `src/app/api/teacher/counseling/send/route.ts`

## Success Criteria
- [ ] Teacher sees conversation list with last message preview and unread badge
- [ ] Teacher can start new conversation with any other teacher
- [ ] Teacher can start new conversation with students enrolled in their courses
- [ ] Teacher cannot message students NOT in their courses (403)
- [ ] Messages send and appear in real-time (on refresh, no WebSocket needed)
- [ ] Unread messages marked as read when conversation is opened
- [ ] Contacts list only shows authorized users
- [ ] Sidebar shows "Messages" instead of "Counseling"
- [ ] tsc --noEmit passes with zero errors
- [ ] py_compile passes on all new Python files
