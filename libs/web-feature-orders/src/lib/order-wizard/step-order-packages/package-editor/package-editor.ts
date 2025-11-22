import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface PackageEditorData {
  id?: string;
  label: string;
  weightKg?: number;
  dimensions?: string;
  notes?: string;
  status?: 'Pending' | 'Assigned' | 'Delivered';
}

@Component({
  selector: 'lib-package-editor',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './package-editor.html',
  styleUrls: ['./package-editor.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PackageEditor {
  private ref = inject(MatDialogRef<PackageEditor>);
  data = inject<PackageEditorData>(MAT_DIALOG_DATA);

  form = inject(FormBuilder).group({
    label: [this.data?.label ?? '', Validators.required],
    weightKg: [this.data?.weightKg ?? null],
    dimensions: [this.data?.dimensions ?? ''],
    notes: [this.data?.notes ?? ''],
    status: [this.data?.status ?? 'Pending'],
  });

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.ref.close({ ...this.data, ...this.form.value });
  }

  cancel() {
    this.ref.close(undefined);
  }
}
