import { Injectable } from '@angular/core';
import { LeaveBalance, LeaveRequest } from '../models/leave';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
 private leaveRequests: LeaveRequest[] = [
    {
      id: 1,
      employeeId: 1,
      employeeName: 'John Smith',
      leaveType: 'annual',
      startDate: new Date('2025-02-15'),
      endDate: new Date('2025-02-19'),
      days: 5,
      reason: 'Family vacation',
      status: 'pending',
      appliedDate: new Date('2025-01-10')
    },
    {
      id: 2,
      employeeId: 1,
      employeeName: 'John Smith',
      leaveType: 'sick',
      startDate: new Date('2025-01-05'),
      endDate: new Date('2025-01-07'),
      days: 3,
      reason: 'Flu symptoms',
      status: 'approved',
      appliedDate: new Date('2025-01-04'),
      approvedBy: 'Mike Davis',
      approvedDate: new Date('2025-01-05')
    },
    {
      id: 3,
      employeeId: 2,
      employeeName: 'Sarah Johnson',
      leaveType: 'personal',
      startDate: new Date('2025-02-10'),
      endDate: new Date('2025-02-12'),
      days: 3,
      reason: 'Personal matters',
      status: 'pending',
      appliedDate: new Date('2025-01-08')
    }
  ];

  private leaveRequestsSubject = new BehaviorSubject<LeaveRequest[]>(this.leaveRequests);
  public leaveRequests$ = this.leaveRequestsSubject.asObservable();

  constructor() {}

  getLeaveRequests(): Observable<LeaveRequest[]> {
    return this.leaveRequests$;
  }

  getLeaveRequestsByEmployee(employeeId: number): LeaveRequest[] {
    return this.leaveRequests.filter(request => request.employeeId === employeeId);
  }

  submitLeaveRequest(request: Omit<LeaveRequest, 'id' | 'appliedDate' | 'status'>): void {
    const newRequest: LeaveRequest = {
      ...request,
      id: this.leaveRequests.length + 1,
      appliedDate: new Date(),
      status: 'pending'
    };
    
    this.leaveRequests.push(newRequest);
    this.leaveRequestsSubject.next(this.leaveRequests);
  }

  updateLeaveRequestStatus(id: number, status: 'approved' | 'rejected', approvedBy: string): void {
    const request = this.leaveRequests.find(req => req.id === id);
    if (request) {
      request.status = status;
      request.approvedBy = approvedBy;
      request.approvedDate = new Date();
      this.leaveRequestsSubject.next(this.leaveRequests);
    }
  }

  getLeaveBalance(employeeId: number): LeaveBalance {
    const usedLeaves = this.leaveRequests.filter(
      req => req.employeeId === employeeId && req.status === 'approved'
    );

    const usedAnnual = usedLeaves
      .filter(req => req.leaveType === 'annual')
      .reduce((sum, req) => sum + req.days, 0);

    const usedSick = usedLeaves
      .filter(req => req.leaveType === 'sick')
      .reduce((sum, req) => sum + req.days, 0);

    const usedPersonal = usedLeaves
      .filter(req => req.leaveType === 'personal')
      .reduce((sum, req) => sum + req.days, 0);

    return {
      employeeId,
      annualLeave: 21,
      sickLeave: 10,
      personalLeave: 3,
      usedAnnual,
      usedSick,
      usedPersonal
    };
  }
}
