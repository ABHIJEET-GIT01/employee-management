import { ChangeDetectionStrategy, Component, Input, Signal, computed, effect, signal } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { AbstractControl, FormControl, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { FormTextInputComponent } from '../../shared/components/form-text-input.component';
import { PersonalDetailsFormGroup } from './employee-form.model';

@Component({
  standalone: true,
  selector: 'app-personal-details',
  imports: [CommonModule, ReactiveFormsModule, NgIf, FormTextInputComponent],
  templateUrl: './personal-details.component.html',
  styleUrls: ['./personal-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PersonalDetailsComponent {
  private readonly groupInput = signal<PersonalDetailsFormGroup | null>(null);

  @Input({ required: true })
  set group(value: PersonalDetailsFormGroup) {
    this.groupInput.set(value);
  }

  readonly groupSignal = computed(() => this.groupInput() as PersonalDetailsFormGroup);

  readonly firstNameId = 'first-name';
  readonly lastNameId = 'last-name';
  readonly titleId = 'title';
  readonly birthDateId = 'birth-date';
  readonly genderId = 'gender';
  readonly firstNameErrorId = 'first-name-error';
  readonly lastNameErrorId = 'last-name-error';
  readonly birthDateErrorId = 'birth-date-error';

  readonly errorMessages = {
    firstName: {
      required: 'First name is required.',
      maxlength: 'First name cannot exceed 60 characters.'
    },
    lastName: {
      required: 'Last name is required.',
      maxlength: 'Last name cannot exceed 60 characters.'
    },
    birthDate: {
      required: 'Birth date is required.',
      invalidDate: 'Enter a valid birth date.',
      futureDate: 'Birth date cannot be in the future.',
      underage: 'Employee must be at least 18 years old.'
    }
  };

  constructor() {
    effect(() => {
      const control = this.groupSignal().controls.birthDate;
      control.setValidators([Validators.required, PersonalDetailsComponent.adultBirthDateValidator]);
      control.updateValueAndValidity({ onlySelf: true, emitEvent: false });
    });
  }

  get firstName(): FormControl<string> {
    return this.groupSignal().controls.firstName;
  }

  get lastName(): FormControl<string> {
    return this.groupSignal().controls.lastName;
  }

  get birthDate(): FormControl<string> {
    return this.groupSignal().controls.birthDate;
  }

  get hasFirstNameError(): boolean {
    return this.firstName.invalid && this.firstName.touched;
  }

  get hasLastNameError(): boolean {
    return this.lastName.invalid && this.lastName.touched;
  }

  get hasBirthDateError(): boolean {
    return this.birthDate.invalid && this.birthDate.touched;
  }

  getBirthDateError(): string {
    return this.getControlError(this.birthDate, this.errorMessages.birthDate);
  }

  getControlError(control: AbstractControl, messages: Record<string, string>): string {
    if (!control.errors) {
      return '';
    }

    const errorKey = Object.keys(control.errors).find((key) => key in messages);
    return errorKey ? messages[errorKey] : 'This field is invalid.';
  }

  static adultBirthDateValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) {
      return null;
    }

    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return { invalidDate: true };
    }

    const today = new Date();
    if (parsed > today) {
      return { futureDate: true };
    }

    const age = today.getFullYear() - parsed.getFullYear();
    const monthDiff = today.getMonth() - parsed.getMonth();
    const dayDiff = today.getDate() - parsed.getDate();

    if (age < 18 || (age === 18 && monthDiff < 0) || (age === 18 && monthDiff === 0 && dayDiff < 0)) {
      return { underage: true };
    }

    return null;
  }
}
