import { ChangeDetectionStrategy, Component, Input, Signal, computed, effect, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormTextInputComponent } from '../../shared/components/form-text-input.component';
import { AddressFormGroup } from './employee-form.model';

const countryOptions = ['USA', 'Canada', 'UK'] as const;

type Country = (typeof countryOptions)[number];

type State =
  | 'California'
  | 'Texas'
  | 'New York'
  | 'Ontario'
  | 'Quebec'
  | 'Alberta'
  | 'England'
  | 'Wales'
  | 'Scotland';

const statesByCountry: Record<Country, readonly string[]> = {
  USA: ['California', 'Texas', 'New York'],
  Canada: ['Ontario', 'Quebec', 'Alberta'],
  UK: ['England', 'Wales', 'Scotland']
};

const citiesByState: Record<State, readonly string[]> = {
  California: ['San Francisco', 'Los Angeles', 'San Diego'],
  Texas: ['Austin', 'Dallas', 'Houston'],
  'New York': ['New York City', 'Buffalo', 'Rochester'],
  Ontario: ['Toronto', 'Ottawa', 'Hamilton'],
  Quebec: ['Montreal', 'Quebec City', 'Laval'],
  Alberta: ['Calgary', 'Edmonton', 'Red Deer'],
  England: ['London', 'Manchester', 'Bristol'],
  Wales: ['Cardiff', 'Swansea', 'Newport'],
  Scotland: ['Edinburgh', 'Glasgow', 'Aberdeen']
};

@Component({
  standalone: true,
  selector: 'app-address',
  imports: [CommonModule, ReactiveFormsModule, NgIf, NgFor, FormTextInputComponent],
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddressComponent {
  private readonly groupInput = signal<AddressFormGroup | null>(null);

  @Input({ required: true })
  set group(value: AddressFormGroup) {
    this.groupInput.set(value);
  }

  readonly groupSignal = computed(() => this.groupInput() as AddressFormGroup);

  readonly countryOptions = countryOptions;
  readonly statesByCountry = statesByCountry;
  readonly citiesByState = citiesByState;

  readonly permanentCountry = computed(() => this.groupSignal().controls.permanent.controls.country.value);
  readonly permanentState = computed(() => this.groupSignal().controls.permanent.controls.state.value);
  readonly currentCountry = computed(() => this.groupSignal().controls.current.controls.country.value);
  readonly currentState = computed(() => this.groupSignal().controls.current.controls.state.value);

  readonly permanentStates = computed(() => statesByCountry[this.permanentCountry() as Country] ?? []);
  readonly permanentCities = computed(() => citiesByState[this.permanentState() as State] ?? []);
  readonly currentStates = computed(() => statesByCountry[this.currentCountry() as Country] ?? []);
  readonly currentCities = computed(() => citiesByState[this.currentState() as State] ?? []);

  readonly errorMessages = {
    line1: 'Address line 1 is required.',
    city: 'City is required.',
    state: 'State is required.',
    postalCode: 'Postal code is required and must be valid.',
    country: 'Country selection is required.'
  };

  constructor() {
    effect(() => {
      const form = this.groupSignal();
      const sameAsPermanent = form.controls.sameAsPermanent.value;
      const permanent = form.controls.permanent;
      const current = form.controls.current;

      if (sameAsPermanent) {
        current.patchValue(permanent.getRawValue(), { emitEvent: false });
        current.disable({ emitEvent: false });
      } else {
        current.enable({ emitEvent: false });
      }

      current.controls.country.updateValueAndValidity({ onlySelf: true, emitEvent: false });
      current.controls.state.updateValueAndValidity({ onlySelf: true, emitEvent: false });
      current.controls.city.updateValueAndValidity({ onlySelf: true, emitEvent: false });
      current.controls.postalCode.updateValueAndValidity({ onlySelf: true, emitEvent: false });
    });

    effect(() => {
      const permanentCountry = this.permanentCountry();
      this.syncDependentControl(this.groupSignal().controls.permanent.controls.state, permanentCountry, statesByCountry);
      const permanentState = this.permanentState();
      this.syncDependentControl(this.groupSignal().controls.permanent.controls.city, permanentState, citiesByState);
    });

    effect(() => {
      const currentCountry = this.currentCountry();
      this.syncDependentControl(this.groupSignal().controls.current.controls.state, currentCountry, statesByCountry);
      const currentState = this.currentState();
      this.syncDependentControl(this.groupSignal().controls.current.controls.city, currentState, citiesByState);
    });
  }

  get permanentGroup(): FormGroup {
    return this.groupSignal().controls.permanent;
  }

  get currentGroup(): FormGroup {
    return this.groupSignal().controls.current;
  }

  get sameAsPermanent(): FormControl<boolean> {
    return this.groupSignal().controls.sameAsPermanent;
  }

  get hasPermanentErrors(): boolean {
    const group = this.permanentGroup;
    return group.invalid && group.touched;
  }

  get hasCurrentErrors(): boolean {
    const group = this.currentGroup;
    return group.invalid && group.touched;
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
      return 'Enter a valid value.';
    }
    return 'This field is invalid.';
  }

  private syncDependentControl(control: FormControl<string>, value: string, map: Record<string, readonly string[]>): void {
    const options = map[value as keyof typeof map] ?? [];
    if (control.value && !options.includes(control.value)) {
      control.setValue('', { emitEvent: false });
    }
  }
}
