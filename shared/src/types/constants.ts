// Role constants
export const ROLES = {
  ADMIN: 'admin',
  HR_MANAGER: 'hr_manager',
  CLIENT_MANAGER: 'client_manager',
  PROJECT_MANAGER: 'project_manager',
  MANAGER: 'manager',
  TEAM_LEAD: 'team_lead',
  EMPLOYEE: 'employee',
} as const;

// Role hierarchy levels
export const ROLE_HIERARCHY = {
  [ROLES.ADMIN]: 6,
  [ROLES.HR_MANAGER]: 5,
  [ROLES.CLIENT_MANAGER]: 4,
  [ROLES.PROJECT_MANAGER]: 3,
  [ROLES.MANAGER]: 2,
  [ROLES.TEAM_LEAD]: 1,
  [ROLES.EMPLOYEE]: 0,
} as const;

// Permission constants
export const PERMISSIONS = {
  // User Management
  USER_CREATE: 'user:create',
  USER_READ: 'user:read',
  USER_UPDATE: 'user:update',
  USER_DELETE: 'user:delete',

  // Project Management
  PROJECT_CREATE: 'project:create',
  PROJECT_READ: 'project:read',
  PROJECT_UPDATE: 'project:update',
  PROJECT_DELETE: 'project:delete',

  // Task Management
  TASK_CREATE: 'task:create',
  TASK_READ: 'task:read',
  TASK_UPDATE: 'task:update',
  TASK_DELETE: 'task:delete',
  TASK_ASSIGN: 'task:assign',

  // Team Management
  TEAM_CREATE: 'team:create',
  TEAM_READ: 'team:read',
  TEAM_UPDATE: 'team:update',
  TEAM_DELETE: 'team:delete',

  // Meeting Management
  MEETING_CREATE: 'meeting:create',
  MEETING_READ: 'meeting:read',
  MEETING_UPDATE: 'meeting:update',
  MEETING_DELETE: 'meeting:delete',
  MEETING_MOM_GENERATE: 'meeting:mom:generate',

  // File Management
  FILE_UPLOAD: 'file:upload',
  FILE_READ: 'file:read',
  FILE_UPDATE: 'file:update',
  FILE_DELETE: 'file:delete',
  FILE_SHARE: 'file:share',

  // KPI Management
  KPI_READ: 'kpi:read',
  KPI_UPDATE: 'kpi:update',

  // Conflict Management
  CONFLICT_READ: 'conflict:read',
  CONFLICT_RESOLVE: 'conflict:resolve',

  // System Administration
  SYSTEM_CONFIGURE: 'system:configure',
  SYSTEM_MONITOR: 'system:monitor',
} as const;

