import { Request, Response } from 'express';
import { User, Project, Task, Team, Meeting, File, KpiRecord, Conflict, Notification } from '@prisma/client';

// Enhanced types with relations
export type UserWithRole = User & {
  role: {
    id: string;
    name: string;
    permissions: Record<string, boolean>;
    hierarchyLevel: number;
  };
  client: {
    id: string;
    name: string;
    domain: string;
  };
};

export type ProjectWithRelations = Project & {
  projectManager: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  tasks?: Task[];
  teams?: Team[];
  _count?: {
    tasks: number;
    teams: number;
  };
};

export type TaskWithRelations = Task & {
  project: {
    id: string;
    name: string;
  };
  assignee?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl?: string;
  };
  creator: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  _count?: {
    comments: number;
    files: number;
  };
};

export type TeamWithRelations = Team & {
  project: {
    id: string;
    name: string;
  };
  teamLead: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl?: string;
  };
  members: Array<{
    id: string;
    user: {
      id: string;
      firstName: string;
      lastName: string;
      email: string;
      avatarUrl?: string;
    };
    role: string;
  }>;
  _count?: {
    members: number;
    messages: number;
  };
};

export type MeetingWithRelations = Meeting & {
  organizer: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  project?: {
    id: string;
    name: string;
  };
  team?: {
    id: string;
    name: string;
  };
};

export type FileWithRelations = File & {
  uploader: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  task?: {
    id: string;
    title: string;
  };
  project?: {
    id: string;
    name: string;
  };
  team?: {
    id: string;
    name: string;
  };
};

// API Request/Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: {
    timestamp: string;
    requestId?: string;
    version?: string;
  };
}

export interface PaginatedResponse<T = any> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface ErrorResponse extends ApiResponse {
  success: false;
  error: string;
  details?: any;
  stack?: string; // Only in development
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
  clientDomain: string;
}

export interface LoginResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
    role: {
      name: string;
      hierarchyLevel: number;
    };
    client: {
      name: string;
      domain: string;
    };
  };
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

// Dashboard types
export interface DashboardMetrics {
  totalTasks: number;
  activeProjects: number;
  openConflicts: number;
  upcomingMeetings: number;
  taskCompletionRate: number;
  overdueTasksCount: number;
}

export interface UpcomingMeeting {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  organizer: string;
  status: string;
}

export interface HighPriorityTask {
  id: string;
  title: string;
  priority: string;
  dueDate?: Date;
  projectName: string;
}

export interface DashboardData {
  metrics: DashboardMetrics;
  upcomingMeetings: UpcomingMeeting[];
  highPriorityTasks: HighPriorityTask[];
  taskProgressByStatus: Array<{
    status: string;
    count: number;
  }>;
  projectProgress: Array<{
    projectId: string;
    projectName: string;
    progress: number;
  }>;
}

// Task management types
export interface CreateTaskRequest {
  title: string;
  description?: string;
  projectId: string;
  assigneeId?: string;
  priority: 'very_high' | 'high' | 'medium' | 'low';
  tag: 'minor_issue' | 'major_issue' | 'bug_fix' | 'configuration' | 'enhancement' | 'minor_enhancement' | 'major_enhancement';
  estimatedHours?: number;
  dueDate?: Date;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  status?: 'todo' | 'in_progress' | 'done' | 'cancelled';
  priority?: 'very_high' | 'high' | 'medium' | 'low';
  tag?: 'minor_issue' | 'major_issue' | 'bug_fix' | 'configuration' | 'enhancement' | 'minor_enhancement' | 'major_enhancement';
  estimatedHours?: number;
  actualHours?: number;
  dueDate?: Date;
}

export interface TaskFilters {
  status?: string;
  priority?: string;
  projectId?: string;
  assigneeId?: string;
  tag?: string;
  search?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

// Project management types
export interface CreateProjectRequest {
  name: string;
  description?: string;
  projectManagerId: string;
  priority: 'very_high' | 'high' | 'medium' | 'low';
  startDate?: Date;
  endDate?: Date;
}

export interface UpdateProjectRequest {
  name?: string;
  description?: string;
  status?: 'active' | 'completed' | 'on_hold' | 'cancelled';
  priority?: 'very_high' | 'high' | 'medium' | 'low';
  startDate?: Date;
  endDate?: Date;
}

// Team management types
export interface CreateTeamRequest {
  name: string;
  projectId: string;
  teamLeadId: string;
  description?: string;
}

export interface AddTeamMemberRequest {
  userId: string;
  role: string;
}

// Meeting types
export interface CreateMeetingRequest {
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  attendees: Array<{
    email: string;
    name: string;
  }>;
  projectId?: string;
  teamId?: string;
}

export interface UpdateMeetingRequest {
  title?: string;
  description?: string;
  startTime?: Date;
  endTime?: Date;
  status?: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  attendees?: Array<{
    email: string;
    name: string;
    status: 'accepted' | 'declined' | 'tentative' | 'needs_action';
  }>;
}

// File management types
export interface FileUploadRequest {
  contextType?: 'task' | 'project' | 'team';
  contextId?: string;
  visibility: 'private' | 'team' | 'project' | 'organization';
  tags?: string[];
}

export interface FileFilters {
  contextType?: string;
  contextId?: string;
  mimeType?: string;
  search?: string;
  uploadedBy?: string;
}

// KPI types
export interface KPIData {
  userId: string;
  period: {
    start: Date;
    end: Date;
  };
  metrics: {
    taskCompletionRate: number;
    onTimeDeliveryRate: number;
    averageResolutionTime: number;
    feedbackScore: number;
    skillsRating: {
      technical: number;
      communication: number;
      teamwork: number;
      leadership: number;
      problemSolving: number;
      proactivity: number;
    };
    performanceTrend: Array<{
      period: string;
      overallPerformance: number;
      tasksCompleted: number;
    }>;
  };
}

// Conflict management types
export interface ConflictData {
  id: string;
  type: 'meeting_overlap' | 'task_meeting_clash' | 'work_hour_breach';
  primaryEventId: string;
  conflictingEventId: string;
  status: 'detected' | 'resolving' | 'resolved' | 'ignored';
  aiSuggestion?: string;
  severity: 'low' | 'medium' | 'high';
  createdAt: Date;
  resolvedAt?: Date;
}

export interface ConflictResolutionRequest {
  resolutionType: 'auto_reschedule' | 'suggest_alternative' | 'delegate' | 'ignore';
  newTime?: Date;
  delegatedTo?: string;
  reason?: string;
}

// Notification types
export interface NotificationData extends Notification {
  user: {
    firstName: string;
    lastName: string;
  };
}

// Query parameters
export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface SearchQuery {
  search?: string;
}

export interface DateRangeQuery {
  startDate?: Date;
  endDate?: Date;
}

export interface SortingQuery {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Express request extension
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        roleId: string;
        clientId: string;
        roleHierarchy: number;
      };
    }
  }
}

// Error types
export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  public details: any;

  constructor(message: string, details?: any) {
    super(message, 400);
    this.details = details;
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found`, 404);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized') {
    super(message, 401);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden') {
    super(message, 403);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409);
  }
}

export class InternalServerError extends AppError {
  constructor(message: string = 'Internal server error') {
    super(message, 500);
  }
}