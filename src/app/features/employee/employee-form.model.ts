import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import {
  DocumentRecord,
  EducationRecord,
  Employee,
  EmployeeRole,
  EmployeeStatus,
  EmploymentType,
  ExperienceRecord,
  Gender,
  DocumentType
} from '../../core/models/employee.model';
import {
  adultBirthDateValidator,
  optionalPhoneValidator,
  otpValidator,
  phoneValidator
} from '../../shared/form-validation';

export type EmployeeFormValue = Omit<Employee, 'id'>;

export interface EducationFormGroup extends FormGroup<{
  school: FormControl<string>;
  degree: FormControl<string>;
  fieldOfStudy: FormControl<string>;
  graduationYear: FormControl<string>;
}> {}

export interface ExperienceFormGroup extends FormGroup<{
  organization: FormControl<string>;
  title: FormControl<string>;
  startDate: FormControl<string>;
  endDate: FormControl<string>;
  description: FormControl<string>;
}> {}

export interface DocumentFormGroup extends FormGroup<{
  name: FormControl<string>;
  type: FormControl<DocumentType>;
  uploadedOn: FormControl<string>;
}> {}

export interface PersonalDetailsFormGroup extends FormGroup<{
  firstName: FormControl<string>;
  lastName: FormControl<string>;
  title: FormControl<string>;
  birthDate: FormControl<string>;
  gender: FormControl<Gender>;
}> {}

export interface ContactDetailsFormGroup extends FormGroup<{
  email: FormControl<string>;
  phone: FormControl<string>;
  workPhone: FormControl<string>;
  alternatePhone: FormControl<string>;
  emergencyContactName: FormControl<string>;
  emergencyContactPhone: FormControl<string>;
  otpCode: FormControl<string>;
}> {}

export interface AddressFormGroup extends FormGroup<{
  sameAsPermanent: FormControl<boolean>;
  permanent: FormGroup<{
    line1: FormControl<string>;
    line2: FormControl<string>;
    city: FormControl<string>;
    state: FormControl<string>;
    postalCode: FormControl<string>;
    country: FormControl<string>;
  }>;
  current: FormGroup<{
    line1: FormControl<string>;
    line2: FormControl<string>;
    city: FormControl<string>;
    state: FormControl<string>;
    postalCode: FormControl<string>;
    country: FormControl<string>;
  }>;
}> {}

export interface SalaryFormGroup extends FormGroup<{
  baseAnnual: FormControl<number>;
  bonusAnnual: FormControl<number>;
  ctcAnnual: FormControl<number>;
  allowancesAnnual: FormControl<number>;
  pfAnnual: FormControl<number>;
  taxAnnual: FormControl<number>;
  currency: FormControl<'USD' | 'EUR' | 'GBP'>;
  employmentType: FormControl<EmploymentType>;
}> {}

export interface SkillFormGroup extends FormGroup<{
  name: FormControl<string>;
  yearsExperience: FormControl<number>;
  rating: FormControl<1 | 2 | 3 | 4 | 5>;
}> {}

export interface EmployeeFormGroup extends FormGroup<{
  status: FormControl<EmployeeStatus>;
  role: FormControl<EmployeeRole>;
  personal: FormGroup<{
    firstName: FormControl<string>;
    lastName: FormControl<string>;
    title: FormControl<string>;
    birthDate: FormControl<string>;
    gender: FormControl<Gender>;
  }>;
  contact: FormGroup<{
    email: FormControl<string>;
    phone: FormControl<string>;
    workPhone: FormControl<string>;
    alternatePhone: FormControl<string>;
    emergencyContactName: FormControl<string>;
    emergencyContactPhone: FormControl<string>;
    otpCode: FormControl<string>;
  }>;
  address: AddressFormGroup;
  education: FormArray<EducationFormGroup>;
  experience: FormArray<ExperienceFormGroup>;
  skills: FormArray<SkillFormGroup>;
  salary: SalaryFormGroup;
  documents: FormArray<DocumentFormGroup>;
}> {}

export const employeeValidationRules = {
  required: Validators.required,
  email: [Validators.required, Validators.email],
  phone: [Validators.required, Validators.pattern('^[0-9+()-\\s]{7,20}$')],
  postalCode: [Validators.required, Validators.maxLength(12)]
};

