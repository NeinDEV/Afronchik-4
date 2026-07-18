export interface Employee {
  id: number;
  telegram_id: number;
  full_name: string;
  position: string | null;
  is_active: boolean;
  created_at: string;
}

export interface WorkSchedule {
  id: number;
  employee_id: number;
  shift_start: string; // "HH:mm:ss"
  shift_end: string;
  crosses_midnight: boolean;
  shift_order: number;
  is_active: boolean;
  created_at: string;
}

export type Season = "summer" | "winter";

export interface SeasonSetting {
  id: number;
  season: Season;
  start_date: string; // "YYYY-MM-DD"
  end_date: string;
  min_hours_per_day: number;
  base_rate_per_hour: number;
  overtime_rate_per_hour: number;
  is_active: boolean;
  created_at: string;
}

export interface AttendanceRecord {
  id: number;
  employee_id: number;
  check_in_time: string | Date | null;
  check_out_time: string | Date | null;
  check_in_video_file_id: string | null;
  check_out_video_file_id: string | null;
  worked_hours: number | null;
  is_late: boolean;
  late_minutes: number;
  status: "open" | "closed";
  created_at: string;
}

export interface PenaltyRule {
  id: number;
  grace_minutes: number;
  penalty_amount: number;
  updated_at: string;
}

export interface Penalty {
  id: number;
  employee_id: number;
  attendance_id: number | null;
  amount: number;
  reason: string | null;
  is_cancelled: boolean;
  adjusted_by_admin_id: number | null;
  created_at: string;
}

export interface SettingsHistory {
  id: number;
  changed_by: number;
  change_type: string;
  old_value: unknown;
  new_value: unknown;
  changed_at: string;
}

export interface MonthlyReport {
  id: number;
  employee_id: number;
  month: string;
  total_hours: number;
  total_salary: number;
  total_penalties: number;
  final_amount: number;
  generated_at: string;
}

export interface PendingUser {
  telegram_id: number;
  username: string | null;
  first_seen: string;
}
