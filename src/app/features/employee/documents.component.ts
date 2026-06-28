import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { createDocumentFormGroup, DocumentFormGroup } from './employee-form.model';
import { FormTextInputComponent } from '../../shared/components/form-text-input.component';

type UploadStatus = 'idle' | 'uploading' | 'uploaded' | 'failed';

interface DocumentUploadState {
  file?: File;
  progress: number;
  status: UploadStatus;
  previewUrl?: string;
}

@Component({
  standalone: true,
  selector: 'app-documents',
  imports: [CommonModule, ReactiveFormsModule, NgIf, NgFor, FormTextInputComponent],
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DocumentsComponent {
  @Input({ required: true }) documents!: FormArray<DocumentFormGroup>;

  private readonly fb = inject(FormBuilder);
  readonly acceptedTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
  readonly uploadStates = new Map<number, DocumentUploadState>();
  dragOver = false;

  addDocument(): void {
    this.documents.push(createDocumentFormGroup(this.fb));
  }

  removeDocument(index: number): void {
    this.documents.removeAt(index);
    const updated = new Map<number, DocumentUploadState>();
    Array.from(this.uploadStates.entries()).forEach(([key, state]) => {
      if (key < index) {
        updated.set(key, state);
      } else if (key > index) {
        updated.set(key - 1, state);
      }
    });
    this.uploadStates.clear();
    updated.forEach((value, key) => this.uploadStates.set(key, value));
  }

  trackByIndex(_index: number): number {
    return _index;
  }

  onFileInput(event: Event): void {
    const files = (event.target as HTMLInputElement).files;
    if (files) {
      this.addFiles(files);
      (event.target as HTMLInputElement).value = '';
    }
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragOver = false;
    if (!event.dataTransfer?.files) {
      return;
    }
    this.addFiles(event.dataTransfer.files);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragOver = true;
  }

  onDragLeave(): void {
    this.dragOver = false;
  }

  uploadDocument(index: number): void {
    const state = this.ensureState(index);
    const group = this.documents.at(index);
    const file = state.file;
    if (!file) {
      return;
    }

    state.status = 'uploading';
    state.progress = 0;
    const interval = window.setInterval(() => {
      state.progress = Math.min(100, state.progress + Math.floor(Math.random() * 25) + 10);
      if (state.progress >= 100) {
        window.clearInterval(interval);
        if (Math.random() < 0.1) {
          state.status = 'failed';
        } else {
          state.status = 'uploaded';
          state.progress = 100;
          group.controls.name.setValue(file.name);
          // Map file to a DocumentType for the form's type control
          const lower = file.name.toLowerCase();
          const docType = lower.includes('resume') || lower.includes('cv') || file.type === 'application/pdf' ? 'Resume'
            : lower.includes('cert') || lower.includes('certificate') ? 'Certification'
            : lower.includes('id') || lower.includes('passport') ? 'ID'
            : 'Other';
          group.controls.type.setValue(docType as any);
          group.controls.uploadedOn.setValue(new Date().toISOString().slice(0, 10));
        }
      }
    }, 250);
  }

  retryUpload(index: number): void {
    const state = this.ensureState(index);
    state.status = 'idle';
    this.uploadDocument(index);
  }

  isImage(index: number): boolean {
    const state = this.uploadStates.get(index);
    return Boolean(state?.file?.type.startsWith('image/'));
  }

  getPreviewUrl(index: number): string | undefined {
    return this.uploadStates.get(index)?.previewUrl;
  }

  getControlError(control: AbstractControl): string {
    if (!control.errors) {
      return '';
    }
    const errors = control.errors;
    if (errors['required']) {
      return 'This field is required.';
    }
    return 'This field is invalid.';
  }

  private addFiles(files: FileList): void {
    for (let i = 0; i < files.length; i += 1) {
      const file = files.item(i);
      if (!file) {
        continue;
      }
      if (!this.acceptedTypes.includes(file.type) && !file.name.match(/\.(pdf|png|jpe?g)$/i)) {
        continue;
      }
      this.documents.push(createDocumentFormGroup(this.fb));
      const index = this.documents.length - 1;
      const previewUrl = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined;
      this.uploadStates.set(index, {
        file,
        progress: 0,
        status: 'idle',
        previewUrl
      });
      this.uploadDocument(index);
    }
  }

  private getOrCreateState(index: number): DocumentUploadState {
    return this.uploadStates.get(index) ?? { progress: 0, status: 'idle' };
  }

  private ensureState(index: number): DocumentUploadState {
    const state = this.getOrCreateState(index);
    if (!this.uploadStates.has(index)) {
      this.uploadStates.set(index, state);
    }
    return state;
  }

  private guessFileType(fileName: string): string {
    if (/\.pdf$/i.test(fileName)) {
      return 'application/pdf';
    }
    if (/\.jpe?g$/i.test(fileName)) {
      return 'image/jpeg';
    }
    if (/\.png$/i.test(fileName)) {
      return 'image/png';
    }
    return 'application/octet-stream';
  }
}
