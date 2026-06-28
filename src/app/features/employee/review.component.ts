import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { EmployeeFormGroup } from './employee-form.model';

@Component({
  standalone: true,
  selector: 'app-review',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './review.component.html',
  styleUrls: ['./review.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReviewComponent {
  @Input({ required: true }) form!: EmployeeFormGroup;
  @Output() edit = new EventEmitter<string>();
  @Output() submit = new EventEmitter<void>();

  // Provide a compact validation summary: list of invalid control paths
  validationSummary(): string[] {
    const results: string[] = [];

    function walk(prefix: string, control: any) {
      if (!control) return;
      if (control.invalid && control.errors) {
        results.push(prefix || 'root');
      }
      if (control.controls) {
        for (const key of Object.keys(control.controls)) {
          walk(prefix ? `${prefix}.${key}` : key, control.controls[key]);
        }
      }
      if (Array.isArray(control.controls)) {
        control.controls.forEach((c: any, i: number) => walk(`${prefix}[${i}]`, c));
      }
    }

    walk('', this.form);
    return results;
  }

  triggerEdit(section: string) {
    this.edit.emit(section);
  }

  triggerSubmit() {
    this.form.markAllAsTouched();
    if (this.form.valid) {
      this.submit.emit();
    }
  }
}
