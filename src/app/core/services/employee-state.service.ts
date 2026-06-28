import { computed, Injectable, signal } from '@angular/core';
import { Employee, EmployeeFormValue } from '../models/employee.model';

const initialEmployees: readonly Employee[] = [
  {
    id: 'edf7e3a1-3ddf-4fc9-8d31-79b5061c5f9e',
    status: 'active',
    role: 'Engineer',
    personal: {
      firstName: 'Ava',
      lastName: 'Choi',
      title: 'Senior Engineer',
      birthDate: '1991-03-18',
      gender: 'female'
    },
    contact: {
      email: 'ava.choi@enterprise.com',
      phone: '+1 555 123 4567',
      workPhone: '+1 555 765 4321',
      alternatePhone: '+1 555 321 7654',
      emergencyContactName: 'Jordan Blake',
      emergencyContactPhone: '+1 555 888 7777',
      otpCode: '123456'
    },
    address: {
      sameAsPermanent: true,
      permanent: {
        line1: '124 Innovation Drive',
        line2: 'Suite 400',
        city: 'Austin',
        state: 'Texas',
        postalCode: '78701',
        country: 'USA'
      },
      current: {
        line1: '124 Innovation Drive',
        line2: 'Suite 400',
        city: 'Austin',
        state: 'Texas',
        postalCode: '78701',
        country: 'USA'
      }
    },
    education: [
      {
        school: 'State University',
        degree: 'B.Sc. Computer Science',
        fieldOfStudy: 'Software Engineering',
        graduationYear: '2013'
      }
    ],
    experience: [
      {
        organization: 'Enterprise Tech',
        title: 'Software Engineer',
        startDate: '2014-05-01',
        endDate: '2018-12-31',
        description: 'Built internal web apps for operations and HR.'
      }
    ],
    skills: [
      { name: 'TypeScript', yearsExperience: 5, rating: 5 },
      { name: 'Angular', yearsExperience: 4, rating: 4 },
      { name: 'Team leadership', yearsExperience: 6, rating: 5 }
    ],
    salary: {
      baseAnnual: 135000,
      bonusAnnual: 15000,
      currency: 'USD',
      employmentType: 'fulltime'
    },
    documents: [
      {
        name: 'Resume',
        type: 'Resume',
        uploadedOn: '2024-08-01'
      }
    ]
  },
  {
    id: '5b8c2f2f-e4e9-47b2-8b28-4e5f9d0c29d4',
    status: 'active',
    role: 'Manager',
    personal: {
      firstName: 'Marcus',
      lastName: 'Reed',
      title: 'Engineering Manager',
      birthDate: '1985-11-22',
      gender: 'male'
    },
    contact: {
      email: 'marcus.reed@enterprise.com',
      phone: '+1 555 234 5678',
      workPhone: '+1 555 876 5432',
      alternatePhone: '+1 555 678 1234',
      emergencyContactName: 'Linda Patel',
      emergencyContactPhone: '+1 555 222 3333',
      otpCode: '654321'
    },
    address: {
      sameAsPermanent: true,
      permanent: {
        line1: '980 Downtown Blvd',
        line2: 'Floor 7',
        city: 'Chicago',
        state: 'Texas',
        postalCode: '60601',
        country: 'USA'
      },
      current: {
        line1: '980 Downtown Blvd',
        line2: 'Floor 7',
        city: 'Chicago',
        state: 'Texas',
        postalCode: '60601',
        country: 'USA'
      }
    },
    education: [
      {
        school: 'Tech Institute',
        degree: 'M.B.A.',
        fieldOfStudy: 'Business Management',
        graduationYear: '2011'
      }
    ],
    experience: [
      {
        organization: 'Global Solutions',
        title: 'Product Lead',
        startDate: '2012-02-01',
        endDate: '2017-08-31',
        description: 'Managed product delivery for enterprise SaaS solutions.'
      }
    ],
    skills: [
      { name: 'People management', yearsExperience: 8, rating: 5 },
      { name: 'Roadmapping', yearsExperience: 6, rating: 4 },
      { name: 'Stakeholder communication', yearsExperience: 7, rating: 5 }
    ],
    salary: {
      baseAnnual: 155000,
      bonusAnnual: 20000,
      currency: 'USD',
      employmentType: 'fulltime'
    },
    documents: [
      {
        name: 'Certification',
        type: 'Certification',
        uploadedOn: '2023-10-15'
      }
    ]
  },
  {
    id: '81d728f5-6c2a-42c7-8129-9f4a4dc6d09f',
    status: 'inactive',
    role: 'People Ops',
    personal: {
      firstName: 'Nina',
      lastName: 'Alonso',
      title: 'People Operations Lead',
      birthDate: '1990-06-12',
      gender: 'female'
    },
    contact: {
      email: 'nina.alonso@enterprise.com',
      phone: '+1 555 345 6789',
      workPhone: '+1 555 987 6543',
      alternatePhone: '+1 555 111 2222',
      emergencyContactName: 'Oscar Ruiz',
      emergencyContactPhone: '+1 555 444 5555',
      otpCode: '789012'
    },
    address: {
      sameAsPermanent: true,
      permanent: {
        line1: '210 Riverfront Road',
        line2: 'Apt 2B',
        city: 'Seattle',
        state: 'Washington',
        postalCode: '98101',
        country: 'USA'
      },
      current: {
        line1: '210 Riverfront Road',
        line2: 'Apt 2B',
        city: 'Seattle',
        state: 'Washington',
        postalCode: '98101',
        country: 'USA'
      }
    },
    education: [
      {
        school: 'Business College',
        degree: 'B.A. Human Resources',
        fieldOfStudy: 'Human Resource Management',
        graduationYear: '2012'
      }
    ],
    experience: [
      {
        organization: 'PeopleFirst',
        title: 'HR Specialist',
        startDate: '2013-07-01',
        endDate: '2020-09-30',
        description: 'Supported recruiting and talent operations for distributed teams.'
      }
    ],
    skills: [
      { name: 'Recruiting', yearsExperience: 5, rating: 5 },
      { name: 'Onboarding', yearsExperience: 4, rating: 4 },
      { name: 'Employee experience', yearsExperience: 3, rating: 4 }
    ],
    salary: {
      baseAnnual: 90000,
      bonusAnnual: 5000,
      currency: 'USD',
      employmentType: 'fulltime'
    },
    documents: [
      {
        name: 'ID',
        type: 'ID',
        uploadedOn: '2022-05-31'
      }
    ]
  }
];

