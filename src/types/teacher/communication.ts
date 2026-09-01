export interface CounselingMessage {
  id: string;
  student: {
    id: string;
    name?: string;
    email?: string;
  } | null;
  spiritualFather: {
    id: string;
    name?: string;
    email?: string;
  } | null;
  content?: string;
  isRead?: boolean;
  createdAt?: string;
}

export interface UploadedAttachment {
  key: string;
  url: string;
}

export interface MessagingContact {
  id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: string;
  profilePicture?: string | null;
}

export interface MessagingConversation {
  id: string;
  otherParticipant: {
    id: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    role?: string;
    profilePicture?: string | null;
  } | null;
  lastMessage: {
    id: string;
    content: string;
    messageType?: string;
    senderId: string;
    createdAt: string;
    fileName?: string;
  } | null;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface MessagingMessage {
  id: string;
  conversation: string;
  sender: {
    id: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    role?: string;
  };
  messageType?: string;
  content: string;
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  voiceDuration?: number;
  isRead: boolean;
  createdAt: string;
}

export interface AiDocument {
  id: string;
  title: string;
  author?: string;
  language?: string;
  isActive: boolean;
  file?: string | null;
  status: string;
  errorMessage?: string;
  createdAt?: string;
}

export interface AiDocumentPayload {
  title?: string;
  author?: string;
  language?: string;
  is_active?: boolean;
}

export type AiAgentType =
  | "THEOLOGICAL_REASONER"
  | "GEEZ_TRANSLATOR";

export interface AiChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  audioUrl?: string | null;
  citations: number[];
  createdAt?: string;
}

export interface AiConversation {
  id: string;
  user?: string;
  title: string;
  agentType?: string;
  messages: AiChatMessage[];
  createdAt?: string;
}

export interface AiChatReply {
  conversation: AiConversation | null;
  latestReply: string;
  citations: number[];
}

export interface AiQuizChoice {
  text: string;
  isCorrect: boolean;
}

export interface AiQuizQuestion {
  text: string;
  choices: AiQuizChoice[];
}

export interface AiQuizResult {
  success: boolean;
  quizId: string;
  courseId?: string;
  courseTitle?: string;
  title: string;
  questionCount: number;
  timeLimitMinutes?: number;
  passingScore?: number;
  questions: AiQuizQuestion[];
}

export interface AiScriptureRef {
  reference: string;
  text: string;
}

export interface AiLessonResult {
  success: boolean;
  lessonId: string;
  courseId?: string;
  courseTitle?: string;
  title: string;
  status: "draft" | "published";
  objective: string;
  contentEnglish: string;
  contentAmharic: string;
  contentGeez: string;
  scriptureRefs: AiScriptureRef[];
  discussionQuestions: string[];
}
