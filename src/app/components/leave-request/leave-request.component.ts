import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../services/leave.service';
import { EmployeeService } from '../../services/employee.service';
import { LeaveRequest } from 'src/app/models/leave';

@Component({
  selector: 'app-leave-request',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './leave-request.component.html',
  styleUrls: ['./leave-request.component.css']
})
export class LeaveRequestComponent {
  formData = {
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: ''
  };

  calculatedDays = 0;
  isSubmitting = false;
  showSuccess = false;
  minDate: string;

  constructor(
    private leaveService: LeaveService,
    private employeeService: EmployeeService
  ) {
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  calculateDays() {
    if (this.formData.startDate && this.formData.endDate) {
      const start = new Date(this.formData.startDate);
      const end = new Date(this.formData.endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      this.calculatedDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    } else {
      this.calculatedDays = 0;
    }
  }

  onSubmit() {
    if (!this.formData.leaveType || !this.formData.startDate || !this.formData.endDate || !this.formData.reason) {
      return;
    }

    this.isSubmitting = true;

    const currentEmployee = this.employeeService.getCurrentEmployee();

    const leaveRequest: Omit<LeaveRequest, 'id' | 'appliedDate' | 'status'> = {
      employeeId: currentEmployee.id,
      employeeName: currentEmployee.name,
      leaveType: this.formData.leaveType as any,
      startDate: new Date(this.formData.startDate),
      endDate: new Date(this.formData.endDate),
      days: this.calculatedDays,
      reason: this.formData.reason
    };

    setTimeout(() => {
      this.leaveService.submitLeaveRequest(leaveRequest);
      this.isSubmitting = false;
      this.showSuccess = true;
      this.resetForm();

      setTimeout(() => {
        this.showSuccess = false;
      }, 5000);
    }, 1000);
  }

  resetForm() {
    this.formData = {
      leaveType: '',
      startDate: '',
      endDate: '',
      reason: ''
    };
    this.calculatedDays = 0;
  }
}
