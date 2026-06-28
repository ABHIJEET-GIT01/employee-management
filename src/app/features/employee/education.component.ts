import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormTextInputComponent } from '../../shared/components/form-text-input.component';
import { createEducationFormGroup, EducationFormGroup } from './employee-form.model';

@Component({
  standalone: true,
  selector: 'app-education',
  imports: [CommonModule, ReactiveFormsModule, NgIf, NgFor, FormTextInputComponent],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationComponent {
  @Input({ required: true }) education!: FormArray<EducationFormGroup>;

  private readonly fb = inject(FormBuilder);

  addRecord(): void {
    this.education.push(createEducationFormGroup(this.fb));
  }

  removeRecord(index: number): void {
    this.education.removeAt(index);
  }

  trackByIndex(_index: number): number {
    return _index;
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
    if (errors['pattern']) {
      return 'Enter a valid year.';
    }
    return 'This field is invalid.';
  }
}
