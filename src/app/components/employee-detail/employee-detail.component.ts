import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { BadgeComponent } from '../badge/badge.component';

@Component({
    selector: 'app-employee-detail',
    standalone: true,
    imports: [CommonModule, RouterModule, BadgeComponent],
    templateUrl: './employee-detail.component.html',
    styleUrls: ['./employee-detail.component.css']
})
export class EmployeeDetailComponent implements OnInit {
    employee: Employee | null = null;
    loading: boolean = true;
    error: string | null = null;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private employeeService: EmployeeService
    ) { }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadEmployee(id);
        } else {
            this.error = 'No employee ID provided';
            this.loading = false;
        }
    }

    loadEmployee(id: string): void {
        this.employeeService.getEmployee(id).subscribe({
            next: (data) => {
                this.employee = data;
                this.loading = false;
            },
            error: (err) => {
                console.error('Error fetching employee details', err);
                this.error = 'Failed to load employee details';
                this.loading = false;
            }
        });
    }

    getDepartmentBadgeType(dept: string): 'primary' | 'secondary' | 'success' | 'danger' | 'warning' {
        const d = dept?.toLowerCase() || '';
        if (d.includes('eng')) return 'primary';
        if (d.includes('hr')) return 'success';
        if (d.includes('sale') || d.includes('market')) return 'warning';
        return 'secondary';
    }

    deleteEmployee(): void {
        if (this.employee && confirm('Are you sure you want to delete this employee?')) {
            this.employeeService.deleteEmployee(this.employee.id).subscribe({
                next: () => this.router.navigate(['/employees']),
                error: (err) => console.error('Error deleting employee', err)
            });
        }
    }
}
