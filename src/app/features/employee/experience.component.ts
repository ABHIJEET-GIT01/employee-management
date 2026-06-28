import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormTextInputComponent } from '../../shared/components/form-text-input.component';
import { createExperienceFormGroup, ExperienceFormGroup } from './employee-form.model';

@Component({
  standalone: true,
  selector: 'app-experience',
  imports: [CommonModule, ReactiveFormsModule, NgIf, NgFor, FormTextInputComponent],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {
  @Input({ required: true }) experience!: FormArray<ExperienceFormGroup>;

  private readonly fb = inject(FormBuilder);

  addRecord(): void {
    this.experience.push(createExperienceFormGroup(this.fb));
  }

  removeRecord(index: number): void {
    this.experience.removeAt(index);
  }

  trackByIndex(_index: number): number {
    return _index;
  }

  isCurrent(record: ExperienceFormGroup): boolean {
    return !record.controls.endDate.value;
  }

  toggleCurrent(record: ExperienceFormGroup, isCurrent: boolean): void {
    const endDateControl = record.controls.endDate;
    if (isCurrent) {
      endDateControl.reset('', { emitEvent: false });
      endDateControl.disable({ emitEvent: false });
    } else {
      endDateControl.enable({ emitEvent: false });
    }
  }

  getDuration(record: ExperienceFormGroup): string {
    const start = record.controls.startDate.value;
    const end = record.controls.endDate.value || new Date().toISOString().slice(0, 10);
    if (!start) {
      return 'Start date required to calculate experience.';
    }

    const duration = this.calculateDuration(start, end);
    return duration ? `${duration} total` : 'Provide valid dates to calculate experience.';
  }

  getControlError(control: AbstractControl): string {
    if (!control.errors) {
      return '';
    }
    const errors = control.errors;
    if (errors['required']) {
      return 'This field is required.';
    }
    if (errors['maxlength']) {
      return `Maximum length is ${errors['maxlength'].requiredLength}.`;
    }
    return 'This field is invalid.';
  }

  private calculateDuration(start: string, end: string): string {
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime()) || endDate < startDate) {
      return '';
    }

    const months = (endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth());
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years > 0 && remainingMonths > 0) {
      return `${years} yr ${remainingMonths} mo`;
    }
    if (years > 0) {
      return `${years} yr`;
    }
    return `${remainingMonths} mo`;
  }
}