export const initialEmployeeFormValue: EmployeeFormValue = {
  status: 'active',
  role: 'Engineer',
  personal: {
    firstName: '',
    lastName: '',
    title: '',
    birthDate: '',
    gender: 'female'
  },
  contact: {
    email: '',
    phone: '',
    workPhone: '',
    alternatePhone: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    otpCode: ''
  },
  address: {
    sameAsPermanent: false,
    permanent: {
      line1: '',
      line2: '',
      city: '',
      state: '',
      postalCode: '',
      country: ''
    },
    current: {
      line1: '',
      line2: '',
      city: '',
      state: '',
      postalCode: '',
      country: ''
    }
  },
  education: [],
  experience: [],
  skills: [],
  salary: {
    baseAnnual: 0,
    bonusAnnual: 0,
    ctcAnnual: 0,
    allowancesAnnual: 0,
    pfAnnual: 0,
    taxAnnual: 0,
    currency: 'USD',
    employmentType: 'fulltime'
  },
  documents: []
};

export const employeeFormTitles = {
  status: 'Employee status',
  role: 'Employee role',
  personal: 'Personal details',
  contact: 'Contact details',
  address: 'Address',
  education: 'Education',
  experience: 'Experience',
  skills: 'Skills',
  salary: 'Salary',
  documents: 'Documents'
};

export function createEducationFormGroup(fb: FormBuilder, value: Partial<EducationRecord> = {}): EducationFormGroup {
  return fb.group({
    school: fb.control(value.school ?? '', Validators.required),
    degree: fb.control(value.degree ?? '', Validators.required),
    fieldOfStudy: fb.control(value.fieldOfStudy ?? '', Validators.required),
    graduationYear: fb.control(value.graduationYear ?? '', [Validators.required, Validators.pattern('^\\d{4}$')])
  }) as EducationFormGroup;
}

export function createExperienceFormGroup(fb: FormBuilder, value: Partial<ExperienceRecord> = {}): ExperienceFormGroup {
  return fb.group({
    organization: fb.control(value.organization ?? '', Validators.required),
    title: fb.control(value.title ?? '', Validators.required),
    startDate: fb.control(value.startDate ?? '', Validators.required),
    endDate: fb.control(value.endDate ?? '', Validators.required),
    description: fb.control(value.description ?? '', [Validators.required, Validators.maxLength(280)])
  }) as ExperienceFormGroup;
}

export function createDocumentFormGroup(fb: FormBuilder, value: Partial<DocumentRecord> = {}): DocumentFormGroup {
  return fb.group({
    name: fb.control(value.name ?? '', Validators.required),
    type: fb.control(value.type ?? 'Resume', Validators.required),
    uploadedOn: fb.control(value.uploadedOn ?? new Date().toISOString().slice(0, 10), Validators.required)
  }) as DocumentFormGroup;
}

export function createSkillFormGroup(fb: FormBuilder, value: { name?: string; yearsExperience?: number; rating?: 1 | 2 | 3 | 4 | 5 } = {}): SkillFormGroup {
  return fb.group({
    name: fb.control(value.name ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(50)] }),
    yearsExperience: fb.control(value.yearsExperience ?? 0, { nonNullable: true, validators: [Validators.required, Validators.min(0), Validators.max(50)] }),
    rating: fb.control(value.rating ?? 3, { nonNullable: true, validators: [Validators.required, Validators.min(1), Validators.max(5)] })
  }) as SkillFormGroup;
}

