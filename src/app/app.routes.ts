import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Employee Management',
    loadComponent: () => import('./features/employee/containers/employee-container.component').then((m) => m.EmployeeContainerComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

