export type CommunityApprovalStatus = 'pending' | 'approved' | 'rejected' | 'needs_revision';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  brand_color: string;
  logo_url: string | null;
  created_at: string;
  parent_tenant_id: string | null;
  hierarchy_level: number;
  category_type: CategoryType | null;
  description: string | null;
  member_count: number;
  is_verified: boolean;
  cover_image_url: string | null;
  location: string | null;
  website_url: string | null;
  owner_id: string | null;
  game_titles: GameTitle[] | null;
  approval_status: CommunityApprovalStatus;
  reviewed_by: string | null;
  reviewed_at: string | null;
  reviewer_notes: string | null;
  submitted_at: string | null;
  // Branding (PR 4 — white-label)
  logo_dark_url?: string | null;
  favicon_url?: string | null;
  og_image_url?: string | null;
  accent_color?: string | null;
  font_heading?: string | null;
  font_body?: string | null;
  nav_app_name?: string | null;
  support_email?: string | null;
  terms_url?: string | null;
  privacy_url?: string | null;
  tagline?: string | null;
  scorm_destinations?: Record<string, unknown> | null;
  // Community Setup (corporate info + wizard state)
  legal_name?: string | null;
  dba?: string | null;
  primary_contact_name?: string | null;
  primary_contact_email?: string | null;
  primary_contact_phone?: string | null;
  hq_street?: string | null;
  hq_city?: string | null;
  hq_state?: string | null;
  hq_zip?: string | null;
  hq_country?: string | null;
  industries?: string[];
  setup_completed_at?: string | null;
  setup_step?: number;
  children?: Tenant[];
  parent?: Tenant;
}

export type CategoryType = 
  | 'geography' 
  | 'broadband_provider' 
  | 'trade_skill'
  | 'school'
  | 'employer'
  | 'training_center'
  | 'government'
  | 'nonprofit'
  | 'community_organization'
  | 'club'
  | 'cte';

export type MembershipRole = 
  | 'member' 
  | 'moderator' 
  | 'admin'
  | 'student'
  | 'employee'
  | 'apprentice'
  | 'instructor'
  | 'manager'
  | 'subscriber'
  | 'owner';

export interface Profile {
  id: string;
  tenant_id: string | null;
  username: string | null;
  avatar_url: string | null;
  employability_score: number;
  skills: SkillSet;
  created_at: string;
  updated_at: string;
}

export interface SkillSet {
  safety: number;
  efficiency: number;
  precision: number;
  speed: number;
  equipment_care: number;
}

export type GameTitle = 'ATS' | 'Farming_Sim' | 'Construction_Sim' | 'Mechanic_Sim' | 'Fiber_Tech' | 'Roadcraft' | 'MSFS_2024' | 'House_Flipper' | 'House_Flipper_2' | 'Electrician_Sim' | 'SEE_SIM';

export interface WorkOrder {
  id: string;
  tenant_id: string | null;
  title: string | null;
  generated_name?: string | null;
  description: string | null;
  game_title: GameTitle;
  success_criteria: Record<string, number>;
  is_active: boolean;
  created_at: string;
  cover_image_url: string | null;
  metadata?: Record<string, unknown> | null;
  tenant?: Tenant;
}

export interface TelemetrySession {
  id: string;
  user_id: string;
  work_order_id: string | null;
  started_at: string;
  completed_at: string | null;
  final_score: number | null;
  raw_data: Record<string, unknown>;
}

export interface ActiveStudent {
  id: string;
  username: string;
  avatar_url: string | null;
  current_job: string;
  game_title: GameTitle;
  live_speed: number;
  live_rpm: number;
  status: 'active' | 'idle' | 'completed';
}

// Category display helpers - prioritized order
export const CATEGORY_LABELS: Record<CategoryType, string> = {
  trade_skill: 'Game Community',
  employer: 'Employer',
  broadband_provider: 'Broadband Provider',
  school: 'School',
  training_center: 'Training Center',
  geography: 'Geographic Region',
  government: 'Government',
  nonprofit: 'Nonprofit',
  community_organization: 'Community Organization',
  club: 'Club',
  cte: 'CTE',
};

export const MEMBERSHIP_ROLE_LABELS: Record<MembershipRole, string> = {
  member: 'Member',
  moderator: 'Moderator',
  admin: 'Admin',
  student: 'Student',
  employee: 'Employee',
  apprentice: 'Apprentice',
  instructor: 'Instructor',
  manager: 'Manager',
  subscriber: 'Subscriber',
  owner: 'Owner',
};
