import { ChangeDetectionStrategy, Component, EventEmitter, forwardRef, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-form-text-input',
  imports: [CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormTextInputComponent),
      multi: true
    }
  ],
  template: `
    <label [for]="inputId" class="form-label">{{ label }}</label>
    <input
      [id]="inputId"
      [type]="type"
      [placeholder]="placeholder"
      [value]="value"
      [disabled]="isDisabled"
      [attr.aria-describedby]="ariaDescribedBy"
      [attr.aria-invalid]="ariaInvalid"
      (input)="onInput($event.target.value)"
      (blur)="touch()"
      class="form-input"
    />
  `,
  styles: [
    `
      :host {
        display: grid;
        gap: 0.5rem;
      }

      .form-label {
        font-size: 0.95rem;
        font-weight: 600;
        color: #0f172a;
      }

      .form-input {
        width: 100%;
        min-height: 3rem;
        padding: 0.85rem 1rem;
        border-radius: 0.75rem;
        border: 1px solid #cbd5e1;
        font: inherit;
        color: #0f172a;
      }

      .form-input:focus {
        outline: 3px solid rgba(59, 130, 246, 0.32);
        outline-offset: 2px;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormTextInputComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type: 'text' | 'email' | 'tel' | 'date' | 'number' = 'text';
  @Input() inputId = '';
  @Input() ariaDescribedBy = '';
  @Input() ariaInvalid = 'false';
  @Output() focused = new EventEmitter<void>();

  value: string | number = '';
  isDisabled = false;
  private onChange = (_value: string | number) => {};
  private onTouched = () => {};

  writeValue(value: string | number | null): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string | number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  touch(): void {
    this.onTouched();
    this.focused.emit();
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  onInput(value: string): void {
    this.value = value;

    if (this.type === 'number') {
      const parsed = Number(value);
      this.onChange(value === '' ? 0 : Number.isFinite(parsed) ? parsed : 0);
      return;
    }

    this.onChange(value);
  }
}
