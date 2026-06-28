import { ChangeDetectionStrategy, Component, Input, OnInit, computed } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { FormTextInputComponent } from '../../shared/components/form-text-input.component';
import { SalaryFormGroup } from './employee-form.model';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  standalone: true,
  selector: 'app-salary',
  imports: [CommonModule, ReactiveFormsModule, FormTextInputComponent],
  templateUrl: './salary.component.html',
  styleUrls: ['./salary.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SalaryComponent {
  @Input({ required: true }) group!: SalaryFormGroup;

  // Signals for each numeric input (connected to control valueChanges)
  base$ = () => 0 as number;
  bonus$ = () => 0 as number;
  ctc$ = () => 0 as number;
  allowances$ = () => 0 as number;
  pf$ = () => 0 as number;
  tax$ = () => 0 as number;

  gross = computed(() => 0 as number);
  deductions = computed(() => 0 as number);
  netPay = computed(() => 0 as number);

  ngOnInit(): void {
    const g = this.group;
    const baseCtrl = g.controls.baseAnnual;
    const bonusCtrl = g.controls.bonusAnnual;
    const ctcCtrl = g.controls.ctcAnnual;
    const allowancesCtrl = g.controls.allowancesAnnual;
    const pfCtrl = g.controls.pfAnnual;
    const taxCtrl = g.controls.taxAnnual;

    // create signals from control valueChanges with initial values
    this.base$ = toSignal(baseCtrl.valueChanges, { initialValue: baseCtrl.value ?? 0 });
    this.bonus$ = toSignal(bonusCtrl.valueChanges, { initialValue: bonusCtrl.value ?? 0 });
    this.ctc$ = toSignal(ctcCtrl.valueChanges, { initialValue: ctcCtrl.value ?? 0 });
    this.allowances$ = toSignal(allowancesCtrl.valueChanges, { initialValue: allowancesCtrl.value ?? 0 });
    this.pf$ = toSignal(pfCtrl.valueChanges, { initialValue: pfCtrl.value ?? 0 });
    this.tax$ = toSignal(taxCtrl.valueChanges, { initialValue: taxCtrl.value ?? 0 });

    this.gross = computed(() => {
      // gross pay: base + bonus + allowances
      return Number(this.base$()) + Number(this.bonus$()) + Number(this.allowances$());
    });

    this.deductions = computed(() => {
      return Number(this.pf$()) + Number(this.tax$());
    });

    this.netPay = computed(() => {
      // prefer CTC if provided, otherwise compute from components
      const ctcVal = Number(this.ctc$());
      if (ctcVal > 0) {
        return ctcVal - Number(this.deductions());
      }
      return Number(this.gross()) - Number(this.deductions());
    });
  }
}
