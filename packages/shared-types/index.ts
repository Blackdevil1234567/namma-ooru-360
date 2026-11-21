export type UserRole = 'resident' | 'worker' | 'admin';

export interface LocationCoordinates {
  area: string;
  latitude: number;
  longitude: number;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  language: 'en' | 'ta';
  area: string;
  avatarUrl?: string;
}

export interface WorkerProfile extends UserProfile {
  skills: string[];
  experienceYears: number;
  isVerified: boolean;
  isOnline: boolean;
  rating: number;
  completedJobsCount: number;
  hourlyRate?: number;
}

export type ComplaintCategory =
  | 'WASTE'
  | 'DRAINAGE'
  | 'ROAD'
  | 'STREETLIGHT'
  | 'WATER_LEAK'
  | 'OTHERS';

export type IssueStatus = 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'RESOLVED';
export type IssuePriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface CivicComplaint {
  id: string;
  category: ComplaintCategory;
  title: string;
  description: string;
  location: LocationCoordinates;
  status: IssueStatus;
  priority: IssuePriority;
  mediaUrls: string[];
  reportedBy: string;
  assignedWorkerId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmergencyReport {
  id: string;
  userId: string;
  type: 'SOS' | 'WOMEN_CHILD' | 'AMBULANCE' | 'POLICE' | 'FLOOD';
  location: LocationCoordinates;
  status: 'ACTIVE' | 'DISPATCHED' | 'RESOLVED' | 'CANCELLED';
  timestamp: string;
  details?: string;
}

export interface CommunityJob {
  id: string;
  title: string;
  employer: string;
  category: string;
  location: string;
  salary: string;
  skillsRequired: string[];
  postedAt: string;
}

export interface CommunityStats {
  residentsCount: number;
  workersCount: number;
  complaintsCount: number;
  emergenciesCount: number;
  resolvedComplaintsCount: number;
}
