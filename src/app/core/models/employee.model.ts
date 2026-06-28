export type EmployeeStatus = 'active' | 'inactive' | 'archived';
export type EmployeeRole = 'Engineer' | 'People Ops' | 'Manager' | 'Sales' | 'Finance';
export type EmploymentType = 'fulltime' | 'parttime' | 'contract';
export type Gender = 'female' | 'male' | 'other';
export type DocumentType = 'Resume' | 'Certification' | 'ID' | 'Other';

export interface EducationRecord {
  readonly school: string;
  readonly degree: string;
  readonly fieldOfStudy: string;
  readonly graduationYear: string;
}

export interface ExperienceRecord {
  readonly organization: string;
  readonly title: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly description: string;
}

export interface DocumentRecord {
  readonly name: string;
  readonly type: DocumentType;
  readonly uploadedOn: string;
}

export interface PersonalInfo {
  readonly firstName: string;
  readonly lastName: string;
  readonly title: string;
  readonly birthDate: string;
  readonly gender: Gender;
}

export interface ContactInfo {
  readonly email: string;
  readonly phone: string;
  readonly workPhone: string;
  readonly alternatePhone: string;
  readonly emergencyContactName: string;
  readonly emergencyContactPhone: string;
  readonly otpCode: string;
}

export interface AddressInfo {
  readonly line1: string;
  readonly line2: string;
  readonly city: string;
  readonly state: string;
  readonly postalCode: string;
  readonly country: string;
}

export interface AddressSection {
  readonly sameAsPermanent: boolean;
  readonly permanent: AddressInfo;
  readonly current: AddressInfo;
}

export interface SkillRecord {
  readonly name: string;
  readonly yearsExperience: number;
  readonly rating: 1 | 2 | 3 | 4 | 5;
}

export interface SalaryInfo {
  readonly baseAnnual: number;
  readonly bonusAnnual: number;
  readonly ctcAnnual?: number;
  readonly allowancesAnnual?: number;
  readonly pfAnnual?: number;
  readonly taxAnnual?: number;
  readonly currency: 'USD' | 'EUR' | 'GBP';
  readonly employmentType: EmploymentType;
}

export interface Employee {
  readonly id: string;
  readonly status: EmployeeStatus;
  readonly role: EmployeeRole;
  readonly personal: PersonalInfo;
  readonly contact: ContactInfo;
  readonly address: AddressSection;
  readonly education: readonly EducationRecord[];
  readonly experience: readonly ExperienceRecord[];
  readonly skills: readonly SkillRecord[];
  readonly salary: SalaryInfo;
  readonly documents: readonly DocumentRecord[];
}

export type EmployeeFormValue = Omit<Employee, 'id'>;
