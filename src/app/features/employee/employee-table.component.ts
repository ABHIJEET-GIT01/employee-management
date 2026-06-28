import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../core/models/employee.model';

@Component({
  standalone: true,
  selector: 'app-employee-table',
  imports: [CommonModule],
  templateUrl: './employee-table.component.html',
  styleUrls: ['./employee-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmployeeTableComponent {
  @Input({ required: true }) employees: readonly Employee[] = [];
  @Input() selectedEmployeeId: string | null = null;
  @Output() selectEmployee = new EventEmitter<string>();
  @Output() deleteEmployee = new EventEmitter<string>();

  onSelect(employeeId: string): void {
    this.selectEmployee.emit(employeeId);
  }

  onDelete(employeeId: string): void {
    this.deleteEmployee.emit(employeeId);
  }

  trackById(_index: number, employee: Employee): string {
    return employee.id;
  }
}
