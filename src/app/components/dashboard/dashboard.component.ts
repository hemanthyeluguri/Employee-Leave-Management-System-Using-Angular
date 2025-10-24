import { Component, OnInit } from '@angular/core';
import { Employee, LeaveBalance, LeaveRequest } from 'src/app/models/leave';
import { EmployeeService } from 'src/app/services/employee.service';
import { LeaveService } from 'src/app/services/leave.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentEmployee!: Employee;
  leaveBalance!: LeaveBalance;
  recentRequests: LeaveRequest[] = [];

  constructor(
    private employeeService: EmployeeService,
    private leaveService: LeaveService
  ) {}

  ngOnInit() {
    this.currentEmployee = this.employeeService.getCurrentEmployee();
    this.leaveBalance = this.leaveService.getLeaveBalance(this.currentEmployee.id);
    this.recentRequests = this.leaveService
      .getLeaveRequestsByEmployee(this.currentEmployee.id)
      .sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime())
      .slice(0, 5);
  }
}
