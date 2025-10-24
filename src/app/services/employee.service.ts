import { Injectable } from '@angular/core';
import { Employee } from '../models/leave';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
private employees: Employee[] = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@company.com',
      department: 'Engineering',
      position: 'Senior Developer',
      joinDate: new Date('2022-01-15'),
      annualLeave: 21,
      sickLeave: 10,
      personalLeave: 3
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@company.com',
      department: 'Marketing',
      position: 'Marketing Manager',
      joinDate: new Date('2021-03-10'),
      annualLeave: 25,
      sickLeave: 10,
      personalLeave: 3
    },
    {
      id: 3,
      name: 'Mike Davis',
      email: 'mike.davis@company.com',
      department: 'HR',
      position: 'HR Specialist',
      joinDate: new Date('2020-07-22'),
      annualLeave: 28,
      sickLeave: 10,
      personalLeave: 3
    }
  ];

  private currentEmployeeSubject = new BehaviorSubject<Employee>(this.employees[0]);
  public currentEmployee$ = this.currentEmployeeSubject.asObservable();

  constructor() {}

  getEmployees(): Observable<Employee[]> {
    return new BehaviorSubject(this.employees).asObservable();
  }

  getEmployeeById(id: number): Employee | undefined {
    return this.employees.find(emp => emp.id === id);
  }

  getCurrentEmployee(): Employee {
    return this.currentEmployeeSubject.value;
  }

  setCurrentEmployee(employee: Employee): void {
    this.currentEmployeeSubject.next(employee);
  }
}