// Default permissions per role
export const DEFAULT_ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: Object.values(PERMISSIONS),

  [ROLES.HR_MANAGER]: [
    PERMISSIONS.USER_CREATE,
    PERMISSIONS.USER_READ,
    PERMISSIONS.USER_UPDATE,
    PERMISSIONS.PROJECT_READ,
    PERMISSIONS.TASK_READ,
    PERMISSIONS.TEAM_READ,
    PERMISSIONS.MEETING_READ,
    PERMISSIONS.FILE_READ,
    PERMISSIONS.KPI_READ,
    PERMISSIONS.CONFLICT_READ,
  ],

  [ROLES.CLIENT_MANAGER]: [
    PERMISSIONS.PROJECT_READ,
    PERMISSIONS.TASK_READ,
    PERMISSIONS.TEAM_READ,
    PERMISSIONS.MEETING_READ,
    PERMISSIONS.FILE_READ,
    PERMISSIONS.KPI_READ,
  ],

  [ROLES.PROJECT_MANAGER]: [
    PERMISSIONS.USER_READ,
    PERMISSIONS.PROJECT_CREATE,
    PERMISSIONS.PROJECT_READ,
    PERMISSIONS.PROJECT_UPDATE,
    PERMISSIONS.TASK_CREATE,
    PERMISSIONS.TASK_READ,
    PERMISSIONS.TASK_UPDATE,
    PERMISSIONS.TASK_DELETE,
    PERMISSIONS.TASK_ASSIGN,
    PERMISSIONS.TEAM_CREATE,
    PERMISSIONS.TEAM_READ,
    PERMISSIONS.TEAM_UPDATE,
    PERMISSIONS.MEETING_CREATE,
    PERMISSIONS.MEETING_READ,
    PERMISSIONS.MEETING_UPDATE,
    PERMISSIONS.FILE_UPLOAD,
    PERMISSIONS.FILE_READ,
    PERMISSIONS.FILE_UPDATE,
    PERMISSIONS.FILE_SHARE,
    PERMISSIONS.KPI_READ,
    PERMISSIONS.CONFLICT_READ,
    PERMISSIONS.CONFLICT_RESOLVE,
  ],

  [ROLES.MANAGER]: [
    PERMISSIONS.USER_READ,
    PERMISSIONS.PROJECT_READ,
    PERMISSIONS.TASK_CREATE,
    PERMISSIONS.TASK_READ,
    PERMISSIONS.TASK_UPDATE,
    PERMISSIONS.TASK_ASSIGN,
    PERMISSIONS.TEAM_READ,
    PERMISSIONS.TEAM_UPDATE,
    PERMISSIONS.MEETING_CREATE,
    PERMISSIONS.MEETING_READ,
    PERMISSIONS.MEETING_UPDATE,
    PERMISSIONS.FILE_UPLOAD,
    PERMISSIONS.FILE_READ,
    PERMISSIONS.FILE_SHARE,
    PERMISSIONS.KPI_READ,
    PERMISSIONS.CONFLICT_READ,
    PERMISSIONS.CONFLICT_RESOLVE,
  ],

  [ROLES.TEAM_LEAD]: [
    PERMISSIONS.USER_READ,
    PERMISSIONS.PROJECT_READ,
    PERMISSIONS.TASK_CREATE,
    PERMISSIONS.TASK_READ,
    PERMISSIONS.TASK_UPDATE,
    PERMISSIONS.TASK_ASSIGN,
    PERMISSIONS.TEAM_READ,
    PERMISSIONS.TEAM_UPDATE,
    PERMISSIONS.MEETING_CREATE,
    PERMISSIONS.MEETING_READ,
    PERMISSIONS.MEETING_UPDATE,
    PERMISSIONS.FILE_UPLOAD,
    PERMISSIONS.FILE_READ,
    PERMISSIONS.FILE_SHARE,
    PERMISSIONS.KPI_READ,
    PERMISSIONS.CONFLICT_READ,
    PERMISSIONS.CONFLICT_RESOLVE,
  ],

  [ROLES.EMPLOYEE]: [
    PERMISSIONS.TASK_READ,
    PERMISSIONS.PROJECT_READ,
    PERMISSIONS.TEAM_READ,
    PERMISSIONS.MEETING_READ,
    PERMISSIONS.FILE_UPLOAD,
    PERMISSIONS.FILE_READ,
    PERMISSIONS.FILE_SHARE,
    PERMISSIONS.KPI_READ,
    PERMISSIONS.CONFLICT_READ,
  ],
} as const;

// Task status constants
export const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  DONE: 'done',
  CANCELED: 'canceled',
} as const;

// Task priority constants
export const TASK_PRIORITY = {
  VERY_HIGH: 'very_high',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
} as const;

// Task tag constants
export const TASK_TAGS = {
  MINOR_ISSUE: 'minor_issue',
  MAJOR_ISSUE: 'major_issue',
  BUG_FIX: 'bug_fix',
  CONFIGURATION: 'configuration',
  ENHANCEMENT: 'enhancement',
  MINOR_ENHANCEMENT: 'minor_enhancement',
  MAJOR_ENHANCEMENT: 'major_enhancement',
} as const;

// Project status constants
export const PROJECT_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  ON_HOLD: 'on_hold',
  CANCELLED: 'cancelled',
} as const;

// Project priority constants
export const PROJECT_PRIORITY = {
  VERY_HIGH: 'very_high',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
} as const;

