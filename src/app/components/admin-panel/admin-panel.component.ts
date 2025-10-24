import { Component, OnInit } from '@angular/core';
import { LeaveRequest } from 'src/app/models/leave';
import { EmployeeService } from 'src/app/services/employee.service';
import { LeaveService } from 'src/app/services/leave.service';

@Component({
  selector: 'app-admin-panel',
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.css']
})
export class AdminPanelComponent implements OnInit{
  allRequests: LeaveRequest[] = [];
  filteredRequests: LeaveRequest[] = [];
  pendingRequests: LeaveRequest[] = [];
  approvedRequests: LeaveRequest[] = [];
  rejectedRequests: LeaveRequest[] = [];
  activeFilter: 'pending' | 'all' = 'pending';

  constructor(
    private leaveService: LeaveService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit() {
    this.leaveService.getLeaveRequests().subscribe(requests => {
      this.allRequests = requests.sort((a, b) =>
        new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime()
      );
      this.updateRequestCategories();
      this.applyFilter();
    });
  }

  updateRequestCategories() {
    this.pendingRequests = this.allRequests.filter(req => req.status === 'pending');
    this.approvedRequests = this.allRequests.filter(req => req.status === 'approved');
    this.rejectedRequests = this.allRequests.filter(req => req.status === 'rejected');
  }

  setFilter(filter: 'pending' | 'all') {
    this.activeFilter = filter;
    this.applyFilter();
  }

  applyFilter() {
    if (this.activeFilter === 'pending') {
      this.filteredRequests = this.pendingRequests;
    } else {
      this.filteredRequests = this.allRequests;
    }
  }

  approveRequest(requestId: number) {
    this.leaveService.updateLeaveRequestStatus(requestId, 'approved', 'Admin');
  }

  rejectRequest(requestId: number) {
    this.leaveService.updateLeaveRequestStatus(requestId, 'rejected', 'Admin');
  }

}