export function createEmployeeFormGroup(fb: FormBuilder, source: Partial<EmployeeFormValue> = initialEmployeeFormValue): EmployeeFormGroup {
  return fb.group({
    status: fb.control(source.status ?? 'active' as EmployeeStatus, { nonNullable: true, validators: [Validators.required] }),
    role: fb.control(source.role ?? 'Engineer' as EmployeeRole, { nonNullable: true, validators: [Validators.required] }),
    personal: fb.group({
      firstName: fb.control(source.personal?.firstName ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(60)] }),
      lastName: fb.control(source.personal?.lastName ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(60)] }),
      title: fb.control(source.personal?.title ?? '', { nonNullable: true }),
      birthDate: fb.control(source.personal?.birthDate ?? '', { nonNullable: true, validators: [Validators.required, adultBirthDateValidator] }),
      gender: fb.control(source.personal?.gender ?? 'female' as Gender, { nonNullable: true, validators: [Validators.required] })
    }),
    contact: fb.group({
      email: fb.control(source.contact?.email ?? '', { nonNullable: true, validators: [Validators.required, Validators.email] }),
      phone: fb.control(source.contact?.phone ?? '', { nonNullable: true, validators: [Validators.required, phoneValidator] }),
      workPhone: fb.control(source.contact?.workPhone ?? '', { nonNullable: true, validators: [optionalPhoneValidator] }),
      alternatePhone: fb.control(source.contact?.alternatePhone ?? '', { nonNullable: true, validators: [optionalPhoneValidator] }),
      emergencyContactName: fb.control(source.contact?.emergencyContactName ?? '', { nonNullable: true, validators: [Validators.maxLength(60)] }),
      emergencyContactPhone: fb.control(source.contact?.emergencyContactPhone ?? '', { nonNullable: true, validators: [optionalPhoneValidator] }),
      otpCode: fb.control(source.contact?.otpCode ?? '', { nonNullable: true, validators: [otpValidator] })
    }),
    address: fb.group({
      sameAsPermanent: fb.control(source.address?.sameAsPermanent ?? false, { nonNullable: true }),
      permanent: fb.group({
        line1: fb.control(source.address?.permanent?.line1 ?? '', { nonNullable: true, validators: [Validators.required] }),
        line2: fb.control(source.address?.permanent?.line2 ?? '', { nonNullable: true }),
        city: fb.control(source.address?.permanent?.city ?? '', { nonNullable: true, validators: [Validators.required] }),
        state: fb.control(source.address?.permanent?.state ?? '', { nonNullable: true, validators: [Validators.required] }),
        postalCode: fb.control(source.address?.permanent?.postalCode ?? '', { nonNullable: true, validators: employeeValidationRules.postalCode }),
        country: fb.control(source.address?.permanent?.country ?? '', { nonNullable: true, validators: [Validators.required] })
      }),
      current: fb.group({
        line1: fb.control(source.address?.current?.line1 ?? '', { nonNullable: true, validators: [Validators.required] }),
        line2: fb.control(source.address?.current?.line2 ?? '', { nonNullable: true }),
        city: fb.control(source.address?.current?.city ?? '', { nonNullable: true, validators: [Validators.required] }),
        state: fb.control(source.address?.current?.state ?? '', { nonNullable: true, validators: [Validators.required] }),
        postalCode: fb.control(source.address?.current?.postalCode ?? '', { nonNullable: true, validators: employeeValidationRules.postalCode }),
        country: fb.control(source.address?.current?.country ?? '', { nonNullable: true, validators: [Validators.required] })
      })
    }),
    education: fb.array((source.education ?? []).map((record) => createEducationFormGroup(fb, record))),
    experience: fb.array((source.experience ?? []).map((record) => createExperienceFormGroup(fb, record))),
    skills: fb.array((source.skills ?? []).map((skill) => createSkillFormGroup(fb, skill))),
    salary: fb.group({
      baseAnnual: fb.control(source.salary?.baseAnnual ?? 0, { nonNullable: true, validators: [Validators.required, Validators.min(0)] }),
      bonusAnnual: fb.control(source.salary?.bonusAnnual ?? 0, { nonNullable: true, validators: [Validators.min(0)] }),
      ctcAnnual: fb.control(source.salary?.ctcAnnual ?? 0, { nonNullable: true, validators: [Validators.min(0)] }),
      allowancesAnnual: fb.control(source.salary?.allowancesAnnual ?? 0, { nonNullable: true, validators: [Validators.min(0)] }),
      pfAnnual: fb.control(source.salary?.pfAnnual ?? 0, { nonNullable: true, validators: [Validators.min(0)] }),
      taxAnnual: fb.control(source.salary?.taxAnnual ?? 0, { nonNullable: true, validators: [Validators.min(0)] }),
      currency: fb.control(source.salary?.currency ?? 'USD', { nonNullable: true, validators: [Validators.required] }),
      employmentType: fb.control(source.salary?.employmentType ?? 'fulltime' as EmploymentType, { nonNullable: true, validators: [Validators.required] })
    }) as SalaryFormGroup,
    documents: fb.array((source.documents ?? []).map((record) => createDocumentFormGroup(fb, record)))
  }) as EmployeeFormGroup;
}
