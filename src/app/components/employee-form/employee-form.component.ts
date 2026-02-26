import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
    selector: 'app-employee-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './employee-form.component.html',
    styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit {
    employeeForm!: FormGroup;
    isEditMode: boolean = false;
    employeeId: string | null = null;
    submitted: boolean = false;

    constructor(
        private fb: FormBuilder,
        private employeeService: EmployeeService,
        private router: Router,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        this.employeeForm = this.fb.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            department: ['', Validators.required],
            salary: ['', [Validators.required, Validators.min(1)]]
        });

        this.employeeId = this.route.snapshot.paramMap.get('id');
        if (this.employeeId) {
            this.isEditMode = true;
            this.loadEmployee(this.employeeId);
        }
    }

    loadEmployee(id: string): void {
        this.employeeService.getEmployee(id).subscribe({
            next: (emp) => {
                this.employeeForm.patchValue({
                    name: emp.name,
                    email: emp.email,
                    department: emp.department,
                    salary: emp.salary
                });
            },
            error: (err) => console.error('Error fetching employee', err)
        });
    }

    get f() { return this.employeeForm.controls; }

    onSubmit(): void {
        this.submitted = true;

        if (this.employeeForm.invalid) {
            return;
        }

        const employeeData: Employee = {
            id: this.employeeId ? this.employeeId : Date.now().toString(),
            ...this.employeeForm.value
        };

        if (this.isEditMode && this.employeeId) {
            this.employeeService.updateEmployee(this.employeeId, employeeData).subscribe({
                next: () => this.router.navigate(['/employees']),
                error: (err) => console.error('Error updating employee', err)
            });
        } else {
            this.employeeService.addEmployee(employeeData).subscribe({
                next: () => this.router.navigate(['/employees']),
                error: (err) => console.error('Error adding employee', err)
            });
        }
    }
}
