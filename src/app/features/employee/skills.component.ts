import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormTextInputComponent } from '../../shared/components/form-text-input.component';
import { createSkillFormGroup, SkillFormGroup } from './employee-form.model';

const skillOptions = [
  'TypeScript',
  'Angular',
  'React',
  'Node.js',
  'Product design',
  'People management',
  'Communication',
  'Data analytics',
  'UX research'
] as const;

@Component({
  standalone: true,
  selector: 'app-skills',
  imports: [CommonModule, ReactiveFormsModule, NgIf, NgFor, FormTextInputComponent],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {
  @Input({ required: true }) skills!: FormArray<SkillFormGroup>;

  private readonly fb = inject(FormBuilder);
  readonly skillOptions = skillOptions;
  readonly ratingOptions = [1, 2, 3, 4, 5] as const;

  addSkill(): void {
    this.skills.push(createSkillFormGroup(this.fb));
  }

  removeSkill(index: number): void {
    this.skills.removeAt(index);
  }

  trackByIndex(_index: number): number {
    return _index;
  }

  getFilterOptions(currentName: string): readonly string[] {
    const query = currentName?.trim().toLowerCase() ?? '';
    return skillOptions.filter(
      (option) => option.toLowerCase().includes(query) && option.toLowerCase() !== query
    );
  }

  getControlError(control: AbstractControl): string {
    if (!control.errors) {
      return '';
    }
    const errors = control.errors;
    if (errors['required']) {
      return 'This field is required.';
    }
    if (errors['min']) {
      return 'Value is too low.';
    }
    if (errors['max']) {
      return 'Value is too high.';
    }
    if (errors['maxlength']) {
      return `Maximum length is ${errors['maxlength'].requiredLength}.`;
    }
    return 'This field is invalid.';
  }
}
