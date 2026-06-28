import { ChangeDetectionStrategy, Component, Input, Signal, computed, effect, signal } from '@angular/core';
import { AbstractControl, FormControl, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { FormTextInputComponent } from '../../shared/components/form-text-input.component';
import { ContactDetailsFormGroup } from './employee-form.model';

@Component({
  standalone: true,
  selector: 'app-contact-details',
  imports: [CommonModule, ReactiveFormsModule, NgIf, FormTextInputComponent],
  templateUrl: './contact-details.component.html',
  styleUrls: ['./contact-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactDetailsComponent {
  private readonly groupInput = signal<ContactDetailsFormGroup | null>(null);

  @Input({ required: true })
  set group(value: ContactDetailsFormGroup) {
    this.groupInput.set(value);
  }

  readonly groupSignal = computed(() => this.groupInput() as ContactDetailsFormGroup);

  readonly emailId = 'contact-email';
  readonly phoneId = 'contact-phone';
  readonly workPhoneId = 'contact-work-phone';
  readonly alternatePhoneId = 'contact-alternate-phone';
  readonly emergencyContactNameId = 'contact-emergency-name';
  readonly emergencyContactPhoneId = 'contact-emergency-phone';
  readonly otpCodeId = 'contact-otp';

  readonly emailErrorId = 'contact-email-error';
  readonly phoneErrorId = 'contact-phone-error';
  readonly alternatePhoneErrorId = 'contact-alternate-phone-error';
  readonly emergencyPhoneErrorId = 'contact-emergency-phone-error';
  readonly otpErrorId = 'contact-otp-error';

  readonly errorMessages = {
    email: {
      required: 'Email is required.',
      email: 'Enter a valid email address.'
    },
    phone: {
      required: 'Phone number is required.',
      invalidPhone: 'Enter a valid phone number.'
    },
    alternatePhone: {
      invalidPhone: 'Enter a valid alternate phone number.'
    },
    emergencyContactPhone: {
      invalidPhone: 'Enter a valid emergency contact phone.'
    },
    otpCode: {
      pattern: 'Enter a 6-digit OTP code.'
    }
  };

  constructor() {
    effect(() => {
      const form = this.groupSignal();
      form.controls.email.setValidators([Validators.required, Validators.email]);
      form.controls.phone.setValidators([Validators.required, ContactDetailsComponent.phoneValidator]);
      form.controls.workPhone.setValidators([ContactDetailsComponent.optionalPhoneValidator]);
      form.controls.alternatePhone.setValidators([ContactDetailsComponent.optionalPhoneValidator]);
      form.controls.emergencyContactName.setValidators([Validators.maxLength(60)]);
      form.controls.emergencyContactPhone.setValidators([ContactDetailsComponent.optionalPhoneValidator]);
      form.controls.otpCode.setValidators([ContactDetailsComponent.otpValidator]);

      Object.values(form.controls).forEach((control) => {
        control.updateValueAndValidity({ onlySelf: true, emitEvent: false });
      });
    });
  }

  get email(): FormControl<string> {
    return this.groupSignal().controls.email;
  }

  get phone(): FormControl<string> {
    return this.groupSignal().controls.phone;
  }

  get workPhone(): FormControl<string> {
    return this.groupSignal().controls.workPhone;
  }

  get alternatePhone(): FormControl<string> {
    return this.groupSignal().controls.alternatePhone;
  }

  get emergencyContactName(): FormControl<string> {
    return this.groupSignal().controls.emergencyContactName;
  }

  get emergencyContactPhone(): FormControl<string> {
    return this.groupSignal().controls.emergencyContactPhone;
  }

  get otpCode(): FormControl<string> {
    return this.groupSignal().controls.otpCode;
  }

  get hasEmailError(): boolean {
    return this.email.invalid && this.email.touched;
  }

  get hasPhoneError(): boolean {
    return this.phone.invalid && this.phone.touched;
  }

  get hasAlternatePhoneError(): boolean {
    return this.alternatePhone.invalid && this.alternatePhone.touched;
  }

  get hasEmergencyPhoneError(): boolean {
    return this.emergencyContactPhone.invalid && this.emergencyContactPhone.touched;
  }

  get hasOtpError(): boolean {
    return this.otpCode.invalid && this.otpCode.touched;
  }

  getControlError(control: AbstractControl, messages: Record<string, string>): string {
    if (!control.errors) {
      return '';
    }

    const key = Object.keys(control.errors).find((error) => error in messages);
    return key ? messages[key] : 'This field is invalid.';
  }

  static phoneValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value?.trim();
    if (!value) {
      return { required: true };
    }
    const valid = /^[0-9+()\-\s]{7,20}$/.test(value);
    return valid ? null : { invalidPhone: true };
  }

  static optionalPhoneValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value?.trim();
    if (!value) {
      return null;
    }
    const valid = /^[0-9+()\-\s]{7,20}$/.test(value);
    return valid ? null : { invalidPhone: true };
  }

  static otpValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value?.trim();
    if (!value) {
      return null;
    }
    const valid = /^\d{6}$/.test(value);
    return valid ? null : { pattern: true };
  }
}