@Injectable({ providedIn: 'root' })
export class EmployeeStateService {
  private readonly employees = signal<readonly Employee[]>(initialEmployees);
  private readonly selectedEmployeeId = signal<string | null>(initialEmployees[0]?.id ?? null);

  readonly employeeList = this.employees.asReadonly();
  readonly selectedEmployee = computed(() => {
    const selectedId = this.selectedEmployeeId();
    return selectedId ? this.employees().find((employee) => employee.id === selectedId) ?? null : null;
  });
  readonly employeeCount = computed(() => this.employees().length);

  selectEmployee(employeeId: string | null): void {
    this.selectedEmployeeId.set(employeeId);
  }

  saveEmployee(formValue: EmployeeFormValue): void {
    const existing = this.selectedEmployee();

    if (existing) {
      this.employees.set(
        this.employees().map((employee) =>
          employee.id === existing.id ? { ...employee, ...formValue } : employee
        )
      );
      return;
    }

    this.employees.set([
      ...this.employees(),
      {
        id: crypto.randomUUID(),
        ...formValue
      }
    ]);
  }

  deleteEmployee(employeeId: string): void {
    this.employees.update((employees) => employees.filter((employee) => employee.id !== employeeId));
    if (this.selectedEmployeeId() === employeeId) {
      this.selectedEmployeeId.set(null);
    }
  }
}
