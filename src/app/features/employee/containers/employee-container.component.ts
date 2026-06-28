import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Employee } from '../../../core/models/employee.model';
import { EmployeeStateService } from '../../../core/services/employee-state.service';
import {
  EmployeeFormGroup,
  EmployeeFormValue,
  createEmployeeFormGroup,
  initialEmployeeFormValue
} from '../employee-form.model';
import { PersonalDetailsComponent } from '../personal-details.component';
import { ContactDetailsComponent } from '../contact-details.component';
import { AddressComponent } from '../address.component';
import { EducationComponent } from '../education.component';
import { ExperienceComponent } from '../experience.component';
import { SkillsComponent } from '../skills.component';
import { DocumentsComponent } from '../documents.component';
import { ReviewComponent } from '../review.component';
import { SalaryComponent } from '../salary.component';

@Component({
  standalone: true,
  selector: 'app-employee-container',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgIf,
    NgFor,
    PersonalDetailsComponent,
    ContactDetailsComponent,
    AddressComponent,
    EducationComponent,
    ExperienceComponent,
    SkillsComponent,
    DocumentsComponent,
    ReviewComponent,
    SalaryComponent
  ],
  templateUrl: './employee-container.component.html',
  styles: [
    `
      :host {
        display: block;
        padding: 1rem;
      }

      .employee-shell {
        display: grid;
        gap: 1.5rem;
        grid-template-columns: 320px minmax(0, 1fr);
      }

      .employee-panel {
        border-radius: 1rem;
        border: 1px solid #e2e8f0;
        padding: 1rem;
        background: #ffffff;
      }

      .panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;
      }

      .record-list {
        display: grid;
        gap: 0.5rem;
        list-style: none;
        margin: 0;
        padding: 0;
      }

      .record-item {
        padding: 0.85rem 1rem;
        border-radius: 0.85rem;
        border: 1px solid #e2e8f0;
        cursor: pointer;
        transition: background-color 0.15s ease-in-out;
      }

      .record-item.selected,
      .record-item:hover {
        background-color: #f8fafc;
      }

      .editor-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 1rem;
        margin-bottom: 1.25rem;
      }

      .top-controls {
        display: grid;
        gap: 1rem;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        margin-bottom: 1.5rem;
      }

      .field-stack {
        display: grid;
        gap: 0.5rem;
      }

      .form-state {
        padding: 0.5rem 0.75rem;
        border-radius: 0.75rem;
        background: #f1f5f9;
        font-size: 0.95rem;
      }

      .form-actions {
        display: flex;
        gap: 0.75rem;
        justify-content: flex-end;
        margin-top: 1.5rem;
      }

      button {
        min-width: 10rem;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmployeeContainerComponent {
  private readonly fb = inject(FormBuilder);
  private readonly state = inject(EmployeeStateService);

  readonly employees = this.state.employeeList;
  readonly selectedEmployee = this.state.selectedEmployee;
  readonly form: EmployeeFormGroup = createEmployeeFormGroup(this.fb, initialEmployeeFormValue);
  readonly formStatus = computed(() => (this.form.valid ? 'ready' : 'incomplete'));

  constructor() {
    effect(() => {
      const selected = this.selectedEmployee();
      const resetValue = selected
        ? structuredClone(this.toFormValue(selected)) as any
        : structuredClone(initialEmployeeFormValue) as any;
      this.form.reset(resetValue, { emitEvent: false });
    });
  }

  get personalGroup() {
    return this.form.controls.personal;
  }

  get contactGroup() {
    return this.form.controls.contact;
  }

  get addressGroup() {
    return this.form.controls.address;
  }

  get educationArray(): FormArray {
    return this.form.controls.education;
  }

  get experienceArray(): FormArray {
    return this.form.controls.experience;
  }

  get skillsArray(): FormArray {
    return this.form.controls.skills;
  }

  get salaryGroup() {
    return this.form.controls.salary;
  }

  get documentsArray(): FormArray {
    return this.form.controls.documents;
  }

  selectEmployee(employeeId: string | null): void {
    this.state.selectEmployee(employeeId);
  }

  newEmployee(): void {
    this.state.selectEmployee(null);
    this.form.reset(structuredClone(initialEmployeeFormValue) as any, { emitEvent: false });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.state.saveEmployee(this.form.getRawValue());
    this.state.selectEmployee(null);
  }

  cancel(): void {
    this.newEmployee();
  }

  handleReviewEdit(section: string): void {
    // Simple navigation hint: focus or mark controls in the requested section
    // Here we mark the requested section as touched so errors show and the UI can scroll
    const parts = section.split(/[.\[\]]+/).filter(Boolean);
    let current: any = this.form;
    for (const p of parts) {
      if (!current) break;
      current = current.controls ? current.controls[p] : undefined;
    }
    if (current && current.markAllAsTouched) {
      current.markAllAsTouched();
    }
  }

  trackByEmployee(_index: number, employee: { id: string }): string {
    return employee.id;
  }

  private toFormValue(employee: Employee): EmployeeFormValue {
    const { id, ...formValue } = employee;
    return formValue;
  }

  private cloneFormValue<T extends object>(value: T): T {
    return structuredClone(value) as T;
  }
}