// Meeting status constants
export const MEETING_STATUS = {
  SCHEDULED: 'scheduled',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

// File visibility constants
export const FILE_VISIBILITY = {
  PRIVATE: 'private',
  TEAM: 'team',
  PROJECT: 'project',
  ORGANIZATION: 'organization',
} as const;

// File context constants
export const FILE_CONTEXT = {
  TASK: 'task',
  PROJECT: 'project',
  TEAM: 'team',
} as const;

// Notification type constants
export const NOTIFICATION_TYPES = {
  TASK_ASSIGNED: 'task_assigned',
  TASK_UPDATED: 'task_updated',
  MEETING_REMINDER: 'meeting_reminder',
  CONFLICT_DETECTED: 'conflict_detected',
  FILE_SHARED: 'file_shared',
} as const;

// Conflict type constants
export const CONFLICT_TYPES = {
  MEETING_OVERLAP: 'meeting_overlap',
  TASK_MEETING_CLASH: 'task_meeting_clash',
  WORK_HOUR_BREACH: 'work_hour_breach',
} as const;

// Conflict status constants
export const CONFLICT_STATUS = {
  DETECTED: 'detected',
  RESOLVING: 'resolving',
  RESOLVED: 'resolved',
  IGNORED: 'ignored',
} as const;

// Conflict resolution type constants
export const CONFLICT_RESOLUTION_TYPES = {
  AUTO_RESCHEDULE: 'auto_reschedule',
  SUGGEST_ALTERNATIVE: 'suggest_alternative',
  DELEGATE: 'delegate',
  IGNORE: 'ignore',
} as const;

// Chat message type constants
export const CHAT_MESSAGE_TYPES = {
  TEXT: 'text',
  FILE: 'file',
  IMAGE: 'image',
} as const;

// Team member role constants
export const TEAM_MEMBER_ROLES = {
  LEAD: 'lead',
  MEMBER: 'member',
} as const;

// Meeting attendee status constants
export const MEETING_ATTENDEE_STATUS = {
  ACCEPTED: 'accepted',
  DECLINED: 'declined',
  TENTATIVE: 'tentative',
  NEEDS_ACTION: 'needs_action',
} as const;

// Priority colors for UI
export const PRIORITY_COLORS = {
  very_high: '#d32f2f', // red
  high: '#f57c00',      // orange
  medium: '#fbc02d',    // yellow
  low: '#388e3c',       // green
} as const;

// Status colors for UI
export const STATUS_COLORS = {
  todo: '#9e9e9e',        // grey
  in_progress: '#1976d2', // blue
  done: '#388e3c',        // green
  cancelled: '#757575',   // dark grey
  active: '#388e3c',      // green
  completed: '#1976d2',   // blue
  on_hold: '#f57c00',     // orange
  scheduled: '#9e9e9e',   // grey
  in_progress_meeting: '#fbc02d', // yellow
} as const;

// Tag colors for UI
export const TAG_COLORS = {
  minor_issue: '#9e9e9e',
  major_issue: '#f57c00',
  bug_fix: '#d32f2f',
  configuration: '#7b1fa2',
  enhancement: '#1976d2',
  minor_enhancement: '#388e3c',
  major_enhancement: '#00796b',
} as const;

// Pagination defaults
export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

// File upload limits
export const FILE_UPLOAD_LIMITS = {
  MAX_FILE_SIZE: 500 * 1024 * 1024, // 500MB
  ALLOWED_MIME_TYPES: [
    // Documents
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',

    // Images
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',

    // Archives
    'application/zip',
    'application/x-rar-compressed',

    // Text
    'text/plain',
    'text/csv',
    'application/json',

    // Code
    'application/javascript',
    'text/html',
    'text/css',
    'application/xml',
  ],
} as const;

// JWT constants
export const JWT_CONFIG = {
  ACCESS_TOKEN_EXPIRY: '15m',
  REFRESH_TOKEN_EXPIRY: '7d',
  ALGORITHM: 'HS256',
} as const;

// Rate limiting constants
export const RATE_LIMITS = {
  AUTH: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 5, // 5 attempts per window
  },
  API: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 100, // 100 requests per window
  },
  FILE_UPLOAD: {
    WINDOW_MS: 60 * 1000, // 1 minute
    MAX_REQUESTS: 10, // 10 uploads per minute
  },
} as const;

// Cache keys
export const CACHE_KEYS = {
  USER_PROFILE: 'user:profile:',
  USER_PERMISSIONS: 'user:permissions:',
  PROJECT_LIST: 'project:list:',
  TASK_LIST: 'task:list:',
  TEAM_LIST: 'team:list:',
  MEETING_LIST: 'meeting:list:',
} as const;

// Cache TTL (time to live) in seconds
export const CACHE_TTL = {
  USER_PROFILE: 300,      // 5 minutes
  USER_PERMISSIONS: 600,  // 10 minutes
  PROJECT_LIST: 1800,     // 30 minutes
  TASK_LIST: 300,         // 5 minutes
  TEAM_LIST: 600,         // 10 minutes
  MEETING_LIST: 300,      // 5 minutes
} as const;

// Socket event names
export const SOCKET_EVENTS = {
  CONNECTION: 'connection',
  DISCONNECT: 'disconnect',
  JOIN_ROOM: 'join_room',
  LEAVE_ROOM: 'leave_room',

  // Chat events
  CHAT_MESSAGE: 'chat:message',
  CHAT_TYPING: 'chat:typing',

  // Task events
  TASK_UPDATED: 'task:updated',
  TASK_ASSIGNED: 'task:assigned',

  // Meeting events
  MEETING_STARTING: 'meeting:starting',
  MEETING_UPDATED: 'meeting:updated',

  // Conflict events
  CONFLICT_DETECTED: 'conflict:detected',
  CONFLICT_RESOLVED: 'conflict:resolved',

  // Notification events
  NOTIFICATION_NEW: 'notification:new',
} as const;

// Export all constants for easy importing
export * from './index';