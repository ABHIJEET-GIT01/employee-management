import { AbstractControl, FormArray, FormGroup, ValidationErrors } from '@angular/forms';

export type ValidationMessageMap = Record<string, string>;

export function getControlError(control: AbstractControl, messages: ValidationMessageMap): string {
  if (!control.errors) {
    return '';
  }

  const errorKey = Object.keys(control.errors).find((errorKey) => errorKey in messages);
  return errorKey ? messages[errorKey] : 'This field is invalid.';
}

export function normalizeFormPath(path: string): string {
  return path.replace(/\[(\d+)\]/g, '.$1');
}

export function collectInvalidControlPaths(control: AbstractControl, prefix = ''): string[] {
  const results: string[] = [];

  if (control.invalid && control.errors) {
    results.push(prefix || 'root');
  }

  const controls = (control as FormGroup | FormArray).controls;

  if (Array.isArray(controls)) {
    controls.forEach((childControl, index) => {
      const childPath = prefix ? `${prefix}[${index}]` : `[${index}]`;
      results.push(...collectInvalidControlPaths(childControl, childPath));
    });
  } else if (typeof controls === 'object' && controls !== null) {
    Object.keys(controls).forEach((key) => {
      const childControl = controls[key];
      const childPath = prefix ? `${prefix}.${key}` : key;
      results.push(...collectInvalidControlPaths(childControl, childPath));
    });
  }

  return results;
}

const phonePattern = /^[0-9+()\-\s]{7,20}$/;
const otpPattern = /^\d{6}$/;

export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  if (!value) {
    return { required: true };
  }
  return phonePattern.test(value) ? null : { invalidPhone: true };
}

export function optionalPhoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  if (!value) {
    return null;
  }
  return phonePattern.test(value) ? null : { invalidPhone: true };
}

export function otpValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  if (!value) {
    return null;
  }
  return otpPattern.test(value) ? null : { pattern: true };
}

export function adultBirthDateValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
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

  if (age < 18 || (age === 18 && (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)))) {
    return { underage: true };
  }

  return null;
}
