import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { FilterPipe } from '../../pipes/filter.pipe';
import { BadgeComponent } from '../badge/badge.component';

@Component({
    selector: 'app-employee-list',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule, FilterPipe, BadgeComponent],
    templateUrl: './employee-list.component.html',
    styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {
    employees: Employee[] = [];
    searchText: string = '';
    filterBy: string = 'name';

    constructor(private employeeService: EmployeeService) { }

    ngOnInit(): void {
        this.loadEmployees();
    }

    loadEmployees(): void {
        this.employeeService.getEmployees().subscribe({
            next: (data) => this.employees = data,
            error: (err) => console.error('Error fetching employees', err)
        });
    }

    deleteEmployee(id: string): void {
        if (confirm('Are you sure you want to delete this employee?')) {
            this.employeeService.deleteEmployee(id).subscribe({
                next: () => {
                    this.employees = this.employees.filter(e => e.id !== id);
                },
                error: (err) => console.error('Error deleting employee', err)
            });
        }
    }

    getDepartmentBadgeType(dept: string): 'primary' | 'secondary' | 'success' | 'danger' | 'warning' {
        const d = dept.toLowerCase();
        if (d.includes('eng')) return 'primary';
        if (d.includes('hr')) return 'success';
        if (d.includes('sale') || d.includes('market')) return 'warning';
        return 'secondary';
    }
}
