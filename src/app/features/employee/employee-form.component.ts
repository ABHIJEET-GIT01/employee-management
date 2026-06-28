import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee, EmployeeRole, EmployeeStatus } from '../../core/models/employee.model';

type SimpleEmployeeFormValue = {
  firstName: string;
  lastName: string;
  email: string;
  role: EmployeeRole;
  status: EmployeeStatus;
  hireDate: string;
};

type EmployeeFormGroup = FormGroup<{
  firstName: FormControl<string>;
  lastName: FormControl<string>;
  email: FormControl<string>;
  role: FormControl<EmployeeRole>;
  status: FormControl<EmployeeStatus>;
  hireDate: FormControl<string>;
}>;

@Component({
  standalone: true,
  selector: 'app-employee-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmployeeFormComponent implements OnChanges {
  @Input() employee: Employee | null = null;
  @Output() saveEmployee = new EventEmitter<SimpleEmployeeFormValue>();
  @Output() clearForm = new EventEmitter<void>();

  readonly roles: readonly EmployeeRole[] = ['Engineer', 'People Ops', 'Manager', 'Sales'];
  readonly statuses: readonly EmployeeStatus[] = ['active', 'inactive'];

  private readonly fb = inject(FormBuilder);

  readonly form: EmployeeFormGroup = this.fb.group({
    firstName: this.fb.control('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(40)] }),
    lastName: this.fb.control('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(40)] }),
    email: this.fb.control('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    role: this.fb.control('Engineer' as EmployeeRole, { nonNullable: true, validators: [Validators.required] }),
    status: this.fb.control('active' as EmployeeStatus, { nonNullable: true, validators: [Validators.required] }),
    hireDate: this.fb.control('', { nonNullable: true, validators: [Validators.required] })
  }) as EmployeeFormGroup;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['employee']) {
      this.form.reset(this.toFormValue(this.employee), { emitEvent: false });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saveEmployee.emit(this.form.getRawValue());
  }

  onClear(): void {
    this.clearForm.emit();
    this.form.reset(this.toFormValue(null), { emitEvent: false });
  }

  private toFormValue(employee: Employee | null): SimpleEmployeeFormValue {
    return {
      firstName: (employee as any)?.firstName ?? '',
      lastName: (employee as any)?.lastName ?? '',
      email: (employee as any)?.email ?? '',
      role: (employee as any)?.role ?? 'Engineer',
      status: (employee as any)?.status ?? 'active',
      hireDate: (employee as any)?.hireDate ?? new Date().toISOString().slice(0, 10)
    };
  }
}
