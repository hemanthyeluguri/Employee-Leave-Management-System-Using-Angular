export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  position: string;
  joinDate: Date;
  annualLeave: number;
  sickLeave: number;
  personalLeave: number;
}

export interface LeaveRequest {
  id: number;
  employeeId: number;
  employeeName: string;
  leaveType: 'annual' | 'sick' | 'personal' | 'maternity' | 'emergency';
  startDate: Date;
  endDate: Date;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedDate: Date;
  approvedBy?: string;
  approvedDate?: Date;
}

export interface LeaveBalance {
  employeeId: number;
  annualLeave: number;
  sickLeave: number;
  personalLeave: number;
  usedAnnual: number;
  usedSick: number;
  usedPersonal: number;
}