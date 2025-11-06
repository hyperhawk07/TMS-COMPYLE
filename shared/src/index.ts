// Export all types and constants from the shared package
export * from './types';
export * from './utils';

// Re-export commonly used combinations
export type {
  User,
  Role,
  Client,
  Project,
  Task,
  Team,
  TeamMember,
  Meeting,
  File,
  ChatMessage,
  Conflict,
  KPIRecord,
  Notification,
  ApiResponse,
  PaginatedResponse,
  TaskFilters,
  ProjectFilters,
  MeetingFilters,
  LoginFormValues,
  TaskFormValues,
  ProjectFormValues,
} from './types';

export {
  ROLES,
  ROLE_HIERARCHY,
  PERMISSIONS,
  DEFAULT_ROLE_PERMISSIONS,
  TASK_STATUS,
  TASK_PRIORITY,
  TASK_TAGS,
  PROJECT_STATUS,
  PROJECT_PRIORITY,
  MEETING_STATUS,
  FILE_VISIBILITY,
  FILE_CONTEXT,
  NOTIFICATION_TYPES,
  CONFLICT_TYPES,
  CONFLICT_STATUS,
  PRIORITY_COLORS,
  STATUS_COLORS,
  TAG_COLORS,
  PAGINATION_DEFAULTS,
  FILE_UPLOAD_LIMITS,
  JWT_CONFIG,
  RATE_LIMITS,
  SOCKET_EVENTS,
} from './types';