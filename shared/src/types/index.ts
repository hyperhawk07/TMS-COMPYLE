// User and Authentication Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  roleId: string;
  clientId: string;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Role {
  id: string;
  name: string;
  permissions: Record<string, boolean>;
  hierarchyLevel: number;
  description?: string;
  createdAt: Date;
}

export interface Client {
  id: string;
  name: string;
  domain: string;
  settings: Record<string, any>;
  brandingConfig: Record<string, any>;
  isActive: boolean;
  createdAt: Date;
}

export interface AuthTokens {
  token: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  clientDomain: string;
}

export interface OAuthCallback {
  code: string;
  clientDomain: string;
}

// Project Types
export interface Project {
  id: string;
  name: string;
  description?: string;
  clientId: string;
  projectManagerId: string;
  status: 'active' | 'completed' | 'on_hold' | 'cancelled';
  priority: 'very_high' | 'high' | 'medium' | 'low';
  startDate?: Date;
  endDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  team?: Team[];
  tasks?: Task[];
  progress?: number;
}

// Task Types
export interface Task {
  id: string;
  title: string;
  description?: string;
  projectId: string;
  assigneeId?: string;
  creatorId: string;
  status: 'todo' | 'in_progress' | 'done' | 'cancelled';
  priority: 'very_high' | 'high' | 'medium' | 'low';
  tag: TaskTag;
  estimatedHours?: number;
  actualHours?: number;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  assignee?: User;
  creator?: User;
  project?: Project;
  comments?: Comment[];
}

export type TaskTag =
  | 'minor_issue'
  | 'major_issue'
  | 'bug_fix'
  | 'configuration'
  | 'enhancement'
  | 'minor_enhancement'
  | 'major_enhancement';

// Team Types
export interface Team {
  id: string;
  name: string;
  projectId: string;
  teamLeadId: string;
  description?: string;
  createdAt: Date;
  teamLead?: User;
  members?: TeamMember[];
  project?: Project;
}

export interface TeamMember {
  id: string;
  teamId: string;
  userId: string;
  role: 'lead' | 'member';
  joinedAt: Date;
  user?: User;
  team?: Team;
}

// Meeting Types (M.O.M)
export interface Meeting {
  id: string;
  title: string;
  description?: string;
  organizerId: string;
  startTime: Date;
  endTime: Date;
  meetingId?: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  transcriptUrl?: string;
  summaryUrl?: string;
  pdfUrl?: string;
  attendees: MeetingAttendee[];
  createdAt: Date;
  organizer?: User;
}

export interface MeetingAttendee {
  email: string;
  name: string;
  status: 'accepted' | 'declined' | 'tentative' | 'needs_action';
}

export interface MOMTemplate {
  subject: string;
  date: string;
  timestamps: string;
  totalAttendees: number;
  host: string;
  meetingSummary: string;
  fullMeetingBrief: string;
  thanksAndRegards: string;
}

// File Storage Types
export interface File {
  id: string;
  filename: string;
  originalName: string;
  fileSize: number;
  mimeType: string;
  s3Key: string;
  s3Bucket: string;
  uploadedBy: string;
  contextType?: 'task' | 'project' | 'team';
  contextId?: string;
  visibility: 'private' | 'team' | 'project' | 'organization';
  tags: string[];
  version: number;
  createdAt: Date;
  uploader?: User;
}

// Chat and Communication Types
export interface ChatMessage {
  id: string;
  teamId: string;
  senderId: string;
  content: string;
  type: 'text' | 'file' | 'image';
  attachments?: ChatAttachment[];
  createdAt: Date;
  sender?: User;
  team?: Team;
}

export interface ChatAttachment {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  fileSize: number;
}

// Conflict Management Types
export interface Conflict {
  id: string;
  userId: string;
  type: 'meeting_overlap' | 'task_meeting_clash' | 'work_hour_breach';
  primaryEventId: string;
  conflictingEventId: string;
  status: 'detected' | 'resolving' | 'resolved' | 'ignored';
  aiSuggestion?: string;
  createdAt: Date;
  resolvedAt?: Date;
}

export interface ConflictResolution {
  conflictId: string;
  resolutionType: 'auto_reschedule' | 'suggest_alternative' | 'delegate' | 'ignore';
  newTime?: Date;
  delegatedTo?: string;
  reason?: string;
}

// KPI and Performance Types
export interface KPIRecord {
  id: string;
  userId: string;
  metricName: string;
  metricValue: number;
  periodStart: Date;
  periodEnd: Date;
  createdAt: Date;
}

export interface KPISummary {
  taskCompletionRate: number;
  onTimeDeliveryRate: number;
  averageResolutionTime: number;
  feedbackScore: number;
  skillsRating: SkillsRating;
  performanceTrend: PerformanceTrend[];
}

export interface SkillsRating {
  technical: number;
  communication: number;
  teamwork: number;
  leadership: number;
  problemSolving: number;
  proactivity: number;
}

export interface PerformanceTrend {
  period: string;
  overallPerformance: number;
  tasksCompleted: number;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'task_assigned' | 'task_updated' | 'meeting_reminder' | 'conflict_detected' | 'file_shared';
  title: string;
  message: string;
  isRead: boolean;
  actionUrl?: string;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T = any> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Filter and Search Types
export interface TaskFilters {
  status?: Task['status'];
  priority?: Task['priority'];
  projectId?: string;
  assigneeId?: string;
  tag?: TaskTag;
  search?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface ProjectFilters {
  status?: Project['status'];
  priority?: Project['priority'];
  projectManagerId?: string;
  search?: string;
}

export interface MeetingFilters {
  startDate?: Date;
  endDate?: Date;
  status?: Meeting['status'];
  organizerId?: string;
}

// UI State Types
export interface LoadingState {
  [key: string]: boolean;
}

export interface ErrorState {
  [key: string]: string | null;
}

// Socket Events
export interface SocketEvents {
  // Chat events
  'chat:message': (message: ChatMessage) => void;
  'chat:typing': (data: { userId: string; isTyping: boolean }) => void;

  // Notification events
  'notification:new': (notification: Notification) => void;

  // Task events
  'task:updated': (task: Task) => void;
  'task:assigned': (task: Task) => void;

  // Meeting events
  'meeting:starting': (meeting: Meeting) => void;
  'meeting:updated': (meeting: Meeting) => void;

  // Conflict events
  'conflict:detected': (conflict: Conflict) => void;
  'conflict:resolved': (conflict: Conflict) => void;
}

// Form Types
export interface LoginFormValues {
  email: string;
  password: string;
  clientDomain: string;
}

export interface TaskFormValues {
  title: string;
  description?: string;
  projectId: string;
  assigneeId?: string;
  priority: Task['priority'];
  tag: TaskTag;
  estimatedHours?: number;
  dueDate?: Date;
}

export interface ProjectFormValues {
  name: string;
  description?: string;
  projectManagerId: string;
  priority: Project['priority'];
  startDate?: Date;
  endDate?: Date;
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Export all types for easy importing
export * from './constants';